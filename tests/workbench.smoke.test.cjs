'use strict';
// Lightweight DOM interaction harness; deliberately not a browser or layout test.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const E=require('../prototype/engine.js'),boot=require('../prototype/app.js');
const plan=JSON.parse(fs.readFileSync(path.join(__dirname,'../research/graph.json'),'utf8'));
const html=fs.readFileSync(path.join(__dirname,'../prototype/index.html'),'utf8');
const smoke=function smoke(E,boot,plan,html,assert){
 class M{
  constructor(tag="div"){this.tagName=tag;this.children=[];this.dataset={};this.attributes={};this.style={};this.value="";this.checked=false;this.hidden=false;this.disabled=false;this.className="";this._text="";this.listeners={};this.classList={toggle:(cl,on)=>{let s=new Set(this.className.split(/\s+/).filter(Boolean));if(on??!s.has(cl))s.add(cl);else s.delete(cl);this.className=[...s].join(" ")}}}
  set textContent(v){this._text=String(v);this.children=[]}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join("")}
  append(...n){for(const c of n)this.children.push(c)}
  replaceChildren(...n){this.children=n;this._text=""}
  setAttribute(k,v){this.attributes[k]=String(v);if(k==="id")this.id=String(v)}
  addEventListener(k,f){this.listeners[k]=f}
  click(){if(this.onclick)this.onclick({preventDefault(){}});else if(this.listeners.click)this.listeners.click({preventDefault(){}})}
  querySelectorAll(tag){let arr=[];for(const c of this.children){if(c.tagName===tag)arr.push(c);arr.push(...c.querySelectorAll(tag))}return arr}
 }
 const staticNodes=new Map();
 for(const m of html.matchAll(/<([a-z][a-z0-9-]*)\b([^>]*\bid="([^"]+)"[^>]*)>/gi)){
  const [,tag,a,id]=m,n=new M(tag);n.id=id;n.value=a.match(/\bvalue="([^"]*)"/)?.[1]||"";n.checked=/\bchecked\b/.test(a);staticNodes.set(id,n);
 }
 for(const m of html.matchAll(/<select id="([^"]+)">([\s\S]*?)<\/select>/g)){const n=staticNodes.get(m[1]);n.value=m[2].match(/<option value="([^"]*)"/)?.[1]||"";}
 const tabs=[...html.matchAll(/<button data-tab="([^"]+)"/g)].map(m=>{const n=new M("button");n.dataset.tab=m[1];return n});
 const panels=[...html.matchAll(/<section class="panel" data-panel="([^"]+)"/g)].map(m=>{const n=new M("section");n.dataset.panel=m[1];return n});
 function find(n,id){if(n.id===id)return n;for(const c of n.children){const f=find(c,id);if(f)return f}return null}
 const doc={getElementById(id){if(staticNodes.has(id))return staticNodes.get(id);for(const n of staticNodes.values()){const f=find(n,id);if(f)return f}return null},createElement:t=>new M(t),createElementNS:(_,t)=>new M(t),querySelectorAll(q){return q==="[data-tab]"?tabs:q==="[data-panel]"?panels:[]}};
 const win={matchMedia:()=>({matches:true}),clearInterval(){},setInterval:()=>1,setTimeout:()=>1,Blob:class{},URL:{createObjectURL:()=>"blob:fixture",revokeObjectURL(){}}};
 const ui=boot(E,plan,doc,win),$=id=>doc.getElementById(id),set=(id,v)=>{$(id).value=v},click=id=>$(id).click(),submit=id=>$(id).onsubmit({preventDefault(){}});
 let count=0;function check(name,fn){assert.ok(fn(),name);count++}
 check("initial completed scenario",()=>ui.getState().step===8&&ui.getState().results.length===3&&$("m-routes").textContent==="3 / 3");
 for(const t of tabs){t.click();check("tab "+t.dataset.tab,()=>panels.filter(p=>!p.hidden).length===1&&panels.find(p=>!p.hidden).dataset.panel===t.dataset.tab)}
 for(const m of ["exchange","portfolio","epistemic","provenance","execution","governance"]){set("graph-mode",m);$("graph-mode").onchange();check("graph "+m,()=>$("network").children.length>2&&$("graph-records").children.length>0)}
 for(const id of Object.keys(E.labels)){set("scenario",id);$("scenario").onchange();check("reset "+id,()=>ui.getState().step===0);click("finish");check("finish "+id,()=>ui.getState().step===8&&ui.getState().origin===E.config(id).tube.origin.cell&&$("events").children.length>0)}
 set("scenario","discovery");$("scenario").onchange();click("finish");set("graph-mode","exchange");$("graph-mode").onchange();
 set("cell-id","ReviewCell");set("cell-name","Review Cell");set("cell-topic","sparse");set("cell-domain","compute");set("cell-zone","A");submit("cell-form");check("create custom Cell",()=>ui.getConfig().cells.some(c=>c.id==="ReviewCell")&&ui.getState().candidates.some(c=>c.target==="ReviewCell"&&!c.link_id));
 set("link-from","NOVA");set("link-to","ReviewCell");set("link-topic","sparse");set("link-state","active");set("link-grant","valid");$("link-explore").checked=true;submit("link-form");check("create Link and route to new Cell",()=>ui.getState().routes.some(r=>r.target==="ReviewCell"&&r.hop===1&&r.status==="received"));
 set("local-cell","ReviewCell");$("local-cell").onchange();set("local-scope","incompatible");submit("local-form");check("per target scope change",()=>ui.getState().routes.some(r=>r.target==="ReviewCell"&&r.hop===1&&r.status==="denied")&&ui.getState().routes.some(r=>r.target==="MATTER"&&r.hop===1&&r.status==="received"));
 set("valve-link","L-NOVA-MATTER");$("valve-link").onchange();set("valve-grant","revoked");submit("valve-form");check("revoke grant via UI",()=>ui.getState().routes.some(r=>r.target==="MATTER"&&r.hop===1&&r.status==="denied"&&r.reason.includes("revoked")));
 set("tube-source","NOVA");set("tube-kind","hypothesis");set("tube-epistemic","hypothesis");set("tube-domain","compute");set("tube-topic","sparse");set("tube-lineage","missing");set("tube-statement","User-created synthetic hypothesis");submit("tube-form");check("publish custom Tube",()=>ui.getState().step===0&&ui.getConfig().tube.payload.statement==="User-created synthetic hypothesis");
 click("step");check("step forward",()=>ui.getState().step===1);click("back");check("step backward",()=>ui.getState().step===0);
 set("scenario","retraction");$("scenario").onchange();click("finish");check("selective revision UI",()=>ui.getState().stale.includes("C-MATTER")&&ui.getState().retained.includes("C-LAMB")&&$("support-summary").textContent.includes("C-LAMB"));
 $("ctl-backup").checked=false;$("ctl-backup").onchange();check("alternative support toggle",()=>ui.getState().stale.includes("C-LAMB"));
 set("task-select","T21");$("task-select").onchange();check("task detail",()=>$("task-detail").textContent.includes("T21")&&$("task-detail").textContent.includes("Falsifier"));
 set("plan-search","selective support");$("plan-search").oninput();check("plan filter",()=>$("tree").textContent.toLowerCase().includes("selective support"));
 check("visual atlas entries",()=>$("atlas").children.length===18);click("export");check("export handler",()=>$("message").textContent.includes("Exported"));
 return count;
};
test('45 deterministic DOM-stub interaction assertions',()=>assert.equal(smoke(E,boot,plan,html,assert),45));
