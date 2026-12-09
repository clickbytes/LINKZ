'use strict';
// Bounded deterministic synthetic reference model, not a scientific inference engine.
const LinkzEngine = (function createEngine(){
  "use strict";
  const kinds=["observation","hypothesis","evidence","result","algorithm","constraint","question","challenge","retraction","synthesis","decision","capability"];
  const phases=["Publish","Qualify","Discover links","Deliver","Local reactions","New results","Second wave","Decide","Revise / settle"];
  const topics=["sparse","provenance","physics","semantics","work"];
  const roles={NOVA:"Relational computation",MATTER:"Contextual relations",LAMB:"Semantic language",OmniThreads:"Work and review",MOSAIC:"Graph methodology",BABE:"Physics research",NICEIL:"Nuclear research"};
  const clone=x=>JSON.parse(JSON.stringify(x));
  const uniq=a=>[...new Set(a)];
  const intersects=(a,b)=>a.some(x=>b.includes(x)||b.includes("*"))||a.includes("*");
  const bounded=(n,max)=>Math.max(0,Math.min(max,Number.isFinite(Number(n))?Math.floor(Number(n)):0));
  const idOk=x=>typeof x==="string"&&/^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(x)&&!["SOURCE","ALTERNATIVE","UNRELATED","SYNTHESIS","GOV","ARB","CONSTRUCTOR","PROTOTYPE"].includes(x.toUpperCase())&&!Object.hasOwn(Object.prototype,x);
  const scope=(domain,topic,restrictions=[])=>({domain,topics:[topic],assumptions:["synthetic"],restrictions});
  const evidenceGraph=mode=>{
    if(mode==="shared")return [{id:"root-shared",parents:[],available:true},{id:"root-fit-A",parents:[],available:true},{id:"root-fit-B",parents:[],available:true},{id:"fixture-A",parents:["root-shared","root-fit-A"],available:true},{id:"fixture-B",parents:["root-shared","root-fit-B"],available:true}];
    if(mode==="missing")return [{id:"root-A",parents:[],available:true},{id:"fixture-A",parents:["root-A"],available:true},{id:"fixture-B",parents:["missing-root"],available:true}];
    return [{id:"root-A",parents:[],available:true},{id:"root-B",parents:[],available:true},{id:"fixture-A",parents:["root-A"],available:true},{id:"fixture-B",parents:["root-B"],available:true}];
  };
  function traceRoots(graph,ids){
    const map=new Map(graph.map(x=>[x.id,x])),roots=new Set(),missing=new Set(),cycle=new Set();
    function visit(id,path){const n=map.get(id);if(!n){missing.add(id);return}if(path.has(id)){cycle.add(id);return}if(!n.parents.length){roots.add(id);return}const next=new Set([...path,id]);for(const p of n.parents)visit(p,next)}
    for(const id of ids)visit(id,new Set());
    return {roots:[...roots].sort(),missing:[...missing].sort(),cycle:[...cycle].sort(),complete:!missing.size&&!cycle.size&&ids.length>0&&roots.size>0};
  }
  function assessLineage(graph,ids){
    const traces=ids.map(id=>({id,...traceRoots(graph,[id])})),counts={};
    for(const t of traces)for(const r of t.roots)counts[r]=(counts[r]||0)+1;
    const shared=Object.keys(counts).filter(r=>counts[r]>1).sort();
    const complete=traces.length>0&&traces.every(t=>t.complete);
    return {traces,roots:Object.keys(counts).sort(),shared,complete,independence:!complete||traces.length<2?"unknown":shared.length?"shared":"disjoint_recorded"};
  }
  function makeCell(id,name,needs,offers,zone="A",budget=16){
    return {id,name,revision:"fixture-2",owner:"simulated owner",objectives:[roles[id]||"User-defined synthetic research"],needs:uniq(needs),offers:uniq(offers),ports:[
      {id:id+"-in",cell:id,direction:"input",kinds:[...kinds],topics:uniq(needs),schema_version:"linkz-tube/2",zone},
      {id:id+"-out",cell:id,direction:"output",kinds:[...kinds],topics:uniq(offers),schema_version:"linkz-tube/2",zone}
    ],zones:[zone],budget};
  }
  function makeLocal(domains,opts={}){
    return {domains,scopeReview:"applicable",reaction:"explore",outcome:"Local synthetic comparison completed",resultKind:"result",priority:1,crossZone:false,allowAdopt:true,...opts};
  }
  function makeLink(from,to,options={}){
    const id=options.id||"L-"+from+"-"+to;
    return {link:{id,revision:"r1",from_port:from+"-out",to_port:to+"-in",valve_id:"V-"+id,state:options.state||"active",topics:options.topics||["*"]},
      valve:{id:"V-"+id,revision:"r1",allowed_kinds:options.kinds||[...kinds],allowed_zones:options.zones||["A","B"],allow_exploration:options.explore!==false,grant_state:options.grant||"valid",fanout:bounded(options.fanout??12,30),budget:bounded(options.budget??30,100)}};
  }
  function makeTube({source="NOVA",kind="result",statement="A sparse execution model improves a synthetic workload.",domain="compute",topic="sparse",lineageMode="disjoint"}={}){
    const graph=evidenceGraph(lineageMode),lineage=assessLineage(graph,["fixture-A","fixture-B"]);
    return {tube:{schema_version:"linkz-tube/2",id:"T-SYN-01",revision:"r1",origin:{cell:source,record:"synthetic-result",revision:"fixture-2"},kind,payload:{statement,artifact_refs:["fixture-A","fixture-B"]},scope:scope(domain,topic,["Synthetic scenario only"]),evidence:["fixture-A","fixture-B"],lineage:{parents:[],known_roots:lineage.roots,complete:lineage.complete},uncertainty:{limitations:["No real research result or measured speedup"],unknowns:["Cross-project applicability"]},intent:kind==="challenge"?"challenge":"explore"},graph};
  }
  const descriptions={
    discovery:"A scoped result triggers three local reactions; further results may justify a reviewed LAMB fork.",
    unverified:"A hypothesis may reach a recipient for exploration but cannot be adopted as checked knowledge.",
    lineage:"Shared evidence roots are disclosed without declaring otherwise checked evidence invalid.",
    contradiction:"Alternative assumptions remain isolated unless cross-zone review is explicitly enabled.",
    mismatch:"A similar topic does not establish applicability across different domains.",
    retraction:"Withdraw source support; preserve a claim with an independent alternative and mark dependent work stale.",
    budget:"Route and work costs compete for a deliberately small synthetic budget.",
    revoked:"A revoked grant prevents delivery even when topic and type match."
  };
  const labels={discovery:"Discovery cascade",unverified:"Unverified hypothesis",lineage:"Shared evidence roots",contradiction:"Competing zones",mismatch:"False correlation",retraction:"Selective retraction",budget:"Resource-limited network",revoked:"Revoked link grant"};
  function config(id="discovery",overrides={}){
    if(!Object.hasOwn(labels,id))throw Error("Unknown scenario");
    const cells=[
      makeCell("NOVA","NOVA",["sparse"],["sparse"],"A"),
      makeCell("MATTER","MATTER",["sparse","provenance"],["sparse","provenance"],"A"),
      makeCell("LAMB","LAMB",["sparse","provenance","semantics"],["semantics","sparse","provenance"],"A"),
      makeCell("OmniThreads","OmniThreads",["sparse","work"],["sparse","work"],"A"),
      makeCell("MOSAIC","MOSAIC",["provenance","work"],["provenance"],"A"),
      makeCell("BABE","BABE",["physics"],["physics"],"B"),
      makeCell("NICEIL","NICEIL",["provenance","physics"],["provenance"],"A")
    ];
    const local={
      NOVA:makeLocal(["compute"],{reaction:"inform",outcome:"Original scope restriction"}),
      MATTER:makeLocal(["compute","knowledge"],{outcome:"Partial benefit within a restricted workload",priority:3}),
      OmniThreads:makeLocal(["compute"],{outcome:"Execution overhead found",resultKind:"constraint",priority:2}),
      LAMB:makeLocal(["compute","knowledge"],{outcome:"Alternative typed representation merits comparison",priority:1}),
      MOSAIC:makeLocal(["knowledge"],{outcome:"Graph representation comparison",priority:1}),
      BABE:makeLocal(["physics"],{outcome:"Alternative local assumption",crossZone:false}),
      NICEIL:makeLocal(["knowledge","physics"],{outcome:"Shared-root review requested",reaction:"challenge"})
    };
    const zones=[{id:"A",revision:"r1",assumptions:["A: shared baseline assumptions"],allowed_cells:cells.filter(x=>x.zones[0]==="A").map(x=>x.id),allowed_evidence:["synthetic"]},{id:"B",revision:"r1",assumptions:["B: competing local assumptions"],allowed_cells:["BABE"],allowed_evidence:["synthetic"]}];
    const c={id,title:labels[id],description:descriptions[id],cells,local,zones,links:[],valves:[],budget:30,fanout:6,maxHops:2,review:false,approve:false,retract:false,backup:true,pivot:"LAMB",epistemic:"checked",lineageMode:"disjoint",...makeTube()};
    function connect(a,b,o){const m=makeLink(a,b,o);c.links.push(m.link);c.valves.push(m.valve)}
    connect("NOVA","MATTER");connect("NOVA","OmniThreads");connect("NOVA","LAMB");connect("MATTER","LAMB");connect("OmniThreads","NOVA");connect("LAMB","NOVA");connect("MATTER","NICEIL");connect("MATTER","MOSAIC");
    if(id==="unverified"){Object.assign(c,makeTube({kind:"hypothesis",statement:"An untested sparse execution hypothesis.",lineageMode:"missing"}));c.epistemic="hypothesis";c.lineageMode="missing";c.local.LAMB.reaction="adopt";c.valves.find(v=>v.id==="V-L-NOVA-OmniThreads").allow_exploration=false;}
    if(id==="lineage"){Object.assign(c,makeTube({source:"MATTER",topic:"provenance",domain:"knowledge",statement:"Two agreements share a recorded measurement root (synthetic analogue).",lineageMode:"shared"}));c.epistemic="checked";c.lineageMode="shared";c.pivot=null;}
    if(id==="contradiction"){Object.assign(c,makeTube({source:"BABE",topic:"physics",domain:"physics",kind:"hypothesis",statement:"A competing local assumption suggests a different prediction."}));c.epistemic="hypothesis";c.pivot=null;connect("BABE","NICEIL");c.local.NICEIL.crossZone=false;}
    if(id==="mismatch"){Object.assign(c,makeTube({statement:"A sparse computational property resembles a physical law."}));c.cells.find(x=>x.id==="BABE").ports[0].topics.push("sparse");c.cells.find(x=>x.id==="BABE").needs.push("sparse");connect("NOVA","BABE");c.local.BABE.scopeReview="incompatible";c.local.BABE.crossZone=true;}
    if(id==="retraction"){c.retract=true;c.review=true;c.approve=true;}
    if(id==="budget"){c.budget=3;c.fanout=2;c.review=true;c.approve=true;}
    if(id==="revoked"){c.valves.find(v=>v.id==="V-L-NOVA-MATTER").grant_state="revoked";}
    return {...c,...clone(overrides)};
  }
  function addCell(c,{id,name,topic,domain,zone="A"}){
    id=String(id).trim();name=String(name).trim();topic=String(topic).trim().toLowerCase();domain=String(domain).trim().toLowerCase();
    if(!idOk(id)||!name||name.length>60||!topic||topic.length>45||!domain||domain.length>45||c.cells.some(x=>x.id.toLowerCase()===id.toLowerCase())||c.cells.length>=24||!c.zones.some(x=>x.id===zone))throw Error("Use a unique identifier (letters, digits or _; starts with a letter; reserved fixture names excluded), name, topic, domain and existing zone. Maximum 24 cells.");
    const n=clone(c);n.cells.push(makeCell(id,name,[topic],[topic],zone));n.local[id]=makeLocal([domain]);n.zones.find(z=>z.id===zone).allowed_cells.push(id);return n;
  }
  function addLink(c,{from,to,topic="*",state="active",grant="valid",explore=true}){
    if(from===to||!c.cells.some(x=>x.id===from)||!c.cells.some(x=>x.id===to)||!["active","candidate","suspended","revoked"].includes(state)||!["valid","missing","revoked","expired"].includes(grant)||c.links.length>=100)throw Error("Choose distinct existing Cells and a valid state; maximum 100 Links.");
    topic=String(topic).trim().toLowerCase()||"*";
    if(c.links.some(l=>l.from_port===from+"-out"&&l.to_port===to+"-in"))throw Error("This directed Link already exists; edit its valve or state.");
    const n=clone(c),m=makeLink(from,to,{topics:[topic],state,grant,explore});n.links.push(m.link);n.valves.push(m.valve);return n;
  }
  function updateLink(c,id,patch){
    const n=clone(c),l=n.links.find(x=>x.id===id);if(!l)throw Error("Unknown link");
    const v=n.valves.find(x=>x.id===l.valve_id);if(!v)throw Error("Unknown valve");
    if(patch.state!==undefined){if(!["active","candidate","suspended","revoked"].includes(patch.state))throw Error("Invalid link state");l.state=patch.state;}
    if(patch.grant!==undefined){if(!["valid","missing","revoked","expired"].includes(patch.grant))throw Error("Invalid grant");v.grant_state=patch.grant;}
    if(patch.explore!==undefined)v.allow_exploration=!!patch.explore;
    if(patch.budget!==undefined)v.budget=bounded(patch.budget,100);
    if(patch.fanout!==undefined)v.fanout=bounded(patch.fanout,30);
    l.revision="edited";v.revision="edited";return n;
  }
  function updateLocal(c,id,patch){
    if(!c.local[id])throw Error("Unknown Cell");
    const n=clone(c),v=n.local[id];
    if(patch.domain!==undefined){const d=String(patch.domain).trim().toLowerCase();if(!d||d.length>45)throw Error("Enter a domain");v.domains=[d];}
    if(patch.scopeReview!==undefined){if(!["applicable","unknown","restricted","incompatible"].includes(patch.scopeReview))throw Error("Invalid scope review");v.scopeReview=patch.scopeReview;}
    if(patch.reaction!==undefined){if(!["inform","ask","explore","challenge","adopt","reject"].includes(patch.reaction))throw Error("Invalid reaction");v.reaction=patch.reaction;}
    if(patch.outcome!==undefined){const s=String(patch.outcome).trim();if(!s||s.length>240)throw Error("Enter a short synthetic outcome");v.outcome=s;}
    if(patch.crossZone!==undefined)v.crossZone=!!patch.crossZone;
    if(patch.priority!==undefined)v.priority=bounded(patch.priority,9);
    return n;
  }
  function publish(c,input){
    const source=String(input.source),kind=String(input.kind),statement=String(input.statement).trim(),domain=String(input.domain).trim().toLowerCase(),topic=String(input.topic).trim().toLowerCase(),lineageMode=input.lineageMode,epistemic=input.epistemic;
    if(!c.cells.some(x=>x.id===source)||!kinds.includes(kind)||!statement||statement.length>500||!domain||domain.length>45||!topic||topic.length>45||!["disjoint","shared","missing"].includes(lineageMode)||!["hypothesis","reported","checked","refuted"].includes(epistemic))throw Error("Provide a valid source, kind, short statement, domain, topic and evidence assessment.");
    const n=clone(c);Object.assign(n,makeTube({source,kind,statement,domain,topic,lineageMode}),{epistemic,lineageMode,title:"Custom synthetic Tube",description:"User-configured fixture; not a scientific result."});return n;
  }
  function supportClosure(nodes,withdrawn=[]){
    const withdrawnSet=new Set(withdrawn),supported=new Set(nodes.filter(n=>n.kind==="evidence"&&n.available!==false&&!withdrawnSet.has(n.id)).map(n=>n.id));
    let changed=true;
    while(changed){changed=false;for(const n of nodes){if(n.kind==="evidence"||withdrawnSet.has(n.id)||supported.has(n.id))continue;
      if((n.support_sets||[]).some(set=>set.length>0&&set.every(x=>supported.has(x)))){supported.add(n.id);changed=true}
    }}
    return {supported:[...supported].sort(),review:nodes.filter(n=>n.kind!=="evidence"&&!supported.has(n.id)).map(n=>n.id).sort(),unavailable:nodes.filter(n=>n.kind==="evidence"&&!supported.has(n.id)).map(n=>n.id).sort()};
  }
  function simulate(c,step=8){
    step=bounded(step,8);
    const budget=bounded(c.budget,1000),fanout=bounded(c.fanout,24),maxHops=bounded(c.maxHops,2);
    const cells=new Map(c.cells.map(x=>[x.id,x])),ports=new Map(c.cells.flatMap(x=>x.ports).map(x=>[x.id,x])),valves=new Map(c.valves.map(x=>[x.id,x]));
    if(!cells.has(c.tube.origin.cell))throw Error("Unknown source");
    const tube=clone(c.tube),lineage=assessLineage(c.graph,tube.evidence),epistemic=c.epistemic,origin=tube.origin.cell;
    tube.lineage.known_roots=lineage.roots;tube.lineage.complete=lineage.complete;
    const s={step,phase:phases[step],origin,tube,lineage,epistemic,budget,spent:0,fanout,maxHops,events:[],candidates:[],routes:[],assessments:[],reactions:[],results:[],decisions:[],impacts:[],diff:[],pivot:"not evaluated",supportNodes:[],supportBefore:null,supportAfter:null,stale:[],retained:[],projectStates:Object.fromEntries(c.cells.map(x=>[x.id,{status:x.id===origin?"source":"idle",reason:x.id===origin?"Synthetic source":"No action"}])),zone:c.cells.find(x=>x.id===origin).zones[0],sourceWithdrawn:false};
    const receiptKeys=new Set(),eventKeys=new Set(),valveUsage={},cellUsage={};
    function ev(kind,actor,tube_id,target,reason,parents=[],key){
      const idempotency_key=key||[kind,actor,tube_id,target,parents.join(",")].join("|");
      if(eventKeys.has(idempotency_key))return s.events.find(e=>e.idempotency_key===idempotency_key).id;
      eventKeys.add(idempotency_key);
      const e={schema_version:"linkz-event/2",id:"EV-"+String(s.events.length+1).padStart(3,"0"),sequence:s.events.length,kind,actor,tube_id,causal_parents:uniq(parents.filter(Boolean)),target,reason,idempotency_key};s.events.push(e);return e.id;
    }
    function setProject(id,status,reason){if(id!==origin)s.projectStates[id]={status,reason};}
    function spend(amount,cell,valve){
      if(s.spent+amount>budget)return false;
      if(cell&&(cellUsage[cell]||0)+amount>cells.get(cell).budget)return false;
      if(valve&&(valveUsage[valve.id]||0)+amount>valve.budget)return false;
      s.spent+=amount;if(cell)cellUsage[cell]=(cellUsage[cell]||0)+amount;if(valve)valveUsage[valve.id]=(valveUsage[valve.id]||0)+amount;return true;
    }
    function candidatesFor(t,hop,parentEvent){
      if(hop>maxHops)return [];
      const from=t.origin.cell,out=ports.get(from+"-out");
      if(!out)return [];
      const found=[];
      for(const cell of c.cells){
        if(cell.id===from)continue;
        const input=ports.get(cell.id+"-in");if(!input)continue;
        const links=c.links.filter(l=>l.from_port===out.id&&l.to_port===input.id);
        const semanticMatch=intersects(input.topics,t.scope.topics)&&intersects(out.topics,t.scope.topics)&&input.kinds.includes(t.kind)&&out.kinds.includes(t.kind);
        if(!semanticMatch&&!links.length)continue;
        const effective=links.length?links:[null];
        for(const link of effective){
          const entry={id:"CAND-"+t.id+"-"+cell.id+(link?"-"+link.id:""),tube_id:t.id,source:from,target:cell.id,link_id:link?.id||null,hop,semanticMatch,status:link?"candidate":"suggested link",reason:link?"Configured link; evaluate actual type, scope and valve":"Matching ports; no active authorized link"};
          entry.event=ev("candidate","Cartographer",t.id,cell.id,entry.reason,[parentEvent],"candidate|"+entry.id);found.push(entry);s.candidates.push(entry);if(hop===1)setProject(cell.id,"candidate",entry.reason);
        }
      }
      return found.sort((a,b)=>(c.local[b.target]?.priority||0)-(c.local[a.target]?.priority||0)||(a.target<b.target?-1:a.target>b.target?1:0)||(String(a.link_id)<String(b.link_id)?-1:1));
    }
    function route(t,items,tEpistemic,tIndependence){
      let delivered=0;const localFanout={};
      for(const cand of items){
        const target=cand.target,link=c.links.find(l=>l.id===cand.link_id),valve=link?valves.get(link.valve_id):null,loc=c.local[target],inp=ports.get(target+"-in"),out=ports.get(t.origin.cell+"-out");
        const fromZone=out.zone,toZone=inp.zone,zone=c.zones.find(z=>z.id===toZone);
        let applicability=loc.domains.includes(t.scope.domain)||loc.domains.includes("*")?loc.scopeReview:"incompatible";
        let delivery="denied",reason="",integrity=t.payload.artifact_refs.length?"available":"missing",explore=false;
        if(!link){reason="No active Link; proposal only";}
        else if(link.state!=="active"){reason="Link is "+link.state;}
        else if(!valve||valve.grant_state!=="valid"){reason="Valve grant is "+(valve?.grant_state||"missing");}
        else if(!cand.semanticMatch||!intersects(link.topics,t.scope.topics)||!valve.allowed_kinds.includes(t.kind)||inp.schema_version!==t.schema_version||out.schema_version!==t.schema_version){reason="Port kind, topic or schema incompatible";}
        else if(!zone||!zone.allowed_cells.includes(target)||!valve.allowed_zones.includes(toZone)){reason="Zone access not granted";}
        else if(fromZone!==toZone&&!loc.crossZone){delivery="quarantined";reason="Cross-zone assumptions require local review";}
        else if(applicability==="incompatible"){reason="Target domain or scope incompatible";}
        else if(integrity==="missing"||tEpistemic==="refuted"){delivery="quarantined";reason="Artifact missing or source refuted";}
        else if((tEpistemic!=="checked"||applicability!=="applicable")&&!valve.allow_exploration){delivery="quarantined";reason="Valve does not allow unverified or restricted exploration";}
        else if(receiptKeys.has(t.id+"|"+target)){reason="Duplicate receipt suppressed";}
        else if(delivered>=fanout||(localFanout[valve.id]||0)>=valve.fanout){reason="Wave fanout limit";}
        else if(!spend(1,target,valve)){reason="Route budget exhausted";}
        else {delivery="received";reason=tEpistemic==="checked"&&applicability==="applicable"?"Delivered for local evaluation; not adoption":"Delivered for exploratory review only";explore=valve.allow_exploration;delivered++;localFanout[valve.id]=(localFanout[valve.id]||0)+1;receiptKeys.add(t.id+"|"+target);}
        const a={id:"A-"+t.id+"-"+target+"-"+(link?.id||"suggestion"),tube_id:t.id,tube_revision:t.revision,target,integrity,epistemic:tEpistemic,independence:tIndependence,applicability,delivery,adoption:"unreviewed",authorization:"not_requested"};
        const e=ev(delivery==="received"?"route":delivery==="quarantined"?"quarantine":"deny","Arbiter",t.id,target,reason,[cand.event],"route|"+cand.id);
        const r={...cand,status:delivery,reason,assessment_id:a.id,event:e,allowExploration:explore};s.routes.push(r);s.assessments.push(a);if(cand.hop===1||s.projectStates[target].status==="idle"||delivery==="received")setProject(target,delivery,reason);s.diff.push(t.id+" → "+target+": "+delivery+" ("+reason+")");
      }
    }
    const p0=ev("publish",origin,tube.id,origin,"Synthetic Tube created; immutable payload, no truth claim.");
    let qualification=p0;
    if(step>=1){qualification=ev("assess","Observer",tube.id,origin,"Epistemic fixture: "+epistemic+"; evidence independence: "+lineage.independence+". These are separate axes.",[p0]);s.diff.push("Source assessment: "+epistemic+" / "+lineage.independence);}
    let first=[];
    if(step>=2)first=candidatesFor(tube,1,qualification);
    if(step>=3)route(tube,first,epistemic,lineage.independence);
    if(step>=4){
      for(const r of s.routes.filter(x=>x.hop===1&&x.status==="received")){
        const a=s.assessments.find(x=>x.id===r.assessment_id),loc=c.local[r.target];
        let action=loc.reaction,reason="Target-local synthetic proposal";
        if(action==="adopt"&&(a.epistemic!=="checked"||a.applicability!=="applicable"||!loc.allowAdopt)){action="ask";reason="Adoption not allowed; request further evidence";a.adoption="unreviewed";}
        else if(action==="adopt"){a.adoption="accepted";reason="Local scoped adoption in simulation only";}
        else if(action==="reject"){a.adoption="rejected";reason="Local rejection recorded";}
        else if(["explore","challenge"].includes(action)){
          if(!r.allowExploration){action="ask";reason="Exploration not authorized by Valve";}
          else if(!spend(2,r.target,null)){action="ask";reason="Work budget exhausted";}
          else reason="Bounded synthetic experiment; local validation required";
        }
        const reaction={id:"RX-"+r.target,tube_id:tube.id,target:r.target,action,reason,scope:clone(tube.scope),causal_event:r.event};
        reaction.event=ev("react",r.target,tube.id,r.target,action+": "+reason,[r.event]);s.reactions.push(reaction);
        setProject(r.target,action==="explore"||action==="challenge"?"experiment proposed":action,reason);s.diff.push(r.target+" reaction: "+action);
      }
    }
    if(step>=5){
      for(const rx of s.reactions.filter(x=>["explore","challenge"].includes(x.action))){
        const loc=c.local[rx.target],newId="T-RES-"+rx.target;
        const dt={...clone(tube),id:newId,origin:{cell:rx.target,record:"synthetic-local-comparison",revision:"fixture-2"},kind:loc.resultKind||"result",payload:{statement:loc.outcome,artifact_refs:["fixture-local-"+rx.target]},scope:{...clone(tube.scope),restrictions:[...tube.scope.restrictions,"Local target fixture: "+rx.target]},evidence:["fixture-local-"+rx.target],lineage:{parents:[tube.id],known_roots:uniq([...lineage.roots,"local-root-"+rx.target]),complete:lineage.complete},uncertainty:{limitations:["Synthetic local outcome; no experiment was executed"],unknowns:["Generalization"]},intent:"inform"};
        const e=ev("result",rx.target,dt.id,rx.target,"Synthetic local result: "+loc.outcome,[rx.event]);s.results.push({tube:dt,event:e,assessment:"reported",parent:tube.id});setProject(rx.target,"result produced","Synthetic local reaction result");s.diff.push("New Tube "+dt.id+" from "+rx.target);
      }
    }
    let syn=null;
    if(step>=6){
      for(const result of s.results){
        const next=candidatesFor(result.tube,2,result.event);
        route(result.tube,next,result.assessment,lineage.independence);
      }
      if(s.results.length){syn=ev("synthesize","Governor",tube.id,origin,"Compare synthetic local results and limitations; no automatic change.",s.results.map(r=>r.event));s.diff.push("Synthesis: "+s.results.length+" local outcomes");}
    }
    if(step>=7){
      for(const rx of s.reactions){const res=s.results.find(x=>x.tube.origin.cell===rx.target);
        const level=res?"P2":rx.action==="adopt"?"P1":"P0";
        s.impacts.push({id:"I-"+rx.target,source:tube.id,target:rx.target,affected_records:res?["C-"+rx.target]:[],kind:res?"observed":"predicted",change_level:level,alternatives:["no action","ask for evidence","bounded test"],limitations:["Synthetic fixture only"],cost:res?2:0,reason:rx.reason});
      }
      if(syn){const event=ev("propose","Governor",tube.id,origin,"Propose scope reassessment based on local synthetic outcomes.",[syn]);s.decisions.push({id:"D-SCOPE",event_id:event,target:origin,action:"Review original scope",level:"P1",policy_revision:"synthetic-policy-2",required_evidence:s.results.map(x=>x.tube.id),alternatives:["keep scope","restrict scope","request evidence"],reason:"New local limitations warrant review, not automatic rewrite",cost:0,outcome:"proposed"});}
      if(c.pivot&&cells.has(c.pivot)){
        const target=c.pivot,localResult=s.results.find(x=>x.tube.origin.cell===target),otherResults=s.results.filter(x=>x.tube.origin.cell!==target),targetAssessment=s.assessments.find(a=>a.tube_id===tube.id&&a.target===target&&a.delivery==="received");
        let outcome="proposed",reason="Candidate alternative direction",cost=0;
        if(!localResult||otherResults.length<1||!targetAssessment||targetAssessment.applicability!=="applicable"||epistemic!=="checked"){outcome="denied";reason="Required target comparison, checked source, applicable scope or cross-project outcome missing";}
        else if(!c.review){outcome="proposed";reason="Independent review required";}
        else if(!c.approve){outcome="proposed";reason="External owner authorization required";}
        else if(!spend(3,target,null)){outcome="denied";reason="Pivot budget exhausted";}
        else {outcome="authorized";reason="Local and cross-project synthetic comparisons, review, approval and budget present";cost=3;}
        const event=ev(outcome==="authorized"?"authorize":outcome==="denied"?"deny":"propose","Arbiter",tube.id,target,reason,[syn,localResult?.event,...otherResults.map(x=>x.event)]);
        const d={id:"D-PIVOT",event_id:event,target,action:"Open alternative research branch (simulation)",level:"P4",policy_revision:"synthetic-policy-2",required_evidence:[tube.id,...s.results.map(x=>x.tube.id)],alternatives:["keep current direction","request evidence","bounded experiment","alternative branch"],reason,cost,outcome};if(outcome==="authorized")d.authorization_ref="SIMULATED-OWNER-APPROVAL";
        s.decisions.push(d);s.impacts.push({id:"I-PIVOT",source:tube.id,target,affected_records:["roadmap:"+target],kind:"predicted",change_level:"P4",alternatives:d.alternatives,limitations:["No empirical utility or real authorization"],cost,reason});s.pivot=outcome;setProject(target,outcome==="authorized"?"simulated fork":outcome==="proposed"?"pivot review":"pivot denied",reason);s.diff.push("Pivot "+target+": "+outcome);
      }else s.pivot="not applicable";
    }
    const nodes=[{id:"E-SOURCE",kind:"evidence",revision:"r1",available:true},{id:"E-ALTERNATIVE",kind:"evidence",revision:"r1",available:!!c.backup},{id:"E-UNRELATED",kind:"evidence",revision:"r1",available:true},{id:"C-UNRELATED",kind:"claim",revision:"r1",support_sets:[["E-UNRELATED"]]}];
    for(const result of s.results){
      const target=result.tube.origin.cell,local="E-"+target;
      nodes.push({id:local,kind:"evidence",revision:"r1",available:true},{id:"C-"+target,kind:"claim",revision:"r1",support_sets:target===c.pivot?[["E-SOURCE",local],["E-ALTERNATIVE"]]:[["E-SOURCE",local]]},{id:"WORK-"+target,kind:"task",revision:"r1",support_sets:[["C-"+target]]});
    }
    if(s.results.length)nodes.push({id:"WORK-SYNTHESIS",kind:"task",revision:"r1",support_sets:[s.results.map(x=>"C-"+x.tube.origin.cell)]});
    s.supportNodes=nodes;s.supportBefore=supportClosure(nodes);s.supportAfter=s.supportBefore;
    if(step>=8){
      if(c.retract){
        s.sourceWithdrawn=true;const e=ev("retract",origin,tube.id,origin,"Source support withdrawn; prior events and claims retained.",[p0]);s.supportAfter=supportClosure(nodes,["E-SOURCE"]);
        const before=new Set(s.supportBefore.supported),after=new Set(s.supportAfter.supported);s.stale=nodes.filter(n=>n.kind!=="evidence"&&before.has(n.id)&&!after.has(n.id)).map(n=>n.id).sort();
        s.retained=nodes.filter(n=>n.kind==="claim"&&before.has(n.id)&&after.has(n.id)).map(n=>n.id).sort();
        for(const record of s.stale){const target=s.results.find(x=>record==="C-"+x.tube.origin.cell||record==="WORK-"+x.tube.origin.cell);ev("revalidate","Governor",tube.id,record,"Required support lost; review, not proof of falsity.",[e,target?.event,syn]);s.diff.push(record+": supported → review required");if(target)setProject(target.tube.origin.cell,"review required","Dependent claim or work lost required support");}
        for(const a of s.assessments.filter(a=>a.tube_id===tube.id&&a.adoption==="accepted"))a.adoption="stale";
        for(const d of s.decisions){if(d.required_evidence.includes(tube.id)||d.required_evidence.some(x=>s.results.some(r=>r.tube.id===x))){const original=d.event_id;ev("revalidate","Arbiter",tube.id,d.target,"Decision inputs changed; re-evaluation required.",[e,original]);d.outcome="stale";d.reason="Source support withdrawn; decision suspended for review";if(d.id==="D-PIVOT")s.pivot="suspended";}}
        for(const id of s.retained)if(id!=="C-UNRELATED"){const target=id.slice(2);setProject(target,"alternative support","Independent alternative preserves local claim; decision may still need review");}
        s.diff.push("Source withdrawn; independent alternative support remains if available.");
      }else ev("settle","Governor",tube.id,origin,"Simulation settled; no real actions performed.",[syn||qualification]);
    }
    s.usage={cells:cellUsage,valves:valveUsage};
    return s;
  }
  function graphProjection(s){
    const nodes=s.supportNodes.map(({available,...n})=>n),edges=[];
    for(const n of nodes)for(const set of n.support_sets||[])for(const dep of set)if(!edges.some(e=>e.from===dep&&e.to===n.id))edges.push({from:dep,to:n.id,relation:n.kind==="task"?"depends_on":"supports",scope:"synthetic support graph"});
    return {schema_version:"linkz-graph/2",nodes,edges,roots:nodes.filter(n=>n.kind==="evidence").map(n=>n.id)};
  }
  return {kinds,phases,topics,labels,descriptions,config,makeCell,makeLink,makeTube,addCell,addLink,updateLink,updateLocal,publish,simulate,traceRoots,assessLineage,supportClosure,graphProjection};
})();
if (typeof module !== 'undefined') module.exports = LinkzEngine;
