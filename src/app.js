(function(){
const FX = h => h.replace(/img\/([\w-]+)\.jpg/g,(m,n)=>(window.__resources&&window.__resources['i_'+n.replace(/-/g,'_')])||m);
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const I = {
  arrow:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
  ne:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 11L11 5M6 5h5v5"/></svg>',
  search:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="9" r="6"/><path d="M13.5 13.5L17 17"/></svg>',
  menu:'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h16M3 15h16"/></svg>',
  close:'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l12 12M17 5L5 17"/></svg>',
  check:'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 11.5l4 4 8-9"/></svg>',
  ig:'<svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="2" width="14" height="14" rx="4"/><circle cx="9" cy="9" r="3.2"/><circle cx="13.2" cy="4.8" r=".6" fill="currentColor"/></svg>',
  yt:'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="4" width="15" height="10" rx="3"/><path d="M7.5 6.8v4.4L11 9z" fill="currentColor"/></svg>',
  pin:'<span style="font-family:var(--serif);font-size:20px;line-height:1">P</span>',
  tt:'<span style="font-family:var(--sans);font-size:13px;font-weight:600">Tk</span>',
  fb:'<span style="font-family:var(--sans);font-size:17px;font-weight:600">f</span>',
  link:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 9a3 3 0 004 0l2-2a3 3 0 00-4-4l-.7.7M9 7a3 3 0 00-4 0L3 9a3 3 0 004 4l.7-.7"/></svg>'
};
const NAV = [['home','Home'],['beauty','Beauty'],['home-living','Home & Living'],['fashion','Fashion'],['lifestyle','Lifestyle'],['reviews','Product Reviews']];
const href = r => '#/'+(r==='home'?'':r);
const catOf = k => SF.cats[k];
const prodById = id => SF.products.find(p=>p.id===id);
const artBySlug = s => SF.articles.find(a=>a.slug===s);

/* ---------- Shell ---------- */
function header(route){
  const base = route.split('/')[0]||'home';
  return `<header class="hdr" id="hdr"><div class="wrap hdr-in">
    <a href="#/" class="logo" aria-label="Smart Finds home">Smart<i>Finds</i><span class="mk"></span></a>
    <nav class="nav" aria-label="Primary">${NAV.map(([r,l])=>`<a href="${href(r)}" class="${(base===r||(base==='article'&&r==='reviews'))?'on':''}">${l}</a>`).join('')}</nav>
    <div class="hdr-act">
      <button class="icon-btn" data-search aria-label="Search">${I.search}</button>
      <a href="#/finds" class="btn btn-primary btn-sm">Explore Finds</a>
      <button class="icon-btn burger" data-drawer aria-label="Menu">${I.menu}</button>
    </div></div></header>
  <div class="drawer" id="drawer"><div class="scrim" data-drawer-close></div><div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px"><span class="logo">Smart<i>Finds</i></span><button class="icon-btn" data-drawer-close aria-label="Close">${I.close}</button></div>
    ${NAV.concat([['about','About Us'],['contact','Contact']]).map(([r,l])=>`<a class="dl ${base===r?'on':''}" href="${href(r)}">${l}</a>`).join('')}
    <a href="#/finds" class="btn btn-primary" style="margin-top:24px;justify-content:center">Explore Finds</a>
  </div></div>`;
}
function footer(){
  return `<footer class="ftr"><div class="wrap">
    <div class="ftr-grid">
      <div><a href="#/" class="logo">Smart<i>Finds</i></a>
        <p class="fd">Your destination for discovering useful, beautiful and practical products for everyday life — with honest reviews and thoughtful recommendations.</p>
        <div class="socials">
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
          <a href="https://pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest">${I.pin}</a>
          <a href="https://tiktok.com" target="_blank" rel="noopener" aria-label="TikTok">${I.tt}</a>
          <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube">${I.yt}</a>
          <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>
        </div></div>
      <div><h4>Explore</h4><ul><li><a href="#/">Home</a></li><li><a href="#/about">About Us</a></li><li><a href="#/reviews">Product Reviews</a></li><li><a href="#/finds">Editor’s Picks</a></li><li><a href="#/contact">Contact</a></li></ul></div>
      <div><h4>Categories</h4><ul>${['beauty','home-living','fashion','lifestyle'].map(k=>`<li><a href="${href(k)}">${catOf(k).name}</a></li>`).join('')}</ul></div>
      <div><h4>Get in touch</h4><ul><li><a href="mailto:hello@smartfinds.co">hello@smartfinds.co</a></li><li><a href="#/contact">Brand partnerships</a></li><li style="color:#A9A49A;font-size:15px">[Studio address placeholder]<br>City, Country</li></ul></div>
    </div>
    <div class="ftr-big" aria-hidden="true">Smart <i>Finds</i></div>
    <div class="ftr-bot"><span>© 2026 Smart Finds. All rights reserved. Some links may earn us a small commission — it never affects our verdicts.</span>
      <nav><a href="#/contact">Privacy Policy</a><a href="#/contact">Terms &amp; Conditions</a><a href="#/contact">Cookies</a></nav></div>
  </div></footer>`;
}

/* ---------- Components ---------- */
const prodCard = (p,i=0)=>{const c=catOf(p.cat);return `<article class="prod rv d${i%3+1}">
  <a href="#/article/${p.art}" class="pimg"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="tag ${c.tag}">${c.short}</span><span class="score">${p.score.toFixed(1)}</span></a>
  <div class="pb"><h3>${p.name}</h3><p>${p.desc}</p>
  <div class="pf"><a href="#/article/${p.art}" class="link">${i%2?'Discover More':'Read Review'} ${I.arrow}</a><span class="by">Editor’s pick</span></div></div></article>`;};
const card = (a,i=0)=>{const c=catOf(a.cat);return `<a href="#/article/${a.slug}" class="card rv d${i%3+1}">
  <div class="aimg"><img src="${a.img}" alt="" loading="lazy"><span class="tag ${c.tag}">${a.type}</span></div>
  <div class="meta"><span>${c.short}</span>·<time>${a.date}</time>·<span>${a.read}</span></div>
  <h3>${a.title}</h3><p>${a.dek}</p><span class="link">Read More ${I.arrow}</span></a>`;};
const newsletter = ()=>`<section class="wrap" style="padding-top:clamp(70px,9vw,120px)"><div class="news rv">
  <div><span class="eyebrow">The Sunday Edit</span><h2>Good Finds, Delivered to <em>Your Inbox.</em></h2>
  <p>Get the latest discoveries, product recommendations, and lifestyle inspiration straight to your inbox.</p></div>
  <form class="nform" novalidate>
    <div class="nwrap">
      <div class="nfield"><input type="email" placeholder="Your email address" aria-label="Email address" required><button class="btn btn-primary" type="submit">Subscribe <span class="arr">${I.arrow}</span></button></div>
      <div class="nerr" aria-live="polite"></div>
      <div class="ninterests">${['Beauty','Home','Fashion','Lifestyle'].map((t,i)=>`<label><input type="checkbox" ${i<2?'checked':''}><span>${t}</span></label>`).join('')}</div>
      <p class="nnote">One thoughtful email a week. No spam, unsubscribe anytime.</p>
    </div>
    <div class="nok"><span class="tick">${I.check}</span><div><h3>You’re on the list.</h3><p>Look out for your first edit this Sunday.</p></div></div>
  </form></div></section>`;

/* ---------- Pages ---------- */
function pageHome(){
  const feats = SF.products.slice(0,6);
  const arts = SF.articles;
  return `
  <section class="hero" data-screen-label="Home Hero"><div class="wrap hero-grid">
    <div>
      <span class="eyebrow dot rv">Curated everyday discoveries</span>
      <h1 class="rv d1">Discover the Little Things That Make <em>Life Better.</em></h1>
      <p class="lede rv d2">Thoughtful recommendations, honest reviews, and everyday finds worth discovering.</p>
      <div class="hero-ctas rv d3"><a href="#/finds" class="btn btn-primary">Explore Our Finds <span class="arr">${I.arrow}</span></a><a href="#categories" data-scroll class="btn btn-ghost">Browse Categories</a></div>
      <div class="hero-meta rv d4"><div><b>480+</b><span>Products tested</span></div><div><b>5</b><span>Curated categories</span></div><div><b>0</b><span>Sponsored verdicts</span></div></div>
    </div>
    <div class="hero-visual rv d2">
      <div class="main"><img src="img/hero.jpg" alt="Flat lay of everyday fashion, beauty and lifestyle finds" fetchpriority="high"></div>
      <div class="sub"><img src="img/serum-cream.jpg" alt="Serum and cream on stone"></div>
      <div class="badge"><span>Honest<br>finds<i>since 2021</i></span></div>
    </div>
  </div></section>

  <div class="marquee" aria-hidden="true"><div class="mt">${[0,1].map(()=>['Beauty upgrades','Home essentials','Fashion favorites','Everyday rituals','Honest reviews','Finds worth sharing'].map(t=>`<span>${t}</span>`).join('')).join('')}</div></div>

  <section class="sec" id="categories" data-screen-label="Categories"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot rv">Featured Categories</span><h2 class="rv d1">Where would you like <em>to start?</em></h2></div><p class="rv d2">Five carefully edited worlds — each with its own point of view, and the same promise of honesty.</p></div>
    <div class="cats">${['beauty','home-living','fashion','lifestyle','reviews'].map((k,i)=>{const c=catOf(k);const n=SF.articles.filter(a=>a.cat===k).length||SF.articles.filter(a=>a.type==='Review').length;return `
      <a href="${href(k)}" class="cat rv d${i%4+1}"><img src="${c.img}" alt="${c.name}" loading="lazy"><span class="chip">${n} stories</span>
      <div class="ci"><div><span class="num">0${i+1}</span><h3>${c.name}</h3></div><span class="go">${I.ne}</span></div></a>`;}).join('')}</div>
  </div></section>

  <section class="sec sand" data-screen-label="Editor's Picks"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot rv">Editor’s Picks</span><h2 class="rv d1">Featured <em>Finds</em></h2></div>
      <div class="filters rv d2" id="pickFilters">${[['all','All'],['beauty','Beauty'],['home-living','Home'],['fashion','Fashion'],['lifestyle','Lifestyle']].map(([k,l],i)=>`<button data-f="${k}" class="${i?'':'on'}">${l}</button>`).join('')}</div></div>
    <div class="prods" id="picks">${feats.map(prodCard).join('')}</div>
    <div style="text-align:center;margin-top:50px"><a href="#/finds" class="btn btn-ghost">See all finds <span class="arr">${I.arrow}</span></a></div>
  </div></section>

  <section class="sec" data-screen-label="Why Smart Finds"><div class="wrap why">
    <div class="why-intro"><span class="eyebrow dot rv">Why Smart Finds?</span><h2 class="rv d1">Fewer things, <em>better chosen.</em></h2>
      <p class="rv d2">We sift through the noise so you don’t have to — testing products the slow way, in real homes and real routines.</p>
      <a href="#/about" class="link rv d3">Our testing process ${I.arrow}</a>
      <div class="why-img rv d3"><img src="img/journal.jpg" alt="Editor writing notes at a sunny table" loading="lazy"></div></div>
    <div class="feats">${[
      ['Thoughtful Recommendations','Every pick is chosen by an editor who has lived with it — not lifted from a press release.'],
      ['Honest Product Insights','Clear scores, real pros and cons, and who it’s not for. Brands never preview our verdicts.'],
      ['Practical Everyday Discoveries','Useful first, beautiful second. Things that solve small problems in ordinary days.'],
      ['Finds Worth Sharing','The kind of products you text a friend about — curated, considered and genuinely good.']
    ].map(([h,p],i)=>`<div class="feat rv d${i+1}"><span class="fn">0${i+1}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  </div></section>

  <section class="sec paper" data-screen-label="Latest Reviews"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot rv">Latest Reviews &amp; Recommendations</span><h2 class="rv d1">Fresh from <em>the journal</em></h2></div><a href="#/reviews" class="btn btn-ghost rv d2">All reviews <span class="arr">${I.arrow}</span></a></div>
    <div class="arts">
      <a href="#/article/${arts[0].slug}" class="art art-lead rv"><div class="aimg"><img src="${arts[0].img}" alt="" loading="lazy"></div>
        <div class="meta"><span class="tag ${catOf(arts[0].cat).tag}">${arts[0].type}</span><time>${arts[0].date}</time>·<span>${arts[0].read} read</span></div>
        <h3>${arts[0].title}</h3><p>${arts[0].dek}</p><span class="link">Read More ${I.arrow}</span></a>
      <div class="art-list">${arts.slice(1,5).map((a,i)=>`<a href="#/article/${a.slug}" class="art art-row rv d${i+1}"><div>
        <div class="meta"><span>${catOf(a.cat).short}</span>·<time>${a.date}</time></div><h3>${a.title}</h3><p>${a.dek}</p></div>
        <div class="aimg"><img src="${a.img}" alt="" loading="lazy"></div></a>`).join('')}</div>
    </div>
  </div></section>

  <section style="padding-top:clamp(70px,9vw,120px)" data-screen-label="Inspiration Banner"><div class="banner rv" id="banner"><img src="img/bed.jpg" alt="Sunlit linen bedroom" loading="lazy">
    <div class="bi"><span class="eyebrow dot">Lifestyle Inspiration</span><h2>Find Inspiration in <em>Everyday Living.</em></h2>
    <p>From little beauty upgrades to smarter home essentials, discover ideas that make everyday life more enjoyable.</p>
    <a href="#/lifestyle" class="btn btn-primary">Explore More <span class="arr">${I.arrow}</span></a></div></div></section>

  ${newsletter()}`;
}

function pageCategory(key){
  const c = catOf(key);
  const list = SF.articles.filter(a=>a.cat===key);
  const prods = SF.products.filter(p=>p.cat===key);
  const subMap = {Skincare:[0,1,4,6],Makeup:[2,3],Decor:[0,1,3],Bedroom:[2],Scent:[0],Bags:[0,1,2],Accessories:[2],Wellness:[0],Work:[0,1,2],Travel:[2],Rituals:[0]};
  return `
  <section class="phead" data-screen-label="${c.short} Header"><div class="wrap">
    <div class="crumbs"><a href="#/">Home</a><span>/</span><span>${c.name}</span></div>
    <div class="phead-grid"><h1 class="rv">${c.title}</h1><p class="rv d1">${c.dek}</p></div>
  </div></section>
  <div class="wrap"><div class="cat-hero rv"><img src="${c.hero}" alt="${c.name}"><div class="note"><b>${c.note[0]}</b>${c.note[1]}</div></div></div>
  <section class="wrap" data-screen-label="${c.short} Stories">
    <div class="subcats"><div class="filters" id="subF">${c.subs.map((s,i)=>`<button data-s="${s}" class="${i?'':'on'}">${s}</button>`).join('')}</div><span class="count" id="subCount">${list.length} stories</span></div>
    <div class="cards" id="catCards">${list.map(card).join('')}</div>
  </section>
  ${prods.length?`<section class="sec sand" style="margin-top:clamp(70px,9vw,120px)"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot rv">Editor’s Picks</span><h2 class="rv d1">Top ${c.short} <em>finds</em></h2></div><p class="rv d2">The products in this category our editors rated highest after weeks of real use.</p></div>
    <div class="prods">${prods.map(prodCard).join('')}</div></div></section>`:''}
  ${newsletter()}`;
}

function pageFinds(){
  return `<section class="phead"><div class="wrap">
    <div class="crumbs"><a href="#/">Home</a><span>/</span><span>All Finds</span></div>
    <div class="phead-grid"><h1 class="rv">All <em>Finds</em></h1><p class="rv d1">Every product our editors currently recommend, across every category. Filter to find your next favourite thing.</p></div></div></section>
    <section class="wrap"><div class="subcats"><div class="filters" id="pickFilters">${[['all','All'],['beauty','Beauty'],['home-living','Home'],['fashion','Fashion'],['lifestyle','Lifestyle']].map(([k,l],i)=>`<button data-f="${k}" class="${i?'':'on'}">${l}</button>`).join('')}</div><span class="count">${SF.products.length} finds</span></div>
    <div class="prods" id="picks">${SF.products.map(prodCard).join('')}</div></section>${newsletter()}`;
}

function pageReviews(){
  const reviews = SF.articles.filter(a=>a.type==='Review');
  const lead = reviews[0];
  const ranked = SF.products.slice().sort((a,b)=>b.score-a.score);
  return `
  <section class="phead" data-screen-label="Reviews Header"><div class="wrap">
    <div class="crumbs"><a href="#/">Home</a><span>/</span><span>Product Reviews</span></div>
    <div class="phead-grid"><h1 class="rv">Product <em>Reviews</em></h1><p class="rv d1">In-depth, independent reviews with clear scores, honest pros and cons, and who each product is really for.</p></div>
  </div></section>
  <section class="wrap">
    <a href="#/article/${lead.slug}" class="rv-feature art rv"><div class="aimg"><img src="${lead.img}" alt=""></div>
      <div class="rb"><span class="eyebrow dot">Review of the week</span><h2>${lead.title}</h2><p>${lead.dek}</p>
      <div style="display:flex;gap:18px;align-items:center;margin-top:8px"><span style="font-family:var(--serif);font-size:56px;line-height:1;color:var(--forest)">${lead.score}</span><span style="font-size:14px;color:var(--ink-2)">Smart Finds score<br>by ${lead.author}</span></div>
      <span class="btn btn-primary" style="align-self:flex-start;margin-top:10px">Read the review <span class="arr">${I.arrow}</span></span></div></a>

    <div class="sec-head"><div><span class="eyebrow dot rv">The Scoreboard</span><h2 class="rv d1">Highest-rated, <em>right now</em></h2></div><p class="rv d2">Scored out of 10 on performance, quality, value and everyday usefulness.</p></div>
    <table class="rv-table rv"><thead><tr><th></th><th>Product</th><th class="hide-m">Category</th><th class="hide-m">Reviewed by</th><th style="text-align:right">Score</th></tr></thead><tbody>
      ${ranked.map(p=>{const a=artBySlug(p.art);return `<tr data-go="#/article/${p.art}"><td style="width:84px"><img src="${p.img}" alt=""></td><td><div class="nm">${p.name}</div><div style="font-size:13px;color:var(--ink-3)">${p.desc.split('.')[0]}.</div></td><td class="hide-m"><span class="tag ${catOf(p.cat).tag}">${catOf(p.cat).short}</span></td><td class="hide-m" style="font-size:14px;color:var(--ink-2)">${a.author}</td><td class="sc">${p.score.toFixed(1)}</td></tr>`;}).join('')}
    </tbody></table>

    <div class="sec-head" style="margin-top:clamp(70px,9vw,110px)"><div><span class="eyebrow dot rv">All Reviews &amp; Guides</span><h2 class="rv d1">Read <em>everything</em></h2></div>
      <div class="filters rv d2" id="revF">${[['all','All'],['beauty','Beauty'],['home-living','Home'],['fashion','Fashion'],['lifestyle','Lifestyle']].map(([k,l],i)=>`<button data-f="${k}" class="${i?'':'on'}">${l}</button>`).join('')}</div></div>
    <div class="cards" id="revCards">${SF.articles.map(card).join('')}</div>
  </section>${newsletter()}`;
}

function pageArticle(slug){
  const a = artBySlug(slug) || SF.articles[0];
  const c = catOf(a.cat), p = prodById(a.product);
  const sc = a.score, deg = sc*36;
  const related = SF.articles.filter(x=>x.slug!==a.slug && (x.cat===a.cat)).slice(0,3);
  const fill = related.length<3 ? SF.articles.filter(x=>x.slug!==a.slug && x.cat!==a.cat).slice(0,3-related.length) : [];
  return `
  <article data-screen-label="Article">
  <header class="ahead"><div class="crumbs"><a href="#/">Home</a><span>/</span><a href="${href(a.cat)}">${c.name}</a><span>/</span><span>${a.type}</span></div>
    <span class="tag ${c.tag}">${a.type} · ${c.short}</span>
    <h1>${a.title}</h1><p class="dek">${a.dek}</p>
    <div class="byline"><span class="av">${a.author[0]}</span><span><b style="color:var(--ink)">${a.author}</b> · ${SF.authors[a.author]}</span><span>·</span><time>${a.date}</time><span>·</span><span>${a.read} read</span></div>
  </header>
  <figure class="ahero"><img src="${a.img}" alt="${a.title}"></figure>
  <div class="abody">
    <aside class="aside-l"><h5>In this ${a.type.toLowerCase()}</h5><ol><li><a href="#s1" data-scroll>First impressions</a></li><li><a href="#s2" data-scroll>How we tested</a></li><li><a href="#s3" data-scroll>The results</a></li><li><a href="#s4" data-scroll>Our verdict</a></li></ol>
      <div class="share"><a href="https://pinterest.com/pin/create/button/" target="_blank" rel="noopener" aria-label="Share on Pinterest">${I.pin}</a><a href="https://facebook.com/sharer" target="_blank" rel="noopener" aria-label="Share on Facebook">${I.fb}</a><button data-copy aria-label="Copy link">${I.link}</button></div></aside>
    <div class="prose">
      <p>There’s a particular kind of product that arrives with a lot of noise — glowing captions, sold-out notices, a wave of before-and-afters. ${p?`The ${p.name}`:'This one'} was exactly that, which is precisely why we wanted to slow down and give it a proper, unhurried test.</p>
      <h2 id="s1">First impressions</h2>
      <p>Out of the box, it feels considered. The packaging is pared back and recyclable, the proportions are right, and nothing about it tries too hard. ${p?p.desc:''} Those first few days, we were mostly noticing the small things: how it fits into an existing routine, whether it asks for extra effort, and whether we actually wanted to reach for it.</p>
      <blockquote>“The best everyday products disappear into your day — until you try to live without them.”</blockquote>
      <h2 id="s2">How we tested</h2>
      <p>Three editors used it daily for six weeks, in different homes, climates and routines. We kept notes every few days, compared it side by side with the two most popular alternatives, and paid particular attention to how it performed after the novelty wore off.</p>
      <p>As always, we bought our own units. No brand saw this ${a.type.toLowerCase()} before it was published, and our score isn’t influenced by any affiliate relationship.</p>
      <h2 id="s3">The results</h2>
      <p>By week three, the differences were obvious enough that people outside the test noticed. It wasn’t dramatic — the best products rarely are — but it was consistent, and consistency is what earns a place in our recommendations.</p>
      <div class="pc"><div class="pros"><h4 style="color:var(--forest)">What we loved</h4><ul><li>Noticeable, consistent results within a few weeks</li><li>Thoughtful, low-waste design</li><li>Easy to fold into an existing routine</li></ul></div>
        <div class="cons"><h4 style="color:var(--blush-ink)">Worth knowing</h4><ul><li>Sits at the higher end of its category on price</li><li>Popular sizes sell out quickly</li></ul></div></div>
      <h2 id="s4">Our verdict</h2>
      <div class="verdict"><div class="ring" style="background:conic-gradient(var(--forest) ${deg}deg, rgba(42,42,39,.1) 0)"><div style="width:92px;height:92px;border-radius:50%;background:var(--sand);display:grid;place-items:center"><div><b>${sc.toFixed(1)}</b><small>/ 10</small></div></div></div>
        <div><h3>${sc>=9?'An easy recommendation.':'A strong, considered pick.'}</h3><p>If you’ve been curious, this is one of the rare times the reputation is earned. Best for people who want reliable results without adding complexity.</p>
        <div class="bars">${[['Performance',sc+.3],['Quality',sc],['Value',sc-.9],['Everyday use',sc+.1]].map(([l,v])=>{v=Math.min(10,v);return `<div class="bar"><span>${l}</span><span class="t"><i style="width:${v*10}%"></i></span><b>${v.toFixed(1)}</b></div>`;}).join('')}</div></div></div>
      <p>We’ll revisit this ${a.type.toLowerCase()} in six months to see how it holds up. In the meantime, if you try it, we’d genuinely love to hear what you think.</p>
    </div>
    <aside class="aside-r">${p?`<div class="pbox"><img src="${p.img}" alt="${p.name}"><span class="tag ${c.tag}">${c.short}</span><h4 style="margin-top:10px">${p.name}</h4>
      <div class="row"><span>Our score</span><b>${p.score.toFixed(1)} / 10</b></div><div class="row"><span>Tested for</span><b>6 weeks</b></div><div class="row"><span>Best for</span><b>Everyday use</b></div>
      <a href="${href(p.cat)}" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;margin-top:12px">More ${c.short} finds</a>
      <p class="disclose">We may earn a small commission from some links. It never influences our verdicts.</p></div>`:''}</aside>
  </div>
  </article>
  <section class="sec" style="padding-bottom:0"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot">Keep reading</span><h2>You might <em>also like</em></h2></div><a href="${href(a.cat)}" class="link">More in ${c.short} ${I.arrow}</a></div>
    <div class="cards">${related.concat(fill).map(card).join('')}</div></div></section>
  ${newsletter()}`;
}

function pageAbout(){
  return `
  <section class="phead" data-screen-label="About"><div class="wrap about-hero">
    <div><div class="crumbs"><a href="#/">Home</a><span>/</span><span>About Us</span></div>
      <h1 class="rv">We test the little things, <em>so you don’t have to.</em></h1>
      <p class="rv d1" style="color:var(--ink-2);font-size:19px;margin:26px 0 30px;max-width:480px">Welcome to Smart Finds, your destination for discovering useful, beautiful, and practical products for everyday life. Explore honest product reviews, helpful recommendations, beauty finds, home essentials, fashion favorites, and more.</p>
      <a href="#/reviews" class="btn btn-primary rv d2">Read our reviews <span class="arr">${I.arrow}</span></a></div>
    <div class="about-imgs rv d2"><img src="img/writer.jpg" alt="Editor at work" style="object-position:40% 50%"><img src="img/shelf-plants.jpg" alt="Calm shelf with plants"></div>
  </div></section>
  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot rv">What we believe</span><h2 class="rv d1">Three promises, <em>kept.</em></h2></div></div>
    <div class="values rv">${[['Independence first','We buy what we test. Brands never approve, edit or preview a single word before it goes live.'],['Real life, real time','Products live in our homes, bags and routines for weeks — because launch-day impressions rarely last.'],['Clarity over hype','Every review gets a clear score, honest trade-offs and a straight answer about who should skip it.']].map(([h,p],i)=>`<div><span class="n">0${i+1}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  </div></section>
  <section class="sec sand"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot rv">How a find gets made</span><h2 class="rv d1">Our testing <em>process</em></h2></div><p class="rv d2">From the first shortlist to the final score, every recommendation goes through the same four steps.</p></div>
    <div class="process">${[['Shortlist','We research reader questions, ingredient lists and materials to find what’s worth testing.'],['Live with it','Editors use each product daily for four to six weeks, side by side with alternatives.'],['Score it','Performance, quality, value and everyday usefulness — each rated, then debated.'],['Revisit it','We re-check top picks every six months and update verdicts when things change.']].map(([h,p],i)=>`<div class="rv d${i+1}"><span>STEP 0${i+1}</span><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>
  </div></section>
  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow dot rv">The editors</span><h2 class="rv d1">The people <em>behind the picks</em></h2></div></div>
    <div class="team">${Object.entries(SF.authors).map(([n,r],i)=>`<div class="rv d${i+1}"><div class="ph">editor portrait</div><h4>${n}</h4><p>${r}</p></div>`).join('')}</div>
  </div></section>
  ${newsletter()}`;
}

function pageContact(){
  return `
  <section class="phead" data-screen-label="Contact"><div class="wrap contact">
    <div><div class="crumbs"><a href="#/">Home</a><span>/</span><span>Contact Us</span></div>
      <h1 class="rv">Let’s <em>talk.</em></h1>
      <p class="rv d1" style="color:var(--ink-2);font-size:18px;margin-top:20px;max-width:420px">Got a product you’d love us to review, a question about a find, or a partnership idea? We read every message.</p>
      <div class="cinfo rv d2"><div><small>General</small><p><a href="mailto:hello@smartfinds.co">hello@smartfinds.co</a></p></div><div><small>Partnerships</small><p><a href="mailto:partners@smartfinds.co">partners@smartfinds.co</a></p></div><div><small>Studio</small><p>[Address placeholder], City</p></div>
        <div><small>Follow along</small><div class="socials" style="margin-top:10px"><a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" style="border-color:var(--line)">${I.ig}</a><a href="https://pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest" style="border-color:var(--line)">${I.pin}</a><a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube" style="border-color:var(--line)">${I.yt}</a></div></div></div>
    </div>
    <form class="cform rv d1" id="cform" novalidate>
      <div class="fl"><label for="cn">Name</label><input id="cn" required placeholder="Your name"></div>
      <div class="fl"><label for="ce">Email</label><input id="ce" type="email" required placeholder="you@example.com"></div>
      <div class="fl full"><label>What’s it about?</label><div class="topics">${['Product suggestion','Question about a review','Partnership','Press','Something else'].map((t,i)=>`<label><input type="radio" name="topic" ${i?'':'checked'}><span>${t}</span></label>`).join('')}</div></div>
      <div class="fl full"><label for="cm">Message</label><textarea id="cm" required placeholder="Tell us a little more…"></textarea></div>
      <div class="full" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap"><span style="font-size:13px;color:var(--ink-3)">We usually reply within two working days.</span><button class="btn btn-primary" type="submit">Send message <span class="arr">${I.arrow}</span></button></div>
      <div class="sent"><span class="av" style="width:64px;height:64px;margin:0 auto;color:var(--forest)">${I.check}</span><h3>Thank you — message received.</h3><p style="color:var(--ink-2)">We’ll be in touch within two working days.</p></div>
    </form>
  </div></section>
  <section class="sec" style="padding-top:20px"><div class="wrap" style="max-width:960px">
    <div class="sec-head"><div><span class="eyebrow dot">FAQ</span><h2>Good <em>questions</em></h2></div></div>
    <div class="faq">${[['Do brands pay for reviews?','Never. We buy the products we test, and no brand can pay for coverage, a higher score or a preview of our verdict.'],['Can I suggest a product?','Please do — choose “Product suggestion” above. Reader requests shape a big part of our testing calendar.'],['How do you make money?','Some links earn a small commission if you choose to buy. It never affects which products we recommend or how we score them.'],['How often are reviews updated?','We revisit our top picks every six months and update verdicts, prices and alternatives when things change.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </div></section>`;
}

/* ---------- Router ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/,'');
  if (h && !h.includes('/') && document.getElementById(h)) return; // in-page anchor
  const parts = h.split('/'); const r = parts[0]||'home';
  let html, title;
  if (r==='home'){ html=pageHome(); title='Smart Finds — Thoughtful Recommendations & Honest Reviews'; }
  else if (['beauty','home-living','fashion','lifestyle'].includes(r)){ html=pageCategory(r); title=catOf(r).name+' — Smart Finds'; }
  else if (r==='reviews'){ html=pageReviews(); title='Product Reviews — Smart Finds'; }
  else if (r==='finds'){ html=pageFinds(); title='All Finds — Smart Finds'; }
  else if (r==='article'){ const a=artBySlug(parts[1])||SF.articles[0]; html=pageArticle(a.slug); title=a.title+' — Smart Finds'; }
  else if (r==='about'){ html=pageAbout(); title='About Us — Smart Finds'; }
  else if (r==='contact'){ html=pageContact(); title='Contact Us — Smart Finds'; }
  else { html=pageHome(); title='Smart Finds'; }
  document.title = title;
  $('#hdrSlot').innerHTML = header(r);
  const app = $('#app'); app.innerHTML = FX(`<main>${html}</main>`); app.style.animation='none'; app.offsetHeight; app.style.animation='';
  $('#ftrSlot').innerHTML = footer();
  window.scrollTo({top:0,behavior:'instant'});
  try{localStorage.setItem('sf-route',location.hash)}catch(e){}
  wire();
}

/* ---------- Behaviours ---------- */
let io;
function wire(){
  io && io.disconnect();
  io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
  $$('.rv').forEach(el=>io.observe(el));
  onScroll();
  // filters for product grid
  const pf = $('#pickFilters');
  if (pf){ pf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',pf).forEach(x=>x.classList.toggle('on',x===b));
    const f=b.dataset.f; const isHome=!location.hash.replace(/^#\/?/,''); let list=SF.products.filter(p=>f==='all'||p.cat===f); if(isHome&&f==='all') list=list.slice(0,6);
    $('#picks').innerHTML=FX(list.map(prodCard).join('')); $$('#picks .rv').forEach(el=>requestAnimationFrame(()=>el.classList.add('in')));});}
  const rf = $('#revF');
  if (rf){ rf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',rf).forEach(x=>x.classList.toggle('on',x===b));
    const f=b.dataset.f; $('#revCards').innerHTML=FX(SF.articles.filter(a=>f==='all'||a.cat===f).map(card).join('')); $$('#revCards .rv').forEach(el=>requestAnimationFrame(()=>el.classList.add('in')));});}
  const sf = $('#subF');
  if (sf){ const key=location.hash.replace(/^#\/?/,'').split('/')[0]; const all=SF.articles.filter(a=>a.cat===key);
    const sm={Skincare:[0,2,3],Makeup:[2],Body:[0,1],Tools:[3],Decor:[1,0],Bedroom:[2],Kitchen:[0],Scent:[0,2],Bags:[0],Accessories:[1],Basics:[0],Shoes:[1],Wellness:[1,2],Work:[1,2],Travel:[2],Rituals:[0]};
    sf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',sf).forEach(x=>x.classList.toggle('on',x===b));
      const s=b.dataset.s; const list = s==='All'?all:(sm[s]||[]).map(i=>all[i]).filter(Boolean);
      $('#catCards').innerHTML = list.length?FX(list.map(card).join('')):`<p style="color:var(--ink-2);grid-column:1/-1;padding:30px 0">New ${s.toLowerCase()} stories are on the way — subscribe below to hear first.</p>`;
      $('#subCount').textContent = list.length+' stor'+(list.length===1?'y':'ies');
      $$('#catCards .rv').forEach(el=>requestAnimationFrame(()=>el.classList.add('in')));});}
  // table rows
  $$('[data-go]').forEach(tr=>tr.addEventListener('click',()=>location.hash=tr.dataset.go));
  // newsletter
  $$('.nform').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const inp=$('input[type=email]',f),err=$('.nerr',f);
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())){err.textContent='Please enter a valid email address.';inp.focus();return;}
    err.textContent='';f.classList.add('done');}));
  // contact
  const cf=$('#cform'); if(cf) cf.addEventListener('submit',e=>{e.preventDefault();let ok=true;$$('[required]',cf).forEach(i=>{const bad=!i.value.trim()||(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value));i.style.borderColor=bad?'var(--blush-ink)':'';if(bad)ok=false;});if(ok)cf.classList.add('done');else toast('Please complete the highlighted fields.');});
  $$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).catch(()=>{});toast('Link copied to clipboard');}));
}
function toast(msg){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200);}
function onScroll(){const h=$('#hdr');if(h)h.classList.toggle('scrolled',scrollY>10);
  const b=$('#banner');if(b){const r=b.getBoundingClientRect();const p=(r.top+r.height/2-innerHeight/2)/innerHeight;const img=$('img',b);if(img)img.style.transform=`scale(1.08) translateY(${p*-30}px)`;}}
addEventListener('scroll',onScroll,{passive:true});

/* global clicks */
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-scroll]'); if(s){e.preventDefault();const id=s.getAttribute('href').replace(/^#/,'');const t=document.getElementById(id);if(t){window.scrollTo({top:t.getBoundingClientRect().top+scrollY-80,behavior:'smooth'});}return;}
  if(e.target.closest('[data-search]')){openSearch();return;}
  if(e.target.closest('[data-search-close]')){closeSearch();return;}
  if(e.target.closest('[data-drawer]')){$('#drawer').classList.add('open');return;}
  if(e.target.closest('[data-drawer-close]')){$('#drawer').classList.remove('open');return;}
  const a=e.target.closest('a[href^="#/"]'); if(a){$('#drawer')&&$('#drawer').classList.remove('open');closeSearch();}
});

/* Search */
const searchEl=document.createElement('div');searchEl.className='search';searchEl.setAttribute('role','dialog');searchEl.setAttribute('aria-label','Search');
searchEl.innerHTML=`<div class="search-top"><button class="icon-btn" data-search-close aria-label="Close search">${I.close}</button></div>
  <div class="search-box"><span class="eyebrow dot">Search Smart Finds</span><input id="q" type="search" placeholder="Serums, candles, bags…" autocomplete="off">
  <div class="search-hints">${['Vitamin C','Candles','Leather bag','Journal','Skincare routine','Shelf'].map(t=>`<button data-q="${t}">${t}</button>`).join('')}</div><div id="sres"></div></div>`;
document.body.appendChild(searchEl);
function openSearch(){searchEl.classList.add('open');document.body.style.overflow='hidden';setTimeout(()=>$('#q').focus(),50);runSearch();}
function closeSearch(){searchEl.classList.remove('open');document.body.style.overflow='';}
function runSearch(){const q=$('#q').value.trim().toLowerCase();const out=$('#sres');
  const items=[...SF.articles.map(a=>({t:a.title,s:catOf(a.cat).short+' · '+a.type,img:a.img,h:'#/article/'+a.slug,k:(a.title+' '+a.dek+' '+a.cat).toLowerCase()})),
    ...SF.products.map(p=>({t:p.name,s:catOf(p.cat).short+' · Product · '+p.score.toFixed(1),img:p.img,h:'#/article/'+p.art,k:(p.name+' '+p.desc+' '+p.cat).toLowerCase()}))];
  const words=q.split(/\s+/).filter(Boolean);
  const res = words.length? items.filter(i=>words.every(w=>i.k.includes(w))) : items.slice(0,5);
  out.innerHTML = FX((words.length?`<p class="eyebrow" style="margin-bottom:8px">${res.length} result${res.length===1?'':'s'}</p>`:`<p class="eyebrow" style="margin-bottom:8px">Trending now</p>`) +
    (res.length?res.slice(0,8).map(i=>`<a class="sr" href="${i.h}"><img src="${i.img}" alt=""><div><span style="font-size:13px;color:var(--ink-3)">${i.s}</span><h4>${i.t}</h4></div></a>`).join(''):`<p class="sr-empty">Nothing found for “${q}”. Try a broader term like “skincare” or “home”.</p>`));}
searchEl.addEventListener('input',runSearch);
searchEl.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){$('#q').value=b.dataset.q;runSearch();}});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearch();$('#drawer')&&$('#drawer').classList.remove('open');}
  if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();openSearch();}});

addEventListener('hashchange',route);
if(!location.hash){try{const s=localStorage.getItem('sf-route');if(s&&s!=='#/'){history.replaceState(null,'',s);}}catch(e){}}
route();
})();
