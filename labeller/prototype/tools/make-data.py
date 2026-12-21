"""Builds data.json for the labeller prototype from a read-only copy of the hub.

Usage: python3 make-data.py <folder of query results> <snapshot date YYYY-MM-DD> > ../data.json
The folder holds classes.json, products.json, packs.json, subs.json, masters.json, counts.json,
each the rows of one SELECT on the hub's core database. Nothing is written to the hub.
"""
import json, sys, os, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scale_groups import G, NOTABS
from batch_products import products_for

src, snap = sys.argv[1], sys.argv[2]
load = lambda n: json.load(open(os.path.join(src, n + '.json')))
classes, products, packs, subs, masters, counts = (load(n) for n in ('classes', 'products', 'packs', 'subs', 'masters', 'counts'))
link = lambda v: ((json.loads(v) or [None])[0] if v else None)

cls_by_id = {c['id']: c for c in classes}
cls_by_code = {c['c_code']: c for c in classes}
prod_by_id = {p['id']: p for p in products}

# product name -> (class name, group name or None)
group_of = {}
group_order = {}
for cname, _n, groups in G:
    group_order[cname] = [g for g, _ in groups]
    for g, names in groups:
        for n in names:
            group_of[n] = (cname, g)
for cname, names in NOTABS:
    group_order[cname] = []
    for n in names:
        group_of[n] = (cname, None)

# Fresh (chilled) packs. The hub's only chilled packs are the 24 Christmas birds, all switched off; they are
# switched on in this copy so that Fresh can be tried. Three everyday products get a pretend chilled pack with a
# pretend 7-day shelf life, because the hub has none. [Assumed, agreed in the intent note of 21 Dec 2026]
PRETEND_FRESH = ['Beef Ribeye Steak 190g', 'Beef Mince 400g', 'Pork Chipolata Sausages 400g']
PRETEND_LIFE_DAYS = 7

# Packs outside the Beef class that contain beef. "No batch" is not offered for them. The hub cannot say which they
# are: 21 of its 23 ready meals have no ingredients filled in. So this list is made by name. [Assumed, for Ben to check]
CONTAINS_BEEF = ['Beef Burgers 230g', 'Beef Bourguignon 765g', 'Beef Rendang 765g', 'Beef Sous Vide Lean Roast 575g', 'Beef Soutzoukakia 885g',
                 'Beef Stifado Stew 920g', 'Chilli Con Carne 920g', 'Cottage Pie 1kg', 'Salt Beef 885g', 'Sous Vide Beef Barbacoa 820g',
                 'Steak and Ale Pie 280g', 'Traditional Lasagne 1kg', 'Whiskey, Soy, Molasses Beef Collar 425g']

out_packs = []
missing_group = set()
for k in packs:
    chilled = k['c_storage'] == 'CH'
    if k['archived_at'] or (not k['c_active'] and not chilled):
        continue
    sku = k['c_item_sku'] or ''
    code = sku[:3]
    if code not in cls_by_code:
        continue
    prod = prod_by_id.get(link(k['c_product']))
    pname = prod['c_title'] if prod else k['c_title']
    g = group_of.get(pname)
    if g is None:
        missing_group.add(pname)
    out_packs.append({
        'id': k['id'][:8], 'name': k['c_title'], 'product': pname, 'cls': code,
        'group': g[1] if g else None, 'sku': sku,
        'target': k['c_sku_weight_g'], 'min': k['c_scale_min_g'], 'max': k['c_max_weight_g'],
        'st': 'CH' if chilled else 'FR', 'fmt': k['c_label_format'], 'life': k['c_shelf_life_days'],
        'used': 0})
for name in PRETEND_FRESH:
    src_pack = next(p for p in out_packs if p['name'] == name and p['st'] == 'FR')
    twin = dict(src_pack, id='f' + src_pack['id'][:7], sku=src_pack['sku'].replace('-FR-', '-CH-'), st='CH',
                life=PRETEND_LIFE_DAYS, pretend=True)
    assert '-CH-' in twin['sku']
    out_packs.append(twin)
for p in out_packs:
    if p['name'] in CONTAINS_BEEF:
        assert p['cls'] != 'BEE', p['name']
        p['beef'] = True
assert sum(1 for p in out_packs if p.get('beef')) == len(CONTAINS_BEEF)
pack_by_full = {k['id']: k['id'][:8] for k in packs}
assert len(set(p['id'] for p in out_packs)) == len(out_packs)

# label counts
by_sub = {}
used = {}
for c in counts:
    sb, pk = link(c['sb']), link(c['pack'])
    if pk:
        used[pk[:8]] = used.get(pk[:8], 0) + c['n']
    if not sb:
        continue
    s = by_sub.setdefault(sb, {'n': 0, 'g': 0, 'first': None, 'last': None, 'packs': {}})
    s['n'] += c['n']; s['g'] += c['g'] or 0
    if c['first'] and (s['first'] is None or c['first'] < s['first']): s['first'] = c['first']
    if c['last'] and (s['last'] is None or c['last'] > s['last']): s['last'] = c['last']
    if pk:
        e = s['packs'].setdefault(pk[:8], [0, 0]); e[0] += c['n']; e[1] += c['g'] or 0
for p in out_packs:
    p['used'] = used.get(p['id'], 0)

snap_d = datetime.date.fromisoformat(snap)
week_ago = (snap_d - datetime.timedelta(days=7)).isoformat()
master_by_id = {m['id']: m for m in masters}
active_products = {p['product'] for p in out_packs if p['st'] == 'FR'}  # the name match stays as agreed: frozen packs only
out_subs = []
for s in subs:
    if s['archived_at'] or (s['c_status'] or 'Open') != 'Open':
        continue
    c = cls_by_id.get(link(s['c_class']))
    m = master_by_id.get(link(s['c_master_batch']))
    st = by_sub.get(s['id'], {'n': 0, 'g': 0, 'first': None, 'last': None, 'packs': {}})
    created = (s['created_at'] or '')[:10]
    live = bool((st['last'] and st['last'] > week_ago) or (created and created > week_ago))
    out_subs.append({
        'id': s['id'][:8], 'code': s['c_code'], 'master': m['c_code'] if m else None,
        'cls': c['c_code'] if c else None, 'clsName': c['c_name'] if c else None,
        'type': s['c_batch_type'], 'farm': s['c_farm'] or (m['c_farm'] if m else None),
        'breed': s['c_breed'] or (m['c_breed'] if m else None),
        'killed': s['c_slaughter_date'] or (m['c_slaughter_date'] if m else None),
        'created': created, 'labels': st['n'], 'grams': st['g'], 'first': st['first'], 'last': st['last'],
        'counts': st['packs'], 'live': live})
    # a hand-made batch offers only its own products [Ben]; which ones is a first pass by name [Assumed]
    if s['c_batch_type'] == 'Manual' and not (s['c_code'] or '').upper().endswith('NOBATCH'):
        names = products_for(s['c_code'] or '', active_products)
        out_subs[-1]['products'] = [p['id'] for p in out_packs if p['product'] in names]

data = {
    'snapshot': snap,
    'classes': [{'code': c['c_code'], 'name': c['c_name'], 'group': c['c_group']} for c in classes if c['c_group'] != 'Grocery' and c['c_code'] != 'ALL'],
    'groupOrder': {cls_by_code_name: v for cls_by_code_name, v in group_order.items()},
    'packs': sorted(out_packs, key=lambda p: p['name'].lower()),
    'subs': out_subs,
}
sys.stderr.write('fresh packs %d (pretend %d); ' % (sum(1 for p in out_packs if p['st'] == 'CH'), sum(1 for p in out_packs if p.get('pretend'))))
sys.stderr.write('packs %d, subs %d (live %d), packs with no group: %s\n' % (len(out_packs), len(out_subs), sum(1 for s in out_subs if s['live']), sorted(missing_group)))
json.dump(data, sys.stdout, ensure_ascii=False, separators=(',', ':'))
