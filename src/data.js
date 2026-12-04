window.SF = {};
SF.cats = {
  'beauty': { name:'Beauty & Skincare', short:'Beauty', tag:'beauty', img:'img/flatlay-wide.jpg', hero:'img/flatlay-wide.jpg',
    title:'Beauty <em>&amp;</em> Skincare', dek:'Serums, creams and little upgrades we have tested on real skin, through real seasons — never just on launch day.',
    note:['Tested for 4+ weeks','Every product in our beauty edit is worn through at least one full cycle before we write a word.'],
    subs:['All','Skincare','Makeup','Body','Tools'] },
  'home-living': { name:'Home Essentials', short:'Home & Living', tag:'home', img:'img/shelf-tall.jpg', hero:'img/shelf-wide.jpg',
    title:'Home <em>&amp;</em> Living', dek:'Calmer rooms, better mornings. Objects that earn their space — and the ones we would quietly send back.',
    note:['Lived with, not unboxed','We keep home finds in rotation for a month before deciding they deserve a shelf.'],
    subs:['All','Decor','Bedroom','Kitchen','Scent'] },
  'fashion': { name:'Fashion Favorites', short:'Fashion', tag:'fashion', img:'img/leather.jpg', hero:'img/bags-wide.jpg',
    title:'Fashion <em>Favorites</em>', dek:'Pieces that work hard and age well. Bags, accessories and wardrobe staples chosen for cost-per-wear, not trend cycles.',
    note:['Cost-per-wear first','We look at how a piece wears after fifty outings, not five.'],
    subs:['All','Bags','Accessories','Basics','Shoes'] },
  'lifestyle': { name:'Everyday Lifestyle', short:'Lifestyle', tag:'lifestyle', img:'img/journal-tall.jpg', hero:'img/coffee.jpg',
    title:'Everyday <em>Lifestyle</em>', dek:'Small rituals and useful things — for the desk, the bag, the commute and the slow Sunday in between.',
    note:['Useful, then beautiful','A lifestyle find has to solve something before it gets to look good.'],
    subs:['All','Wellness','Work','Travel','Rituals'] },
  'reviews': { name:'Product Reviews', short:'Reviews', tag:'reviews', img:'img/writer.jpg', hero:'img/writer.jpg',
    title:'Product <em>Reviews</em>', dek:'In-depth, independent reviews with clear scores, honest pros and cons, and who each product is really for.',
    note:['Independent & unsponsored','Brands never see a review before it is published.'],
    subs:[] }
};

SF.products = [
  { id:'glow-serum', name:'Glow Ritual Vitamin C Serum', cat:'beauty', img:'img/serum.jpg', score:9.2, desc:'A silky 15% vitamin C that brightened dull winter skin in three weeks — without the sting.', art:'vitamin-c-serum-review' },
  { id:'barrier-cream', name:'Cloud Barrier Cream', cat:'beauty', img:'img/serum-cream.jpg', score:8.8, desc:'Ceramide-rich and fragrance-free. The moisturiser we reach for when skin feels tight.', art:'barrier-cream-duo' },
  { id:'vanilla-candle', name:'Vanilla Bean Soy Candle', cat:'home-living', img:'img/candle.jpg', score:9.0, desc:'Clean-burning soy with a soft, bakery-warm throw that fills a room without overwhelming it.', art:'best-candles-winter' },
  { id:'top-handle', name:'Structured Top-Handle Bag', cat:'fashion', img:'img/leather.jpg', score:8.6, desc:'Vegetable-tanned leather that softens beautifully. Fits a tablet, a book and the essentials.', art:'everyday-bag-test' },
  { id:'glass-bottle', name:'Botanical Glass Bottle', cat:'lifestyle', img:'img/bottle.jpg', score:8.4, desc:'A borosilicate bottle with a sleeve that actually grips. Our desk-hydration hero this year.', art:'desk-essentials' },
  { id:'float-shelf', name:'Oak Floating Shelf Set', cat:'home-living', img:'img/shelf-wide.jpg', score:8.7, desc:'Hidden brackets, honest oak, easy install. Turns an empty wall into a quiet display.', art:'shelf-styling-guide' },
  { id:'linen-journal', name:'Linen-Bound Daily Journal', cat:'lifestyle', img:'img/journal.jpg', score:9.1, desc:'Lay-flat binding and fountain-pen-friendly paper. The nicest five minutes of our morning.', art:'morning-ritual' },
  { id:'nude-palette', name:'Soft Nude Face Edit', cat:'beauty', img:'img/makeup-flatlay.jpg', score:8.3, desc:'Blendable, buildable neutrals for a five-minute face that still looks like you.', art:'five-minute-face' },
  { id:'crossbody', name:'Minimal Black Crossbody', cat:'fashion', img:'img/leather-tall.jpg', score:8.9, desc:'Hands-free, weekend-proof and quietly polished. Holds more than its size suggests.', art:'everyday-bag-test' }
];

SF.articles = [
  { slug:'vitamin-c-serum-review', cat:'beauty', type:'Review', title:'Is the Glow Ritual Serum Worth the Hype? Our Six-Week Verdict', dek:'We tested the cult vitamin C serum on three skin types through a dry, grey winter. Here is what actually changed.', img:'img/serum.jpg', date:'Dec 2, 2026', read:'8 min', author:'Maya Lin', product:'glow-serum', score:9.2 },
  { slug:'best-candles-winter', cat:'home-living', type:'Guide', title:'The Seven Candles That Made Our Homes Feel Warmer This Season', dek:'From soft vanilla to smoky cedar, the clean-burning candles our editors kept relighting.', img:'img/candle.jpg', date:'Nov 28, 2026', read:'6 min', author:'Ines Okafor', product:'vanilla-candle', score:9.0 },
  { slug:'everyday-bag-test', cat:'fashion', type:'Review', title:'We Carried Five “Everyday” Bags for a Month. One Stood Out.', dek:'Commutes, rainstorms, overstuffed Fridays — the leather bags that held up and the ones that didn’t.', img:'img/bags-wide.jpg', date:'Nov 24, 2026', read:'9 min', author:'Clara Bensaïd', product:'top-handle', score:8.6 },
  { slug:'morning-ritual', cat:'lifestyle', type:'Story', title:'A Slower Morning: The Small Objects That Changed How We Start the Day', dek:'A journal, a good mug and ten quiet minutes. Notes on building a morning ritual that actually sticks.', img:'img/journal-tall.jpg', date:'Nov 20, 2026', read:'5 min', author:'Theo Marsh', product:'linen-journal', score:9.1 },
  { slug:'barrier-cream-duo', cat:'beauty', type:'Review', title:'The Barrier Cream Our Sensitive-Skin Editor Finally Repurchased', dek:'Fragrance-free, ceramide-rich and surprisingly elegant. A full breakdown of texture, results and value.', img:'img/serum-cream.jpg', date:'Nov 17, 2026', read:'7 min', author:'Maya Lin', product:'barrier-cream', score:8.8 },
  { slug:'shelf-styling-guide', cat:'home-living', type:'Guide', title:'How to Style a Floating Shelf Without It Looking Like a Store Display', dek:'Odd numbers, varied heights and one living thing. A designer’s rules for shelves that feel collected.', img:'img/shelf-tall.jpg', date:'Nov 12, 2026', read:'6 min', author:'Ines Okafor', product:'float-shelf', score:8.7 },
  { slug:'desk-essentials', cat:'lifestyle', type:'Guide', title:'Desk Essentials Under $50 That Make Work-From-Home Feel Less Like Work', dek:'Hydration, light and a little greenery — the affordable upgrades our team swears by.', img:'img/bottle.jpg', date:'Nov 8, 2026', read:'5 min', author:'Theo Marsh', product:'glass-bottle', score:8.4 },
  { slug:'five-minute-face', cat:'beauty', type:'Guide', title:'The Five-Minute Face: Six Products for Mornings When You’re Running Late', dek:'A pared-back routine that looks polished on video calls and holds up through the afternoon.', img:'img/makeup-flatlay.jpg', date:'Nov 4, 2026', read:'4 min', author:'Maya Lin', product:'nude-palette', score:8.3 },
  { slug:'summer-accessories', cat:'fashion', type:'Guide', title:'The Accessories We Pack for Every Trip — Hats, Shades and a Good Camera', dek:'A short, well-tested list of travel accessories that earn their space in a carry-on.', img:'img/strawhat.jpg', date:'Oct 30, 2026', read:'5 min', author:'Clara Bensaïd', product:'crossbody', score:8.9 },
  { slug:'bedroom-reset', cat:'home-living', type:'Story', title:'A Weekend Bedroom Reset: Linen, Light and Letting Go of Clutter', dek:'Breathable bedding, warmer bulbs and one rule about the nightstand. A calmer room in two days.', img:'img/morning.jpg', date:'Oct 26, 2026', read:'6 min', author:'Ines Okafor', product:'vanilla-candle', score:8.5 },
  { slug:'cafe-work-kit', cat:'lifestyle', type:'Story', title:'The Café Work Kit: What We Bring When the Office Is a Corner Table', dek:'Lightweight, quiet and pretty enough to leave out. A practical packing list for working anywhere.', img:'img/coffee.jpg', date:'Oct 21, 2026', read:'4 min', author:'Theo Marsh', product:'linen-journal', score:8.6 },
  { slug:'skincare-flatlay-routine', cat:'beauty', type:'Story', title:'Building a Routine You’ll Actually Keep: An Edited Skincare Shelf', dek:'Fewer steps, better results. How our editors cut their routines down to five products that work.', img:'img/flatlay-wide.jpg', date:'Oct 16, 2026', read:'7 min', author:'Maya Lin', product:'barrier-cream', score:8.8 }
];

SF.authors = {
  'Maya Lin':'Beauty Editor', 'Ines Okafor':'Home Editor', 'Clara Bensaïd':'Fashion Editor', 'Theo Marsh':'Lifestyle Editor'
};
