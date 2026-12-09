'use strict';
const E=LinkzEngine,$=id=>document.getElementById(id);
let id="discovery",cfg=E.config(id),step=0,selected=cfg.origin,zone="A",timer=null,state;
const text=(id,value)=>{$(id).textContent=value};
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n}
function item(root,title,detail,cls=""){const n=el("div",undefined,"item");n.append(el("strong",title,cls),el("p",detail,"muted"));root.append(n);return n}
function replace(id){const n=$(id);n.replaceChildren();return n}
const keys=[["replicated","Simulated replication"],["complete","Lineage complete"],["applicable","Target scope verified"],["review","Independent review"],["approve","External authorization (simulation)"],["retract","Retract source at final phase"]];
Object.entries(E.scenarios).forEach(([k,v])=>{const o=el("option",v.title);o.value=k;$("scenario").append(o)});
function controls(){const r=replace("controls");for(const [k,label] of keys){const l=el("label",undefined,"toggle"),c=el("input");c.type="checkbox";c.checked=cfg[k];c.onchange=()=>{cfg={...cfg,[k]:c.checked};render()};l.append(c,el("span",label));r.append(l)}const l=el("label","Synthetic budget: "+cfg.budget+" units"),b=el("input");b.type="range";b.min=0;b.max=20;b.value=cfg.budget;b.setAttribute("aria-label","Synthetic budget");b.oninput=()=>{cfg={...cfg,budget:Number(b.value)};l.firstChild.nodeValue="Synthetic budget: "+cfg.budget+" units";render()};l.append(b);r.append(l)}
function stop(){if(timer!==null){clearInterval(timer);timer=null}$("play").textContent="Play"}
function load(){stop();id=$("scenario").value;cfg=E.config(id);step=0;selected=cfg.origin;zone=cfg.zone;controls();render()}
$("scenario").onchange=load;$("reset").onclick=load;
$("step").onclick=()=>{stop();step=Math.min(5,step+1);render()};
$("back").onclick=()=>{stop();step=Math.max(0,step-1);render()};
$("play").onclick=()=>{if(timer!==null){stop();return}if(step===5)step=0;render();$("play").textContent="Pause";timer=setInterval(()=>{step=Math.min(5,step+1);render();if(step===5)stop()},850)};
for(const b of document.querySelectorAll("[data-tab]"))b.onclick=()=>{for(const x of document.querySelectorAll("[data-tab]")){x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",x===b?"true":"false")}for(const p of document.querySelectorAll("[data-panel]"))p.hidden=p.dataset.panel!==b.dataset.tab};
$("za").onclick=()=>{zone="A";renderZone()};$("zb").onclick=()=>{zone="B";renderZone()};
function color(status){return status==="stale"?"#ff9b9b":status==="routed"||status==="source"?"#64dabc":status==="candidate"?"#baabff":status==="idle"?"#647d9f":"#f0bb78"}
function svg(tag,attrs={},content){const e=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(content!==undefined)e.textContent=content;return e}
function choose(p){selected=p;renderNetwork();renderInspector()}
function renderNetwork(){
 const g=replace("network"),cx=380,cy=230;
 const defs=svg("defs"),pattern=svg("pattern",{id:"grid",width:20,height:20,patternUnits:"userSpaceOnUse"});pattern.append(svg("circle",{cx:2,cy:2,r:.8,fill:"#2f4055"}));defs.append(pattern);g.append(defs,svg("rect",{width:760,height:490,fill:"url(#grid)"}));
 for(const [p,v] of Object.entries(E.projects)){const a=state.projects[p],c=color(a.status),active=a.status!=="idle";g.append(svg("line",{x1:cx,y1:cy,x2:v.x,y2:v.y,stroke:c,"stroke-width":active?2:1,opacity:active?.9:.35,class:a.status==="routed"?"moving":""}));if(active&&p!==state.origin){const x=cx+(v.x-cx)*.58,y=cy+(v.y-cy)*.58;const tube=svg("g",{transform:"translate("+x+" "+y+") rotate("+Math.atan2(v.y-cy,v.x-cx)*180/Math.PI+")"});tube.append(svg("rect",{x:-15,y:-6,width:30,height:12,rx:4,fill:"#183040",stroke:c}),svg("rect",{x:-12,y:-3,width:19,height:6,rx:2,fill:c,opacity:.75}));g.append(tube)}}
 g.append(svg("path",{d:"M380 176L427 203V257L380 284L333 257V203Z",fill:"#302b50",stroke:"#baabff","stroke-width":2}),svg("text",{x:cx,y:227,fill:"#e8e1ff","text-anchor":"middle","font-size":15,"font-weight":700},"GOVERNOR"),svg("text",{x:cx,y:245,fill:"#b8a8ff","text-anchor":"middle","font-size":10},state.phase));
 for(const [p,v] of Object.entries(E.projects)){const a=state.projects[p],c=color(a.status),n=svg("g",{role:"button",tabindex:0,"aria-label":p+" "+a.status});n.append(svg("rect",{x:v.x-68,y:v.y-24,width:136,height:48,rx:10,fill:selected===p?"#263650":"#18263a",stroke:c,"stroke-width":selected===p?3:1.4}),svg("text",{x:v.x,y:v.y-2,fill:"#eef3ff","text-anchor":"middle","font-size":13,"font-weight":700},p),svg("text",{x:v.x,y:v.y+13,fill:c,"text-anchor":"middle","font-size":10},a.status));n.addEventListener("click",()=>choose(p));n.addEventListener("keydown",ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();choose(p)}});g.append(n)}
 const b=replace("project-buttons");for(const p of Object.keys(E.projects)){const n=el("button",p,p===selected?"active":"");n.onclick=()=>choose(p);b.append(n)}
}
function renderInspector(){const r=replace("inspector"),p=state.projects[selected];item(r,selected,E.projects[selected].role);item(r,p.status,p.reason,"status");item(r,"Source boundary","Synthetic events only; upstream repository state is unchanged.")}
function renderZone(){const r=replace("zone");$("za").classList.toggle("active",zone==="A");$("zb").classList.toggle("active",zone==="B");item(r,"Zone "+zone,zone==="A"?"Baseline local assumptions; only scoped reviewed evidence may enter.":"Alternative assumptions; contradictions are held separately, not merged into the baseline.");item(r,"Scenario zone: "+state.zone,zone===state.zone?"Current simulation uses this zone.":"Inspecting alternative view; no transfer is performed.")}
function render(){
 state=E.simulate(cfg,step);
 text("m-projects",Object.keys(E.projects).length);text("m-routed",state.routes.filter(r=>r.state==="routed").length+" / "+state.routes.filter(r=>r.state==="stale").length);text("m-tube",state.tubeStatus);text("m-pivot",state.pivot);text("m-budget",state.spent+" / "+state.budget);
 $("back").disabled=step===0;$("step").disabled=step===5;
 const ph=replace("phase");E.phases.forEach((v,i)=>{const b=el("button",(i+1)+" · "+v,i===step?"active":i<step?"done":"");b.setAttribute("aria-current",i===step?"step":"false");b.onclick=()=>{stop();step=i;render()};ph.append(b)});
 renderNetwork();renderInspector();renderZone();
 const r=replace("tube");item(r,"T-SYN-0042 · "+state.tubeStatus,state.claim);item(r,"Origin: "+state.origin,state.scope);item(r,"Applicable targets",cfg.targets.join(", ")+" · candidate scope only");
 text("json",JSON.stringify({schema_version:"linkz-tube/1",id:"T-SYN-0042",origin:state.origin,revision:"synthetic-v1",claim:state.claim,status:state.tubeStatus,scope:state.scope,evidence:["fixture-A","fixture-B"],lineage:{known_roots:[...new Set(cfg.roots.flat())],complete:cfg.complete},applicability:cfg.applicable?"Simulated scope match":"Unresolved scope",parents:[]},null,2));
 text("lamb","// Illustrative notation, not executable\nTube<Discovery> t = Research("+state.origin+").Result(\"synthetic\").Package();\nGovernor.Propose(t)\n  .To("+cfg.targets.join(", ")+")\n  .Require(IndependentEvidence, TargetScope);\n"+(cfg.pivot?"Pivot("+cfg.pivot+").Require(IndependentReview, ExternalAuthorization);":"// No pivot candidate."));
 const lr=replace("lineage");item(lr,"Evidence A",cfg.roots[0].join(", ")||"Unknown");item(lr,"Evidence B",cfg.roots[1].join(", ")||"Unknown");item(lr,state.independence,state.shared.length?"Shared roots: "+state.shared.join(", "):"Disjoint recorded roots alone do not prove scientific independence.",state.shared.length?"warn":"");
 const d=replace("decisions");if(!state.decisions.length)d.append(el("p","No decisions yet. Advance to phase 5.","muted"));for(const v of state.decisions)item(d,v.target+" · "+v.outcome,v.action+" — "+v.reason,v.outcome==="stale"?"bad":v.outcome.startsWith("authorized")?"ok":"");
 const checks=replace("checks");for(const [name,val] of [["Source checked",state.tubeStatus==="checked"],["Target applicability",cfg.applicable],["Independent review",cfg.review],["External authorization",cfg.approve],["Not retracted",state.tubeStatus!=="retracted"],["Budget respected",state.spent<=state.budget]])item(checks,name,val?"Satisfied in current simulation":"Not satisfied",val?"ok":"warn");
 $("meter").max=Math.max(1,state.budget);$("meter").value=state.spent;text("cost",state.spent+" of "+state.budget+" units used");
 const events=replace("events");for(const v of [...state.events].reverse())item(events,v.id+" · "+v.kind,v.target+" — "+v.reason);
 text("diff",state.diff.length?state.diff.map(v=>"+ "+v).join("\n"):"No transition yet.");
 const bd=replace("benchdata");item(bd,"Candidate links",String(state.routes.length));item(bd,"Routed / stale",state.routes.filter(r=>r.state==="routed").length+" / "+state.routes.filter(r=>r.state==="stale").length);item(bd,"Budget usage",state.spent+" / "+state.budget+" simulated units");
}
$("export").onclick=()=>{const blob=new Blob([JSON.stringify({kind:"synthetic simulation",config:cfg,state},null,2)],{type:"application/json"}),u=URL.createObjectURL(blob),a=el("a");a.href=u;a.download="linkz-simulation.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
function buildPlan(){const tree=$("tree"),nodes=LinkzPlan.nodes;function walk(id,root){const n=nodes.find(x=>x.id===id),children=nodes.filter(x=>x.parent===id);if(!children.length){root.append(el("div",n.id+" · "+n.title,"leaf"));return}const d=el("details"),s=el("summary",n.id+" · "+n.title);d.open=n.depth<=2;d.append(s);for(const c of children)walk(c.id,d);root.append(d)}walk(LinkzPlan.root,tree);text("plan-count",nodes.length+" nodes · max depth "+Math.max(...nodes.map(n=>n.depth)));for(const g of LinkzPlan.gates)item($("gates"),g.id+" · "+g.title,"Requires: "+(g.requires.join(", ")||"None")+" · Planned");$("expand").onclick=()=>tree.querySelectorAll("details").forEach(d=>d.open=true);$("collapse").onclick=()=>tree.querySelectorAll("details").forEach(d=>d.open=false)}
buildPlan();controls();render();
