document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){go(g.dataset.go);window.scrollTo(0,0);return}
 const a=e.target.closest("[data-act]");if(a){const [k,...arg]=a.dataset.act.split(":");if(ACT[k])ACT[k](arg.join(":"),a,e);}});
document.getElementById("burger").onclick=()=>{document.getElementById("side").classList.add("open");document.getElementById("scrim").classList.add("on")};
document.getElementById("scrim").onclick=()=>{document.getElementById("side").classList.remove("open");document.getElementById("scrim").classList.remove("on")};
document.getElementById("mx").onclick=()=>document.getElementById("modal").classList.remove("on");
document.getElementById("modal").onclick=e=>{if(e.target.id==="modal")e.target.classList.remove("on")};
window.addEventListener("hashchange",render);render();
