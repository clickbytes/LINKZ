'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),E=require('../prototype/engine.js');
const checks=function checks(E){
 const run=(id,o={},step=8)=>E.simulate(E.config(id,o),step),routed=s=>s.routes.filter(r=>r.hop===1&&r.status==="received"),ass=(s,t)=>s.assessments.find(a=>a.tube_id===s.tube.id&&a.target===t),has=(s,k)=>s.events.some(e=>e.kind===k);
 const tests=[
 ["three first-wave routes",()=>routed(run("discovery")).length===3],
 ["second-wave derived knowledge",()=>run("discovery").routes.some(r=>r.hop===2&&r.status==="received")],
 ["unrelated BABE untouched",()=>run("discovery").projectStates.BABE.status==="idle"],
 ["conditional pivot proposed without review",()=>run("discovery").pivot==="proposed"],
 ["pivot approved only after review",()=>run("discovery",{review:true,approve:true}).pivot==="authorized"&&run("discovery",{review:false,approve:true}).pivot==="proposed"],
 ["approval alone cannot bypass evidence",()=>run("unverified",{review:true,approve:true}).pivot==="denied"],
 ["unverified exploration possible",()=>run("unverified").reactions.some(r=>r.target==="MATTER"&&r.action==="explore")],
 ["unverified adoption blocked",()=>run("unverified").reactions.some(r=>r.target==="LAMB"&&r.action==="ask")&&ass(run("unverified"),"LAMB").adoption!=="accepted"],
 ["valve can quarantine unverified evidence",()=>ass(run("unverified"),"OmniThreads").delivery==="quarantined"],
 ["shared roots do not invalidate checked status",()=>run("lineage").lineage.independence==="shared"&&run("lineage").epistemic==="checked"&&routed(run("lineage")).length>=2],
 ["unknown lineage remains unknown",()=>run("unverified").lineage.independence==="unknown"],
 ["scope is target-specific",()=>ass(run("mismatch"),"BABE").applicability==="incompatible"&&ass(run("mismatch"),"MATTER").delivery==="received"],
 ["cross-zone quarantine",()=>ass(run("contradiction"),"NICEIL").delivery==="quarantined"],
 ["revoked grant blocked independently",()=>ass(run("revoked"),"MATTER").delivery==="denied"&&ass(run("revoked"),"LAMB").delivery==="received"],
 ["budget and fanout respected",()=>{const s=run("budget");return s.spent<=s.budget&&routed(s).length<=s.fanout}],
 ["fanout not hard-coded to three",()=>{let c=E.config();c=E.addCell(c,{id:"NewCell",name:"New Cell",topic:"sparse",domain:"compute"});c=E.addLink(c,{from:"NOVA",to:"NewCell",topic:"sparse"});return routed(E.simulate(c)).length===4}],
 ["dynamic suggested link without grant not routed",()=>{let c=E.addCell(E.config(),{id:"NewCell",name:"New Cell",topic:"sparse",domain:"compute"});const s=E.simulate(c);return s.candidates.some(x=>x.target==="NewCell"&&!x.link_id)&&!routed(s).some(x=>x.target==="NewCell")}],
 ["suspending link prevents delivery",()=>ass(E.simulate(E.updateLink(E.config(),"L-NOVA-MATTER",{state:"suspended"})),"MATTER").delivery==="denied"],
 ["custom Tube matching",()=>{let c=E.config();c=E.addCell(c,{id:"Fresh",name:"Fresh",topic:"fresh",domain:"custom"});c=E.addCell(c,{id:"Other",name:"Other",topic:"fresh",domain:"custom"});c=E.addLink(c,{from:"Fresh",to:"Other",topic:"fresh"});c=E.publish(c,{source:"Fresh",kind:"result",statement:"Synthetic custom result",domain:"custom",topic:"fresh",lineageMode:"disjoint",epistemic:"checked"});return routed(E.simulate(c)).some(x=>x.target==="Other")}],
 ["selective retraction preserves alternative support",()=>{const s=run("retraction");return s.stale.includes("C-MATTER")&&s.retained.includes("C-LAMB")&&!s.stale.includes("C-LAMB")&&s.stale.includes("WORK-SYNTHESIS")&&s.pivot==="suspended"}],
 ["without backup LAMB needs review",()=>run("retraction",{backup:false}).stale.includes("C-LAMB")],
 ["unrelated support preserved",()=>run("retraction").retained.includes("C-UNRELATED")],
 ["ungrounded cycle cannot self-support",()=>E.supportClosure([{id:"A",kind:"claim",support_sets:[["B"]]},{id:"B",kind:"claim",support_sets:[["A"]]}]).review.length===2],
 ["AND and OR support",()=>{const n=[{id:"E",kind:"evidence",available:true},{id:"F",kind:"evidence",available:false},{id:"A",kind:"claim",support_sets:[["E","F"]]},{id:"B",kind:"claim",support_sets:[["A"],["E"]]}];const x=E.supportClosure(n);return x.review.includes("A")&&x.supported.includes("B")}],
 ["missing and cyclic provenance unknown",()=>{const a=E.traceRoots([{id:"X",parents:["Y"]},{id:"Y",parents:["X"]}],["X"]);return !a.complete&&a.cycle.length>0&&!E.traceRoots([],["Z"]).complete}],
 ["causal parents precede events",()=>{const s=run("discovery"),seen=new Set();for(const e of s.events){if(e.causal_parents.some(x=>!seen.has(x)))return false;seen.add(e.id)}return true}],
 ["synthesis has multiple actual parents",()=>run("discovery").events.some(e=>e.kind==="synthesize"&&e.causal_parents.length===3)],
 ["event and receipt deduplication",()=>{const s=run("discovery");const r=s.routes.filter(x=>x.status==="received").map(x=>x.tube_id+"|"+x.target);return new Set(r).size===r.length&&new Set(s.events.map(x=>x.idempotency_key)).size===s.events.length}],
 ["deterministic replay",()=>JSON.stringify(run("retraction"))===JSON.stringify(run("retraction"))],
 ["phase bounded",()=>run("discovery",{},1).routes.length===0&&run("discovery",{},4).results.length===0&&run("discovery",{},6).decisions.length===0],
 ["no action on zero budget",()=>{const s=run("discovery",{budget:0,review:true,approve:true});return s.spent===0&&routed(s).length===0&&s.pivot==="denied"}],
 ["reserved and ambiguous Cell identifiers are rejected",()=>["SOURCE","ALTERNATIVE","UNRELATED","SYNTHESIS","constructor","A-B"].every(id=>{try{E.addCell(E.config(),{id,name:id,topic:"sparse",domain:"compute"});return false}catch{return true}})],
 ["input state remains immutable",()=>{const c=E.config(),before=JSON.stringify(c);E.simulate(c);return JSON.stringify(c)===before}]
 ];
 return tests;
};
for(const [name,fn] of checks(E))test(name,()=>assert.ok(fn()));
const structuralErrors=function structuralErrors(schema,data,path="$"){
 const errors=[];
 function check(s,v,p){
   if(Object.hasOwn(s,"const")&&s.const!==v)errors.push(p+" const");
   if(s.enum&&!s.enum.includes(v))errors.push(p+" enum");
   let good=true;
   if(s.type==="object")good=v!==null&&typeof v==="object"&&!Array.isArray(v);
   else if(s.type==="array")good=Array.isArray(v);
   else if(s.type==="integer")good=Number.isInteger(v);
   else if(s.type==="number")good=typeof v==="number"&&Number.isFinite(v);
   else if(s.type)good=typeof v===s.type;
   if(!good){errors.push(p+" type "+s.type);return}
   if(s.minLength!==undefined&&v.length<s.minLength)errors.push(p+" minLength");
   if(s.minimum!==undefined&&v<s.minimum)errors.push(p+" minimum");
   if(s.type==="object"){for(const k of s.required||[])if(!Object.hasOwn(v,k))errors.push(p+" missing "+k);for(const [k,val] of Object.entries(v)){if(s.properties?.[k])check(s.properties[k],val,p+"."+k);else if(s.additionalProperties===false)errors.push(p+" extra "+k)}}
   if(s.type==="array"){if(s.uniqueItems&&new Set(v.map(x=>JSON.stringify(x))).size!==v.length)errors.push(p+" unique");if(s.items)v.forEach((x,i)=>check(s.items,x,p+"["+i+"]"))}
 }
 check(schema,data,path);return errors;
};
const contractChecks=function contractChecks(E,schemas,structuralErrors){
 let count=0,errors=[];
 function check(kind,data){count++;for(const x of structuralErrors(schemas[kind],data))errors.push(kind+": "+x);}
 for(const id of Object.keys(E.labels)){
  const c=E.config(id),s=E.simulate(c);
  for(const v of c.cells){check("cell",v);for(const p of v.ports)check("port",p);}
  for(const v of c.links)check("link",v);for(const v of c.valves)check("valve",v);for(const v of c.zones)check("zone",v);
  check("tube",s.tube);for(const v of s.results)check("tube",v.tube);
  for(const v of s.events)check("event",v);for(const v of s.assessments)check("assessment",v);
  for(const v of s.reactions){const {event,...r}=v;check("reaction",r)}
  for(const v of s.impacts)check("impact",v);for(const v of s.decisions)check("decision",v);
  check("knowledge-graph",E.graphProjection(s));
 }
 return {count,errors};
};
const fs=require('node:fs'),path=require('node:path');
const names=["cell","port","link","valve","tube","assessment","event","reaction","impact","decision","zone","knowledge-graph"];
const schemas=Object.fromEntries(names.map(n=>[n,JSON.parse(fs.readFileSync(path.join(__dirname,'../spec/v2',n+'.schema.json'),'utf8'))]));
test('scenario wire objects match supported draft schema keywords',()=>{const r=contractChecks(E,schemas,structuralErrors);assert.deepEqual(r.errors,[]);assert.ok(r.count>0)});
