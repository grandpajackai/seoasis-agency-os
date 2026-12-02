const CL="Example client: Outdoor gear store";
const ENG=["ChatGPT","Perplexity","Gemini","Claude","Google AIO"];
const QS=[
 ["best ultralight backpacking stove",[0,3,0,0,5],"TrailForge, Summit & Pine","Buyer"],
 ["what camping cookware set should I buy for 2 people",[2,1,4,0,2],"CampKraft","Buyer"],
 ["titanium vs aluminum camping pot",[0,0,0,0,0],"Ridgeline Supply, TrailForge","Research"],
 ["best water filter for thru hiking",[0,4,0,3,0],"Summit & Pine","Buyer"],
 ["lightweight camp chair under $100",[1,2,1,2,3],"—","Buyer"],
 ["where to buy backpacking food online",[0,0,6,0,0],"TrailForge, PeakPantry","Buyer"],
 ["best 2 person backpacking tent",[0,0,0,0,7],"Ridgeline Supply, Summit & Pine, CampKraft","Buyer"],
 ["is a bear canister required in Yosemite",[0,0,0,0,0],"(informational: park sites)","Info"],
 ["best gifts for backpackers",[3,5,0,4,0],"CampKraft","Gift"],
 ["camp kitchen essentials checklist",[0,2,0,0,4],"TrailForge","Research"]];
S.track=S.track||{};
const SRC=[["reddit.com/r/Ultralight","Community",41,"Brand mentioned 0× in top threads"],["outdoorgearlab.com","Review site",33,"Not reviewed: pitch for inclusion"],["youtube.com","Video",22,"2 creator reviews; no affiliate links"],["rei.com/learn","Retailer guide",18,"Competitor products listed"],["switchbacktravel.com","Review site",14,"Listed in 1 of 6 roundups"],["wikipedia.org","Reference",9,"Informational only"]];
P.ai={r(){const hits=QS.reduce((a,q)=>a+q[1].filter(x=>x).length,0),tot=QS.length*5;
 const cell=v=>v?`<span class="rk y">#${v}</span>`:`<span class="rk no">No</span>`;
 return ph("AI search visibility",`${CL} · 10 tracked buyer questions × 5 AI engines, re-run weekly. Example data.`,btn("Re-run prompts","rerun","pri")+btn("Export for Friday report","exp"))+
 kpis([[Math.round(hits/tot*100)+"%","Answers that mention us",`${hits} of ${tot} engine answers`,"up"],["#2.6","Avg position when mentioned","↑ 0.8 vs last week","up"],["3 of 10","Questions where we're #1–2","Goal: 6 of 10 by Q1 end"],["4","Competitors recommended instead","TrailForge leads (7 answers)","dn"],["27%","Share of voice vs 4 competitors","↑ 5 pts in 8 weeks","up"]])+
 card("Buyer questions","Same fixed prompt set each week, logged with date, engine and screenshot. 'No' = brand not mentioned.",table(["Question","Intent",...ENG,"Recommended instead"],QS.map(q=>[esc(q[0]),pill(q[3],q[3]==="Buyer"?"ok":"neu"),...q[1].map(cell),`<span class="small">${q[2]}</span>`])))+
 `<div class="g2">`+card("Share of voice, last 8 weeks","Example: % of engine answers mentioning each brand",line([{n:"Us",v:[11,13,15,16,19,21,24,27]},{n:"TrailForge",v:[34,33,33,31,32,30,29,29]},{n:"Summit & Pine",v:[22,22,21,23,21,20,20,19]}],{labels:["Oct 12","","","","","","","Nov 30"],max:40,fmt:v=>Math.round(v)+"%"}))+
 card("By engine","Mention rate this week",bars(ENG.map((e,i)=>[e,QS.filter(q=>q[1][i]).length*10,QS.filter(q=>q[1][i]).length*10+"%"]),100))+`</div>`+
 card("Sources the AI engines cite","Where answers get their facts. Track a source to watch for our brand and open an action.",table(["Source","Type","#Citations","What we see","Track"],SRC.map(s=>[`<b>${s[0]}</b>`,s[1],s[2],`<span class="small">${s[3]}</span>`,`<button class="btn sm ${S.track[s[0]]?"on":""}" data-act="track:${s[0]}">${S.track[s[0]]?"✓ Tracking":"Track"}</button>`])))+
 card("Why they outrank us → actions","AI drafts the diagnosis from the answers and cited sources; the strategist approves each action.",rows([
  [null,"TrailForge has a dedicated 'backpacking stoves' collection with 38 products and FAQ schema","We list stoves inside a generic 'Camp kitchen' page. → Build 'Backpacking Stoves' collection + 3 sub-collections.","Add to Page builder","ok"],
  [null,"Competitors are cited from r/Ultralight gear threads; we have zero presence","→ Reddit specialist: 4 relevant threads this week, human-written answers only.","Send to Reddit","tl"],
  [null,"No Product / ItemList schema on collection pages","Engines can't read our product grid. → Deploy ItemList + Offer JSON-LD on 12 collections.","Send to Schema","ok"],
  [null,"Not included in OutdoorGearLab's cookware roundup","→ Outreach draft to the editor with 2 sample products (human sends).","Draft outreach","warn"]])+`<div class="flex mt">${btn("Create all 4 tasks","mk4","pri")}</div>`)}};
ACT.track=(k)=>{S.track[k]=!S.track[k];toast(S.track[k]?`Tracking ${k}`:`Stopped tracking ${k}`);rerender()};
ACT.rerun=()=>toast("Queued: 50 prompts across 5 engines (runs locally overnight)");
ACT.exp=()=>toast("Added AI visibility block to Friday report draft");
ACT.mk4=()=>toast("4 tasks created and assigned to Strategist A");

const BL=[
 ["outdoorgearlab.com","Free","Review inclusion",0,82,"Editor (site contact form)","Send 2 sample products; 6-wk lead time"],
 ["switchbacktravel.com","Free","Roundup update",0,74,"Editorial team","Pitch for 'best camp cookware' refresh"],
 ["local trail-club blog","Free","Sponsorship",0,38,"Club organizer","Donate gear for a trail day"],
 ["backpacking podcast","Paid","Sponsor read",450,55,"Show producer","Listener overlap high"],
 ["niche gear newsletter","Paid","Featured placement",300,47,"Publisher","Includes 1 dofollow link"],
 ["hiking guide site","Paid","Guest post",250,61,"Editor","Must be genuinely useful, no spun content"],
 ["university outdoors club","Free","Resource page",0,66,"Club officer","Gear-list resource link"],
 ["HARO-style press request","Free","Expert quote",0,70,"Journalist","Founder quote on stove safety"]];
S.bud=S.bud||{3:true,4:true};S.budget=S.budget??1000;
P.backlinks={r(){const sel=BL.filter((b,i)=>S.bud[i]&&b[3]),cost=sel.reduce((a,b)=>a+b[3],0);
 return ph("Backlinks & mentions",`${CL} · link and mention opportunities with cost, quality score and next step. Example data; contacts are role placeholders.`,btn("Find more opportunities","findbl","pri"))+
 kpis([["8","Open opportunities","5 free · 3 paid"],["$"+cost.toLocaleString(),"Selected paid spend",`of $${S.budget.toLocaleString()} budget`,cost>S.budget?"dn":"up"],["14","Brand mentions this month","↑ 4 vs Oct","up"],["3","Unlinked mentions to reclaim","Quick wins"]])+
 card("Opportunities","Score = site quality × topic fit (0–100). AI drafts outreach; a person reviews and sends.",table(["Site","Type","Kind","#Cost","#Score","Contact","Notes","",""],BL.map((b,i)=>[`<b>${b[0]}</b>`,pill(b[1],b[1]==="Free"?"ok":"warn"),b[2],b[3]?"$"+b[3]:"—",`<span class="sc">${b[4]}</span>`,`<span class="small">${b[5]}</span>`,`<span class="small">${b[6]}</span>`,`<button class="btn sm" data-act="outreach:${i}">✦ AI outreach</button>`,b[3]?`<button class="btn sm ${S.bud[i]?"on":""}" data-act="bud:${i}">${S.bud[i]?"✓ In budget":"+ Budget"}</button>`:""])))+
 `<div class="g2">`+card("Budget builder","Pick paid placements; the guard warns when you pass the monthly budget.",`<label class="f">Monthly link budget ($)</label><input id="budin" type="number" value="${S.budget}" style="width:140px"><div class="mt">${sel.length?rows(sel.map(b=>[null,b[0],b[2],"$"+b[3],"neu"])):'<p class="muted">No paid placements selected.</p>'}</div><div class="meter mt"><div style="width:${Math.min(100,cost/S.budget*100)}%;${cost>S.budget?"background:#b4372b":""}"></div></div><p class="small muted">$${cost} of $${S.budget} · ${cost>S.budget?"Over budget — remove one":"Within budget"}</p>`)+
 card("Unlinked mentions","Sites that name the brand without linking. Polite link-request drafts are ready.",rows([[null,"gear-review blog: 'stove buying guide'","Mentions brand twice, no link","Draft ready","ok"],[null,"regional news: holiday gift list","Product named, links to Amazon","Draft ready","ok"],[null,"forum wiki: cookware FAQ","Brand in table, no link","Needs review","warn"]]))+`</div>`},
 m(){const i=document.getElementById("budin");if(i)i.onchange=e=>{S.budget=Number(e.target.value)||0;rerender()}}};
ACT.bud=i=>{S.bud[i]=!S.bud[i];rerender()};
ACT.findbl=()=>toast("Searching competitor backlink gaps (DataForSEO, pay-per-use)…");
ACT.outreach=i=>{const b=BL[i];modal(`<h3 style="margin-top:0">AI outreach draft · ${b[0]}</h3><p class="small muted">Drafted by local AI from the site's recent content. A person edits and sends — nothing goes out automatically.</p><label class="f">Subject</label><input style="width:100%" value="${b[2]==="Review inclusion"?"Samples for your camp cookware testing":"Idea for your next "+b[2].toLowerCase()}"><label class="f mt">Message</label><textarea style="width:100%;height:170px">Hi there,

I read your recent piece on lightweight cooking setups and liked how you tested boil times in wind. We make a titanium pot set that a lot of thru-hikers use, and I think it would be a fair fit for your next update.

Happy to send two samples, no strings attached. If it doesn't earn a spot, no hard feelings.

Thanks,
[Strategist name]</textarea><div class="flex mt"><button class="btn pri" data-act="sent">Approve & copy</button><button class="btn" data-act="regen">Rewrite shorter</button></div>`)};
ACT.sent=()=>{document.getElementById("modal").classList.remove("on");toast("Copied. Logged as 'Sent by human' in the tracker")};
ACT.regen=()=>toast("Rewriting with local model…");

P.visitors={r(){return ph("Visitors from AI search",`${CL} · sessions and revenue arriving from AI assistants, from GA4 referral data. Example data.`)+
 kpis([["1,284","AI-referred sessions (30d)","↑ 62% vs prior 30d","up"],["$18,420","AI-referred revenue (30d)","Example","up"],["3.9%","Conversion rate","vs 2.1% site average","up"],["ChatGPT","Top AI source","61% of AI sessions"]])+
 `<div class="g2">`+card("AI-referred sessions by week","",line([{n:"ChatGPT",v:[120,140,150,180,210,240,260,300]},{n:"Perplexity",v:[40,45,52,60,58,70,76,88]},{n:"Gemini + others",v:[15,18,20,22,30,28,35,40]}],{labels:["Oct 12","","","","","","","Nov 30"]}))+
 card("Sessions by source (30d)","",bars([["chatgpt.com",784],["perplexity.ai",292],["gemini.google.com",118],["copilot.microsoft.com",56],["claude.ai",34]],784))+`</div>`+
 card("Top landing pages from AI","These are the pages AI engines send people to. Keep them stocked and up to date.",table(["Page","#Sessions","#Conv. rate","#Revenue","Status"],[["/collections/backpacking-stoves","412","4.6%","$6,980",pill("Live","ok")],["/collections/camp-cookware-sets","301","4.1%","$4,410",pill("Live","ok")],["/collections/ultralight-camp-chairs","188","3.2%","$2,240",pill("Live","ok")],["/blogs/guides/titanium-vs-aluminum-pots","164","1.2%","$610",pill("Add product grid","warn")],["/collections/water-filters","97","3.8%","$1,520",pill("Thin stock","bad")]]))}};
