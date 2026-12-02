const GUIDE=[
 ["map","Collection Strategy Map","Ready","Shows their own hub-and-spoke method running as software, not a slide.","“This is your system — every hub, sub-collection, blog and Reddit thread for a client, live.” Click a hub."],
 ["builder","Page builder","Ready","Their core service is ~5 pages a week; this is where strategist hours go.","“AI drafts each page, grid and schema; your strategist edits and approves. The pacing guard keeps it at 5 a week.”"],
 ["clusters","Keyword clusters","Ready","Clustering 600–1,600+ keywords is slow manual Sheets work today.","“Clusters are done before the strategist sits down; they approve, not build.”"],
 ["ai","AI search","Ready","AEO is their headline promise; this proves it to clients weekly.","“Same buyer questions, 5 engines, every week — and the ‘why they outrank us’ list becomes tasks.”"],
 ["backlinks","Backlinks & mentions","Ready","Link partners and outreach are in the job post; budget control saves money.","“Free vs paid, score, cost, AI-drafted outreach a person sends, and a budget guard.”"],
 ["roadmap","Roadmap · Schema · Internal links","Ready","Matches their 90-day sprint and the QA they do before go-live.","“Recalibration pack is pre-filled from data; schema breaks get caught overnight.”"],
 ["visitors","Visitors","Ready","Turns AI visibility into revenue — what clients actually pay for.","“This is the ROI slide clients forward to their CEO.”"],
 ["reddit","Reddit authority","Ready","Reddit is one of their three pillars; it has a dedicated specialist.","“AI finds the threads and checks the rules; your specialist writes and posts. Never automated.”"],
 ["drafts","Content studio (Radar · Drafts · Blogs)","Ready","Keeps SEOasis's own marketing moving without extra hires.","“Radar spots topics, drafts move to Buffer only after approval.”"],
 ["queue","Team · Daily queue","Ready","Strategists are also account managers; this is their day, pre-planned.","“Each strategist starts with a ready queue; Asana updates itself. More clients per person.”"],
 ["plan","Pitch: build plan, install, offer","Ready","The close: phases, runs on their machines, retainer.","“Start with a one-client pilot on your own systems; I'm your in-house AI person.”"]];
P.guide={r(){return ph("Demo guide","Show in this order. Every page uses example data; SEOasis method and roles are from their public site.",btn("Start: Strategy Map","goto:map","pri"))+
 kpis([[GUIDE.filter(g=>g[2]==="Ready").length+" / "+GUIDE.length,"Pages ready to show"],["~10 min","Suggested walkthrough"],["Pilot → retainer","The ask"]])+
 card("Demo order","Click a page name to open it.",table(["#","Page","Status","Why it matters for closing","Talk point"],GUIDE.map((g,i)=>[i+1,`<a href="#${g[0]}" data-go="${g[0]}"><b>${g[1]}</b></a>`,pill(g[2],g[2]==="Ready"?"ok":"warn"),`<span class="small">${g[3]}</span>`,`<span class="small">${g[4]}</span>`])))}};
