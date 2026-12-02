const COLS=[
 {n:"Backpacking Stoves",sh:"Stoves",kw:"backpacking stove",v:14800,st:"live",subs:[["Canister Stoves",4400,"live"],["Alcohol Stoves",1900,"building"],["Wood-Burning Stoves",2900,"planned"]],blog:"Stove fuel efficiency guide"},
 {n:"Camp Cookware",sh:"Cookware",kw:"camping cookware",v:22100,st:"live",subs:[["Titanium Pots",3600,"live"],["Cookware Sets for 2",2400,"live"],["Camp Kettles",1600,"building"]],blog:"Titanium vs aluminum pots"},
 {n:"Water Filters",sh:"Filters",kw:"backpacking water filter",v:18100,st:"building",subs:[["Squeeze Filters",5400,"building"],["Gravity Filters",2900,"planned"]],blog:"Water treatment for thru-hikes"},
 {n:"Camp Chairs",sh:"Chairs",kw:"camping chair",v:49500,st:"live",subs:[["Ultralight Chairs",6600,"live"],["Chairs Under $100",2900,"building"]],blog:"How we test camp chairs"},
 {n:"Backpacking Food",sh:"Food",kw:"backpacking meals",v:12100,st:"planned",subs:[["Freeze-Dried Meals",8100,"planned"],["High-Calorie Snacks",1300,"planned"]],blog:"7-day trail menu"},
 {n:"Tents",sh:"Tents",kw:"backpacking tent",v:33100,st:"building",subs:[["2-Person Tents",9900,"building"],["Trekking Pole Tents",3600,"planned"],["Tent Footprints",1900,"planned"]],blog:"Tent weight vs livability"}];
const STC={live:"#4a7c5f",building:"#3B8585",planned:"#d8cabb"};const STL={live:"Live",building:"Building",planned:"Planned"};
S.sel=S.sel??null;
P.map={r(){const W=900,c=450,r1=150,r2=268,r3=350,r4=410;let L="",N="",sel=S.sel;
 const on=k=>sel===null||k===sel;
 COLS.forEach((co,i)=>{const a=-Math.PI/2+i*2*Math.PI/COLS.length;const x=c+r1*Math.cos(a),y=c+r1*Math.sin(a);const dim=on(i)?"":"dim";
  L+=`<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#b5d9c0" stroke-width="3" class="${dim}"/>`;
  const sp=0.5;co.subs.forEach((s,j)=>{const b=a+(j-(co.subs.length-1)/2)*sp/ (co.subs.length>2?1.2:1);const sx=c+r2*Math.cos(b),sy=c+r2*Math.sin(b);
   L+=`<line x1="${x}" y1="${y}" x2="${sx}" y2="${sy}" stroke="#d8cabb" stroke-width="1.6" class="${dim}"/>`;
   N+=`<g class="nd ${dim}" data-act="msel:${i}"><circle cx="${sx}" cy="${sy}" r="${10+Math.sqrt(s[1])/14}" fill="${STC[s[2]]}" stroke="#fff" stroke-width="2"/><text x="${sx}" y="${sy+ (sy>c?30:-22)}" font-size="15" text-anchor="middle" fill="#4d4640">${s[0]}</text></g>`});
  const bx=c+r3*Math.cos(a+0.33),by=c+r3*Math.sin(a+0.33);
  L+=`<line x1="${x}" y1="${y}" x2="${bx}" y2="${by}" stroke="#F0734F" stroke-width="1.3" stroke-dasharray="4 4" class="${dim}"/>`;
  N+=`<g class="nd ${dim}" data-act="msel:${i}"><rect x="${bx-9}" y="${by-9}" width="18" height="18" rx="4" fill="#F0734F"/><text x="${bx}" y="${by+4}" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">B</text></g>`;
  N+=`<g class="nd ${dim}" data-act="msel:${i}"><circle cx="${x}" cy="${y}" r="${30+Math.sqrt(co.v)/14}" fill="${STC[co.st]}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+4}" font-size="15" font-weight="700" text-anchor="middle" fill="${co.st==="planned"?"#4d4640":"#fff"}">${co.sh}</text></g>`});
 for(let k=0;k<30;k++){const a=k*2*Math.PI/30;const x=c+r4*Math.cos(a),y=c+r4*Math.sin(a);const ci=Math.floor(((a+Math.PI/2)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)/(2*Math.PI)*COLS.length);
  N+=`<g class="nd ${on(ci)?"":"dim"}"><circle cx="${x}" cy="${y}" r="7" fill="#ff4500" opacity=".85"/><text x="${x}" y="${y+3}" font-size="7" font-weight="700" text-anchor="middle" fill="#fff">r/</text></g>`}
 L=`<circle cx="${c}" cy="${c}" r="${r4}" fill="none" stroke="#f3ece2" stroke-width="22"/>`+L;
 N+=`<g data-act="msel:-1" class="nd"><circle cx="${c}" cy="${c}" r="58" fill="#161514"/><text x="${c}" y="${c-4}" font-size="15" font-weight="700" text-anchor="middle" fill="#fff">Your Store</text><text x="${c}" y="${c+15}" font-size="11" text-anchor="middle" fill="#d8ecde">homepage</text></g>`;
 const co=sel!==null?COLS[sel]:null;
 const side=co?card(co.n,`Hub collection · target “${co.kw}” · ${co.v.toLocaleString()} searches/mo (example)`,`<div class="flex">${pill(STL[co.st],co.st==="live"?"ok":co.st==="building"?"tl":"neu")}</div>`+table(["Sub-collection","#Searches/mo","Status"],co.subs.map(s=>[s[0],s[1].toLocaleString(),pill(STL[s[2]],s[2]==="live"?"ok":s[2]==="building"?"tl":"neu")]))+`<p class="small mt"><b>Supporting blog:</b> ${co.blog}<br><b>Reddit ring:</b> 5 threads mapped to this hub</p><div class="flex">${btn("Open in Page builder","goto:builder","pri")}${btn("See keyword cluster","goto:clusters")}</div>`)
  :card("How to read the map","Click any hub to focus it.",ul(["Centre: the store's homepage","Ring 1: hub collections (size = search demand)","Ring 2: sub-collections built ~5 per week","Orange squares: supporting blog posts linking back","Outer ring: Reddit threads that build authority inward"])+`<div class="mt">${table(["Status","#Pages"],[[pill("Live","ok"),COLS.reduce((a,c)=>a+(c.st==="live")+c.subs.filter(s=>s[2]==="live").length,0)],[pill("Building","tl"),COLS.reduce((a,c)=>a+(c.st==="building")+c.subs.filter(s=>s[2]==="building").length,0)],[pill("Planned","neu"),COLS.reduce((a,c)=>a+(c.st==="planned")+c.subs.filter(s=>s[2]==="planned").length,0)]])}</div>`);
 return ph("Collection Strategy Map",`${CL} · the SEOasis hub-and-spoke system, live. Example data.`,btn("Show all","msel:-1"))+
 `<div class="mapwrap"><div class="card map"><div class="leg" style="margin-bottom:8px"><span style="--c:#4a7c5f">Live</span><span style="--c:#3B8585">Building</span><span style="--c:#d8cabb">Planned</span><span style="--c:#F0734F">Blog</span><span style="--c:#ff4500">Reddit thread</span></div><svg viewBox="0 0 ${W} ${W}">${L}${N}</svg></div><div>${side}</div></div>`}};
ACT.msel=i=>{S.sel=Number(i)<0?null:Number(i);rerender()};
ACT.goto=p=>{go(p);window.scrollTo(0,0)};

const CLU=[
 ["backpacking stove",14800,26,"Buyer","/collections/backpacking-stoves","live",["canister stove for backpacking","best lightweight stove","jetboil alternative","compact camping stove","stove for thru hiking"]],
 ["camping cookware set",22100,41,"Buyer","/collections/camp-cookware","live",["cookware set for 2","nesting camp pots","backpacking cook kit","camping pot and pan set"]],
 ["titanium camping pot",3600,14,"Buyer","/collections/titanium-pots","live",["titanium pot 750ml","titanium mug pot","ultralight titanium cookware"]],
 ["backpacking water filter",18100,33,"Buyer","/collections/water-filters","building",["squeeze water filter","gravity filter camping","water purifier for hiking"]],
 ["2 person backpacking tent",9900,22,"Buyer","/collections/2-person-tents","building",["lightweight 2 person tent","freestanding backpacking tent","2p tent under 3 lbs"]],
 ["freeze dried meals",8100,19,"Buyer","(not yet mapped)","planned",["best freeze dried food","backpacking dinners","high calorie trail meals"]],
 ["titanium vs aluminum pot",1300,8,"Research","/blogs/guides/titanium-vs-aluminum-pots","live",["is titanium cookware safe","aluminum pot camping"]],
 ["camp kitchen checklist",2400,11,"Research","(blog planned)","planned",["what to bring for camp cooking","camp kitchen essentials"]]];
S.copen=S.copen??0;S.cf=S.cf||"all";
P.clusters={r(){const list=CLU.filter(c=>S.cf==="all"||c[3]===S.cf);
 return ph("Keyword clusters",`${CL} · 1,184 transactional keywords grouped into 46 clusters (8 shown). Each cluster maps to one page. Example data.`,btn("Re-cluster with local AI","reclu","pri"))+
 kpis([["1,184","Keywords mapped"],["46","Clusters"],["31","Mapped to a page"],["15","Unmapped = new page ideas","Feeds Page builder"]])+
 card("Clusters","Click a row to see the keywords inside. Strategist approves groups before pages are planned.",`<div class="tabs">${["all","Buyer","Research"].map(f=>`<button class="${S.cf===f?"on":""}" data-act="cf:${f}">${f==="all"?"All":f}</button>`).join("")}</div>`+
 table(["Head term","#Searches/mo","#Keywords","Intent","Mapped page","Status",""],list.map(c=>{const i=CLU.indexOf(c);return [`<b>${c[0]}</b>${S.copen===i?`<div class="small muted" style="margin-top:4px">${c[6].join(" · ")} …</div>`:""}`,c[1].toLocaleString(),c[2],pill(c[3],c[3]==="Buyer"?"ok":"neu"),`<span class="small">${c[4]}</span>`,pill(STL[c[5]],c[5]==="live"?"ok":c[5]==="building"?"tl":"neu"),`<button class="btn sm" data-act="copen:${i}">${S.copen===i?"Hide":"Keywords"}</button>`]})))}};
ACT.cf=f=>{S.cf=f;rerender()};ACT.copen=i=>{S.copen=S.copen===Number(i)?-1:Number(i);rerender()};ACT.reclu=()=>toast("Re-clustering 1,184 keywords on local model (about 4 min)…");

const PQ=[
 ["Alcohol Stoves","alcohol stove",1900,"Draft ready","Valid",12],["Camp Kettles","camp kettle",1600,"In review","Valid",9],["Squeeze Filters","squeeze water filter",5400,"Draft ready","Missing Offer",7],["Chairs Under $100","camping chair under 100",2900,"Drafting","Not generated",18],["2-Person Tents","2 person backpacking tent",9900,"Drafting","Not generated",11],
 ["Gravity Filters","gravity water filter",2900,"Queued","—",5],["Trekking Pole Tents","trekking pole tent",3600,"Queued","—",6],["Tent Footprints","tent footprint",1900,"Queued","—",8]];
S.pq=S.pq??0;S.pace=S.pace??5;
P.builder={r(){const p=PQ[S.pq];const wk=PQ.slice(0,5),over=Math.max(0,PQ.length-S.pace);
 return ph("Page builder",`${CL} · this week's collection pages, built to the SEOasis standard: real product grid, keyword-matched title/H1/meta, JSON-LD, internal links. Example data.`,btn("Publish approved pages","pub","pri"))+
 `<div class="g3">`+card("Crawl-pacing guard","Ships about 5 pages a week so Google can crawl and judge each batch.",`<label class="f">Max new pages per week</label><input id="pace" type="number" value="${S.pace}" style="width:90px"><div class="meter mt"><div style="width:${Math.min(100,wk.length/S.pace*100)}%"></div></div><p class="small">${Math.min(5,S.pace)} of ${S.pace} slots used this week · <b>${over}</b> pages held for next week${S.pace>8?' · <span style="color:#b4372b">Too fast: index bloat risk</span>':""}</p>`)+
 card("This week","Dec 7–11 (example)",kpis([["5","Pages in batch"],["2","Ready to publish"]]))+
 card("Pre-publish QA","Automatic checks before anything goes live",rows([[null,"Titles & metas","5 of 5 within length","Pass","ok"],[null,"Product grid ≥ 8 items","Squeeze Filters has 7","Fix","warn"],[null,"JSON-LD valid","1 missing Offer","Fix","warn"],[null,"Internal links","Each page has hub + 2 siblings","Pass","ok"]]))+`</div>`+
 card("Queue","Click a page to preview it.",table(["Page","Target keyword","#Searches/mo","#Products","Draft","JSON-LD",""],PQ.map((q,i)=>[`<b>${q[0]}</b>${i>=S.pace?' <span class="pill neu">Next week</span>':""}`,q[1],q[2].toLocaleString(),q[5],pill(q[3],q[3]==="Draft ready"?"ok":q[3]==="In review"?"tl":"neu"),pill(q[4],q[4]==="Valid"?"ok":q[4]==="Missing Offer"?"warn":"neu"),`<button class="btn sm ${S.pq===i?"on":""}" data-act="pq:${i}">Preview</button>`])))+
 `<div class="g2">`+card("Preview · "+p[0],`/collections/${p[0].toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,`<div class="small muted">Title</div><b>${p[0]} | Lightweight & Trail-Tested | Example Store</b><div class="small muted mt">H1 + intro (AI draft, human-edited)</div><p style="margin:2px 0 10px"><b>${p[0]}</b> — picked for weight, packability and real trail use. Compare ${p[5]} options below, with fuel type and boil time on every card.</p><div class="prod">${Array.from({length:Math.min(8,p[5])},(_,k)=>`<div class="pc"><div class="im">▲</div>Product ${k+1}<br><b>$${(29+k*7)}</b></div>`).join("")}</div>`)+
 card("JSON-LD","Generated from the live product grid",`<pre class="code">${esc(JSON.stringify({"@context":"https://schema.org","@type":"CollectionPage","name":p[0],"mainEntity":{"@type":"ItemList","numberOfItems":p[5],"itemListElement":[{"@type":"ListItem","position":1,"item":{"@type":"Product","name":"Product 1","offers":{"@type":"Offer","price":"29.00","priceCurrency":"USD","availability":"InStock"}}}]}},null,2))}</pre><div class="flex mt">${pill(p[4],p[4]==="Valid"?"ok":"warn")}${btn("Validate","val")}</div>`)+`</div>`},
 m(){const i=document.getElementById("pace");if(i)i.onchange=e=>{S.pace=Math.max(1,Number(e.target.value)||5);rerender()}}};
ACT.pq=i=>{S.pq=Number(i);rerender()};ACT.pub=()=>toast("2 approved pages sent to Shopify as drafts — strategist clicks publish");ACT.val=()=>toast("Schema validated locally: no errors");

P.schema={r(){return ph("Schema",`${CL} · structured data coverage so AI crawlers can read products. Example data.`,btn("Fix all with AI drafts","fixsch","pri"))+
 kpis([["86%","Pages with valid JSON-LD","↑ from 12% at kickoff","up"],["12","Collections missing ItemList"],["3","Errors after theme update","Found overnight","dn"],["Organization, Product, ItemList, FAQ, Breadcrumb","Types in use"]])+
 card("Coverage by page type","",table(["Page type","#Pages","#Valid","Missing","Status"],[["Product","412","409","3 lost Offer after theme update",pill("Fix","warn")],["Collection","58","46","ItemList on 12",pill("In progress","tl")],["Blog","34","34","—",pill("Good","ok")],["Homepage","1","1","—",pill("Good","ok")],["Location / service (local clients)","—","—","LocalBusiness template ready",pill("Ready","ok")]]))+
 card("Recent changes","",rows([["Today","3 product pages lost Offer markup after a theme update","Auto-detected; fix drafted","Review","warn"],["Dec 1","ItemList added to 6 collections","Validated","Done","ok"],["Nov 28","FAQ schema added to 4 guides","Validated","Done","ok"]]))}};
ACT.fixsch=()=>toast("15 fixes drafted. Strategist reviews before publishing");

P.links={r(){return ph("Internal links",`${CL} · hub-and-spoke links that pass authority to money pages. Example data.`,btn("Apply suggested links","applnk","pri"))+
 kpis([["38","Suggested links","Waiting for review"],["4","Orphan pages","No internal links in"],["2.1","Avg clicks from homepage","Target ≤ 3"]])+
 card("Suggestions","AI finds the best anchor and placement; strategist approves.",table(["From page","To page","Anchor text","Why",""],[["/blogs/guides/titanium-vs-aluminum-pots","/collections/titanium-pots","titanium camping pots","Blog ranks; pass authority to money page",btn("Approve","ok1","sm")],["/collections/camp-cookware","/collections/camp-kettles","camp kettles","New sub-collection has 0 links in",btn("Approve","ok1","sm")],["/collections/backpacking-stoves","/collections/alcohol-stoves","alcohol stoves","Hub → spoke",btn("Approve","ok1","sm")],["/products/ti-pot-750","/collections/titanium-pots","more titanium pots","Product → parent collection",btn("Approve","ok1","sm")]]))+
 card("Orphan pages","",rows([[null,"/collections/tent-stakes","0 internal links in","Link from Tents hub","warn"],[null,"/blogs/news/spring-sale","Expired promo","Redirect","neu"]]))}};
ACT.ok1=(a,el)=>{el.textContent="✓ Approved";el.classList.add("on")};ACT.applnk=()=>toast("Links staged in Shopify theme drafts");

P.roadmap={r(){return ph("Roadmap",`${CL} · the 90-day sprint, following the SEOasis method. Example data.`)+
 card("Sprint 2 · Oct 6 – Jan 3","",steps([["Weeks 1–2 · Audit & foundation ✓","Data pulled, keyword map, schema, internal-link restructure, Reddit kickoff."],["Weeks 3–10 · Page buildout (now)","5 pages/week: 31 of 40 planned pages live."],["Month 3+ · Compounding","Tipping-point pages (positions 5–9) prioritised weekly."],["Week 13 · Recalibrate","Post-mortem Jan 3 → next-quarter plan. Pack pre-filled from data."]]))+
 `<div class="g2">`+card("Plan vs. shipped","Pages live by week",line([{n:"Shipped",v:[0,0,4,9,14,19,24,28,31]},{n:"Plan",v:[0,0,5,10,15,20,25,30,35],dash:1}],{labels:["W1","","","","","","","","W9"]}))+
 card("Recalibration pack (draft)","",ul(["Keep: cookware hub (top AI-referred revenue)","Expand: water filters (high demand, thin stock — ask client)","Fix: 3 pages stuck on page 2 → refresh copy + links","Stop: low-intent blog topics"]))+`</div>`}};
