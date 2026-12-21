"""First-pass link from each hand-made batch to its product or products. [Assumed]

The hub has no such link yet. Ben chose (21 Dec 2026) that a hand-made batch should offer only its own
products on the scale, so the prototype needs a stand-in until the hub holds the link.
A batch is matched to the product whose name contains every word of the batch's name
(PorkChipolatas -> Pork Chipolata Sausages). FIXES covers names that do not match by words.
Every line of the result is listed in labeller/BATCH-PRODUCTS.md for Ben to correct.
"""
import re

# batch code -> product names, where the words do not match
FIXES = {
    'CambsSausages': ['Cambridgeshire Sausages'],
    'UnsmokedGammonJoint': ['York Gammon Joint'],
    'SousVideHalfChicken': ['Sous Vide 1/2 Chicken'],
}

def _words(name):
    name = re.sub(r'([a-z])([A-Z])', r'\1 \2', name)
    out = set()
    for w in re.sub(r'[^A-Za-z ]', ' ', name).lower().split():
        for suf in ('ies', 'es', 's'):
            if w.endswith(suf) and len(w) > 4:
                w = w[:-len(suf)]
                break
        out.add(w)
    return out - {'and'}

def products_for(code, product_names):
    """Product names a hand-made batch should offer, or [] if none can be told from its name."""
    if code in FIXES:
        return [n for n in FIXES[code] if n in product_names]
    bw = _words(code)
    if not bw:
        return []
    best, found = None, []
    for n in sorted(product_names):
        pw = _words(n)
        if bw <= pw:
            extra = len(pw - bw)
            if best is None or extra < best:
                best, found = extra, [n]
            elif extra == best:
                found.append(n)
    return found
