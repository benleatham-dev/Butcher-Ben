# First pass of scale groups. Product names read from the live hub 21 Dec 2026.
G = [
 ('Beef', 34, [
  ('Mince', ['Beef Mince', 'Fortified Beef Mince']),
  ('Diced', ['Diced Beef', 'Beef Stir Fry Strips', 'Beef Braising Steak']),
  ('Steaks', ['Beef Ribeye Steak', 'Beef Sirloin Steak', 'Beef Rump Steak', 'Beef Fillet Steak', 'Beef Bavette Steak', 'Beef Minute Steak', 'Beef Flat Iron Steak', 'Beef Denver Steak', 'Delmonico Steak', 'Bistro Steak', 'Beef Chuck Steak', 'Beef Hanger Steak', 'Beef Tri-Tip', 'Beef Fillet Tail']),
  ('Joints', ['Beef Topside Joint', 'Beef Wing Rib Roast', 'Rolled Beef Brisket', 'Beef Picanha', 'Beef Rump Eye Roast']),
  ('Slow cook', ['Beef Oxtail', 'Beef Short Rib', 'Beef Osso Buco', 'Beef Ox Cheek', 'Baby Back Beef Ribs', 'Beef Collar Steak']),
  ('Offal and trim', ['Beef Ox Heart', 'Beef Ox Kidney', 'Ox Tongue', 'Beef Stock Bones'])]),
 ('Pork', 23, [
  ('Mince and diced', ['Pork Mince', 'Diced Pork', 'Pork Stir Fry Strips']),
  ('Chops and steaks', ['Pork Chops', 'Pork Chump Steaks', 'Pork Ribeye Steak', 'Pork Shoulder Chop', 'Pork Belly Slices']),
  ('Joints', ['Boneless Leg of Pork', 'Pork Belly', 'Pork Boneless Loin Roast', 'Pork Boneless Shoulder', 'Pork Shoulder', 'Pork Tenderloin', 'Rack of Pork']),
  ('Slow cook', ['Pigs Cheeks', 'Pork Osso Buco', 'Pork Spare Ribs', 'Pigs Trotters']),
  ('Offal and trim', ['Pigs Heart', 'Pigs Liver', 'Pigs Skin', 'Pork Stock Bones'])]),
 ('Lamb', 22, [
  ('Mince and diced', ['Lamb Mince', 'Diced Lamb Shoulder']),
  ('Chops and steaks', ['Lamb Chops', 'Lamb Cutlets', 'Lamb Leg Gigot Steak', 'Lamb Neck Fillet', 'Lamb Rump', 'Lamb Shoulder Chops']),
  ('Joints', ['Boneless Leg of Lamb', 'Butterflied Lamb Leg', 'Lamb Shoulder', 'Rack of Lamb', 'Rolled Lamb Breast', 'Rolled Lamb Loin', 'Rolled Lamb Shoulder']),
  ('Slow cook', ['Lamb Neck', 'Lamb Riblets', 'Lamb Shank']),
  ('Offal and trim', ['Lamb Heart', 'Lamb Liver', "Lamb's Kidneys", 'Lamb Bones'])]),
 ('Chicken', 18, [
  ('Breast', ['Chicken Breast Skin On', 'Skinless Chicken Breast', 'Chicken Mini Fillets', 'Chicken Supremes']),
  ('Legs and wings', ['Chicken Drumsticks', 'Chicken Legs', 'Chicken Thighs', 'Chicken Wings']),
  ('Whole birds', ['Whole Chicken', 'Spatchcock Chicken', 'Whole Cockerel']),
  ('Mince and diced', ['Chicken Mince', 'Diced Chicken', 'Chicken Stir Fry Strips']),
  ('Offal and trim', ['Chicken Hearts', 'Chicken Livers', 'Chicken Carcasses', 'Chicken Skin'])]),
 ('Mutton', 9, [
  ('Mince and diced', ['Mutton Mince', 'Diced Mutton']),
  ('Chops and steaks', ['Mutton Cannon', 'Mutton Chops', 'Mutton Cutlets', 'Mutton Rump']),
  ('Joints', ['Mutton Loin', 'Shoulder of Mutton']),
  ('Slow cook', ['Mutton Shanks'])]),
 ('Sausages', 20, [
  ('Classic pork', ['Breakfast Sausages', 'Cambridgeshire Sausages', 'Cumberland Sausages', 'Lincolnshire Sausages', 'Pork Chipolata Sausages', 'Cocktail Sausages']),
  ('Flavoured pork', ['Calabrian Style Fennel and Chilli Sausages', 'Chorizo Sausages', 'Cider and Apple Sausages', 'Pork and Apple Sausages', 'Pork and Confit Red Onion Sausages', 'Pork and Garlic Sausages', 'Pork and Herb Sausages', 'Pork, Honey and Mustard Sausages', 'Pork, Leek and Chive Sausages']),
  ('Other meats', ['Green Harissa Chicken Sausages', 'Lamb Merguez Sausages', 'Venison Sausages']),
  ('Christmas', ['Pigs in Blankets Pack of 8', 'Pork Sausage Meat'])]),
 ('Cured and smoked', 13, [
  ('Bacon', ['Smoked Back Bacon', 'Unsmoked Back Bacon', 'Smoked Streaky Bacon', 'Unsmoked Streaky Bacon', 'Collar Bacon', 'Smoked Nitrate Free Bacon Lardons', 'Unsmoked Nitrate Free Bacon Lardons']),
  ('Gammon', ['Smoked Gammon Steaks', 'Unsmoked Gammon Steaks', 'Smoked York Gammon Joint', 'York Gammon Joint', 'Whole Gammon Joint']),
  ('Other', ['Salt Beef'])]),
 ('Ready meals and sous vide', 23, [
  ('Beef meals', ['Beef Bourguignon', 'Beef Rendang', 'Beef Soutzoukakia', 'Beef Stifado Stew', 'Chilli Con Carne', 'Cottage Pie', 'Traditional Lasagne']),
  ('Other meals', ['Beg Wot', 'Fennel Sausage Ragu Tortiglioni', 'Pork, Cider and Mustard Casserole', "Shepherd's Pie", 'Spanish Chicken and Rice', 'Thai Green Chicken Curry']),
  ('Sous vide', ['Beef Sous Vide Lean Roast', 'Duck Confit', 'Sous Vide 1/2 Chicken', 'Sous Vide Baby Back Ribs', 'Sous Vide Beef Barbacoa', 'Sous Vide Lamb Leg', 'Sous Vide Lamb Shoulder', 'Sous Vide Pork Roast', 'Sous Vide Pulled Pork', 'Sous Vide Stuffed Lamb Breast'])]),
 ('Prepared', 17, [
  ('Chicken', ['BBQ Drumsticks', 'Fiery Peri Peri Spatchcock Chicken', 'Green Tikka Chicken Legs', 'Lebanese Chicken Leg', 'Pink Peppercorn, Honey and Mustard Spatchcock Chicken', 'Soy, Honey and Mustard Chicken Drumsticks', 'Tandoori Chicken Thighs']),
  ('Pork', ['Char Siu Pork Steak', 'Gochujang Pork Steaks', 'Jerk Pork Steaks', 'Pork Schnitzel']),
  ('Lamb and beef', ['Greek Herb Lamb Gigot Steak', 'Rosemary, Garlic and Anchovy Butterflied Leg of Lamb', 'Whiskey, Soy, Molasses Beef Collar']),
  ('Christmas', ['Done For You: Stuffed Turkey Ballotines', 'Prune, Bacon and Onion Stuffing', 'Sage, Apricot, Apple and Brandy Stuffing'])]),
]
NOTABS = [
 ('Venison', ['Diced Venison Shoulder', 'Venison Bones', 'Venison Deer Heart', 'Venison Haunch Steaks', 'Venison Loin Pencil Fillet Steaks', 'Venison Loin Steaks', 'Venison Mince', 'Venison Shanks']),
 ('Burgers', ['Beef Burgers', 'Curried Mutton Burgers', 'Lamb and Mint Burgers', 'Pork Breakfast Burgers', 'Thai Chicken Burgers', 'Venison Burgers']),
 ('Wild game', ['Whole Duck', 'Whole Partridge', 'Whole Pheasant', 'Whole Rabbit', 'Whole Wood Pigeon', 'Young Grouse']),
 ('Turkey', ['Christmas Turkey', 'Turkey Breast', 'Turkey Crown', 'Turkey Leg']),
 ('Pies', ['Chicken, Leek and Ham Pie', 'Steak and Ale Pie']),
 ('Goose', ['Whole Goose'])]

