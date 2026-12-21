"use strict";
const WA="919413300860";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// nav
$("#mb").onclick=e=>{const o=$("#menu").classList.toggle("open");e.target.setAttribute("aria-expanded",o)};
$("#menu").onclick=e=>{if(e.target.tagName=="A")$("#menu").classList.remove("open")};
// founder (content/founder.json)
fetch("content/founder.json").then(r=>r.json()).then(f=>{
 const set=(id,v)=>{const el=document.getElementById(id);if(!el)return;if(v&&v.trim()){el.querySelector(".v").textContent=v;el.hidden=false}else el.hidden=true};
 set("f-name",[f.name,f.designation].filter(Boolean).join(", "));set("f-bg",f.background);set("f-vision",f.vision);set("f-mission",f.mission);set("f-msg",f.message);
 const vm=$("#f-vm");vm.hidden=($("#f-vision").hidden&&$("#f-mission").hidden);
 if(f.name&&f.name.trim())$("#fimg").alt=f.name+", founder of YRAL Trade Pvt Ltd"}).catch(()=>{});
// projects (content/projects.json)
let PJ=[];const PAGE=9;let shown=PAGE;
const fl=$("#fl"),fk=$("#fk"),fc=$("#fc");
fetch("content/projects.json").then(r=>r.json()).then(d=>{PJ=d.projects.filter(p=>!p.hidden);
 const opts=(k,all)=>`<option value="all">${all}</option>`+[...new Set(PJ.map(p=>p[k]).filter(Boolean))].sort().map(v=>`<option>${esc(v)}</option>`).join("");
 fl.innerHTML=opts("location","All locations");fk.innerHTML=opts("category","All project types");render()}).catch(()=>{$("#pg").innerHTML="<p>Projects could not be loaded. Please refresh the page.</p>"});
function list(){return PJ.map((p,i)=>({p,i})).filter(({p})=>(fl.value=="all"||p.location==fl.value)&&(fk.value=="all"||p.category==fk.value)&&(fc.value=="all"||p.capacityKw==null||(fc.value=="s"?p.capacityKw<=500:p.capacityKw>500)))}
function render(){const L=list(),m=$("#more");
 $("#pg").innerHTML=L.slice(0,shown).map(({p,i})=>{const f=(p.media||[])[0];
 const cover=f?`<img src="${esc(f.type=="video"?f.poster:f.src)}" alt="${esc(f.alt)}" width="640" height="400" loading="lazy" decoding="async">`:`<img src="images/yral-trade-logo.webp" alt="" width="160" height="132" loading="lazy">`;
 return`<article class="pj"><button class="im ${f?"":"ph"}" data-i="${i}" ${f?"":"disabled"} aria-label="Open photos and video for ${esc(p.title)}">${cover}${(p.media||[]).length>1?`<span class="cnt">${p.media.length} photos and videos</span>`:""}</button><div class="bd"><h3>${esc(p.title)}</h3><div class="meta"><span class="tag g">${esc(p.capacityLabel)}</span><span class="tag">${esc(p.location)}</span>${p.status?`<span class="tag">${esc(p.status)}</span>`:""}</div><p>${esc(p.description)}</p></div></article>`}).join("")||"<p>No projects match these filters.</p>";
 m.hidden=L.length<=shown}
[fl,fk,fc].forEach(s=>s.onchange=()=>{shown=PAGE;render()});$("#more").onclick=()=>{shown+=PAGE;render()};
$("#pg").onclick=e=>{const b=e.target.closest(".im");if(!b||b.disabled)return;const p=PJ[b.dataset.i];$("#dt").textContent=p.title;
 $("#dgm").innerHTML=p.media.map(m=>m.type=="video"?`<video src="${esc(m.src)}" poster="${esc(m.poster)}" aria-label="${esc(m.alt)}" controls preload="none" playsinline></video>`:`<img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy">`).join("");$("#dlg").showModal()};
$("#dc").onclick=()=>{$("#dlg").close();$("#dgm").innerHTML=""};
// PV module
const cg=$("#cg");let h="";for(let r=0;r<10;r++)for(let c=0;c<6;c++)h+=`<rect x="${52+c*49.5}" y="${52+r*38.5}" width="44" height="33" rx="2" fill="#0d1d3d" stroke="#3b5a98"/><path d="M${52+c*49.5} ${52+r*38.5+11}h44M${52+c*49.5} ${52+r*38.5+22}h44" stroke="#c9b24a" stroke-opacity=".5"/>`;cg.innerHTML=h;
const LY=[["glass","Tempered front glass","Protects the cells from hail, dust and weather while letting sunlight through."],["eva","Encapsulant (EVA / POE)","Bonds and seals the cells, cushioning them against shock and moisture."],["cells","Solar cells","Convert sunlight into direct-current electricity."],["back","Backsheet or rear glass","Insulates and shields the back of the module."],["frame","Aluminium frame","Gives the module strength and a point to mount it."],["jbox","Junction box","Collects the cell output and connects the cables, with bypass diodes."]];
$("#ly").innerHTML=LY.map(l=>`<button aria-pressed="false" data-k="${l[0]}"><b>${l[1]}</b><span>${l[2]}</span></button>`).join("");
$("#ly").onclick=e=>{const b=e.target.closest("button");if(!b)return;const on=b.getAttribute("aria-pressed")!="true";
document.querySelectorAll("#ly button").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed",on);
const s=$("#msvg");s.classList.toggle("dim",on);s.querySelectorAll(".part").forEach(p=>p.classList.toggle("on",on&&p.dataset.k==b.dataset.k))};
// particles
function particles(cv){const ctx=cv.getContext("2d"),host=cv.parentElement,hero=cv.dataset.mode=="hero",N=hero?90:70,P=[];let W,H,m={x:-999,y:-999},vis=true,raf,t=0;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,touch=matchMedia("(pointer:coarse)").matches;
function size(){const d=Math.min(devicePixelRatio||1,2),r=host.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
function mk(){const x=Math.random()*W,y=Math.random()*H;return{x,y,hx:x,hy:y,vx:0,vy:0,r:1.4+Math.random()*2.2,c:Math.random()<.5?"236,201,47":"143,190,60",ph:Math.random()*6.28}}
size();for(let i=0;i<N;i++)P.push(mk());
addEventListener("resize",()=>{size();P.forEach(p=>{p.hx=Math.random()*W;p.hy=Math.random()*H})});
const mv=e=>{const r=host.getBoundingClientRect(),q=e.touches?e.touches[0]:e;m.x=q.clientX-r.left;m.y=q.clientY-r.top};
host.addEventListener("pointermove",mv);host.addEventListener("touchmove",mv,{passive:true});host.addEventListener("pointerleave",()=>{m.x=m.y=-999});host.addEventListener("touchend",()=>{m.x=m.y=-999});
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!raf)loop()}).observe(host);
function loop(){raf=0;if(!vis)return;t+=.016;ctx.clearRect(0,0,W,H);
if(touch&&m.x<0&&!still){m.x=W/2+Math.cos(t*.7)*W*.3;m.y=H/2+Math.sin(t*.9)*H*.3;var auto=1}
for(const p of P){const dx=m.x-p.x,dy=m.y-p.y,d=Math.hypot(dx,dy)||1;
if(d<170){const f=(1-d/170);if(d<60){p.vx-=dx/d*f*2.2;p.vy-=dy/d*f*2.2}else{p.vx+=dx/d*f*.5-dy/d*f*.35;p.vy+=dy/d*f*.5+dx/d*f*.35}}
p.vx+=(p.hx+Math.sin(t+p.ph)*14-p.x)*.004;p.vy+=(p.hy+Math.cos(t*.8+p.ph)*14-p.y)*.004;p.vx*=.93;p.vy*=.93;p.x+=p.vx;p.y+=p.vy;
ctx.beginPath();ctx.fillStyle=`rgba(${p.c},${.55+.35*Math.sin(t*2+p.ph)})`;ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill()}
if(auto)m.x=m.y=-999;
if(!still)raf=requestAnimationFrame(loop)}
loop()}
document.querySelectorAll("canvas.pc").forEach(particles);
document.querySelectorAll("canvas.pc").forEach(particles);
// enquiry: builds a WhatsApp message in the browser. Nothing is stored or sent to a server.
$("#ef").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),g=k=>(f.get(k)||"").toString().trim()||"-";
const t=`Hello YRAL Trade, I would like a solar feasibility assessment.\n\nBusiness: ${g("org")}\nContact person: ${g("cp")}\nMobile: ${g("mob")}\nLocation: ${g("city")}\nConnection type: ${g("ct")}\nInterested in: ${g("sv")}\nMonthly consumption: ${g("cons")} units\nAverage monthly bill: Rs ${g("bill")}\nAdditional requirements: ${g("req")}`;
$("#pv").value=t;$("#out").hidden=false;const upd=()=>$("#wa").href=`https://wa.me/${WA}?text=${encodeURIComponent($("#pv").value)}`;upd();$("#pv").oninput=upd;$("#out").scrollIntoView({behavior:"smooth",block:"nearest"})};
