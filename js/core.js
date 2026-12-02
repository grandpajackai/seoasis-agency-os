window.P={};const S={};
const NAV=[
 ["",[["guide","Demo guide","▶"],["home","Command center","◎"]]],
 ["PIPELINE",[["opps","Opportunities","◆",7],["leads","Leads","●",24],["audits","Audits","✓",5],["proposals","Proposals","▤",4],["calendar","Calendar","▦"],["revenue","Revenue","$"]]],
 ["OUTREACH",[["prospects","Prospects","⌖",40],["linkedin","LinkedIn","in"],["emails","Emails","✉"],["meta","Meta ads","◐"]]],
 ["CLIENT DELIVERY",[["clients","Clients","◼",6],["portal","Client portal","◧"],["map","Collection Strategy Map","✳"],["clusters","Keyword clusters","≣"],["builder","Page builder","▣",5],["schema","Schema","{}"],["links","Internal links","⇄"],["roadmap","Roadmap","→"]]],
 ["AI VISIBILITY",[["ai","AI search","✦"],["backlinks","Backlinks & mentions","⛓"],["visitors","Visitors","↗"]]],
 ["REDDIT AUTHORITY",[["reddit","Reddit authority","r/"]]],
 ["CONTENT STUDIO",[["radar","Radar","◉"],["drafts","Drafts kanban","▥"],["blogs","Blogs","✎"]]],
 ["TEAM",[["strategists","Strategists","☺"],["queue","Daily queue","☰",7],["careers","Careers","+"]]],
 ["SYSTEM",[["lanes","AI vs Human","⚖"],["plan","Build plan / Pitch","★"]]]];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pill=(t,c="neu")=>`<span class="pill ${c}">${t}</span>`;
const card=(t,sub,body,act="")=>`<div class="card">${t?`<div class="ch"><div><h3>${t}</h3>${sub?`<p class="sub">${sub}</p>`:""}</div>${act}</div>`:""}${body}</div>`;
const kpis=a=>`<div class="kpis">${a.map(([v,l,d,c])=>`<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div>${d?`<div class="d ${c||""}">${d}</div>`:""}</div>`).join("")}</div>`;
const table=(cols,rows)=>`<div class="tw"><table><thead><tr>${cols.map(c=>{const n=c.startsWith("#");return `<th class="${n?"n":""}">${n?c.slice(1):c}</th>`}).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${cols[i]&&cols[i].startsWith("#")?"n":""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const bars=(arr,max,col)=>arr.map(([l,v,d])=>`<div class="bar2"><span class="l" title="${esc(l)}">${l}</span><span class="tr"><span class="f" style="display:block;width:${Math.max(2,Math.round(v/max*100))}%;${col?`background:${col}`:""}"></span></span><span class="v">${d??v}</span></div>`).join("");
const rows=a=>a.map(([lead,t,d,p,c])=>`<div class="row">${lead!=null?`<span class="lead">${lead}</span>`:""}<div class="t"><b>${t}</b>${d?`<small>${d}</small>`:""}</div>${p?pill(p,c):""}</div>`).join("");
const steps=a=>`<ol class="steps">${a.map(([t,d])=>`<li><b>${t}</b><small>${d}</small></li>`).join("")}</ol>`;
const ul=a=>`<ul class="c">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const ph=(h,p,acts="")=>`<div class="ph"><div><h1>${h}</h1>${p?`<p>${p}</p>`:""}</div>${acts?`<div class="acts">${acts}</div>`:""}</div>`;
const btn=(t,act,cls="")=>`<button class="btn ${cls}" data-act="${act}">${t}</button>`;
function line(series,opt={}){const W=opt.w||640,H=opt.h||220,p=34,max=opt.max||Math.max(...series.flatMap(s=>s.v))*1.15,n=series[0].v.length;const x=i=>p+i*(W-p-12)/(n-1),y=v=>H-24-v/max*(H-24-14);
 let g="";for(let k=0;k<=3;k++){const v=max*k/3;g+=`<line x1="${p}" x2="${W-12}" y1="${y(v)}" y2="${y(v)}" stroke="#efe7dc"/><text x="${p-6}" y="${y(v)+4}" font-size="10.5" fill="#8b7d6f" text-anchor="end">${opt.fmt?opt.fmt(v):Math.round(v)}</text>`}
 const labs=opt.labels||[];labs.forEach((l,i)=>{if(l)g+=`<text x="${x(i)}" y="${H-6}" font-size="10.5" fill="#8b7d6f" text-anchor="${i===0?"start":i===n-1?"end":"middle"}">${l}</text>`});
 const cols=["#4a7c5f","#3B8585","#F0734F","#8b7d6f"];
 const sv=series.map((s,j)=>{const pts=s.v.map((v,i)=>`${x(i)},${y(v)}`).join(" ");return (j===0?`<polygon points="${x(0)},${y(0)} ${pts} ${x(n-1)},${y(0)}" fill="${cols[0]}1f"/>`:"")+`<polyline points="${pts}" fill="none" stroke="${cols[j]}" stroke-width="${j?2:2.6}" ${s.dash?'stroke-dasharray="5 4"':""}/>`}).join("");
 const leg=series.length>1?`<div class="leg" style="margin-bottom:6px">${series.map((s,j)=>`<span style="--c:${cols[j]}">${s.n}</span>`).join("")}</div>`:"";
 return leg+`<svg viewBox="0 0 ${W} ${H}" width="100%">${g}${sv}</svg>`;}
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2200)}
function modal(h){document.getElementById("mbody").innerHTML=h;document.getElementById("modal").classList.add("on")}
const ACT={};
function go(id){location.hash=id}
function render(){const id=(location.hash||"#guide").slice(1);const pg=P[id]||P.guide;
 document.getElementById("nav").innerHTML=NAV.map(([g,items])=>(g?`<div class="grp">${g}</div>`:"")+items.map(([k,l,i,c])=>`<button class="ni ${k===id?"on":""}" data-go="${k}"><i>${i}</i>${l}${c?`<span class="ct">${c}</span>`:""}</button>`).join("")).join("");
 const grp=NAV.find(([g,it])=>it.some(x=>x[0]===id));document.getElementById("crumbs").innerHTML=`${grp&&grp[0]?grp[0].charAt(0)+grp[0].slice(1).toLowerCase()+" / ":""}<b>${(grp?grp[1].find(x=>x[0]===id)[1]:"Command center")}</b>`;
 document.getElementById("view").innerHTML=pg.r();if(pg.m)pg.m();document.getElementById("side").classList.remove("open");document.getElementById("scrim").classList.remove("on");}
function rerender(){const y=window.scrollY;render();window.scrollTo(0,y)}
