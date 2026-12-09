'use strict';
// Pure bounded synthetic simulator; not a scientific inference engine.
const LinkzEngine = (function createEngine(){
  const projects={
    NOVA:{role:"Relational computation",x:380,y:50},MATTER:{role:"Contextual relations",x:123,y:145},LAMB:{role:"Semantic language",x:637,y:145},OmniThreads:{role:"Work and review",x:637,y:345},BABE:{role:"Physics research",x:123,y:345},MOSAIC:{role:"Graph methodology",x:380,y:440},NICEIL:{role:"Nuclear research",x:380,y:345}
  };
  const scenarios={
    discovery:{title:"Verified discovery",origin:"NOVA",claim:"A sparse execution model improves a synthetic workload.",scope:"Synthetic sparse workload only",targets:["MATTER","OmniThreads","LAMB"],pivot:"LAMB",roots:[["A"],["B"]],complete:true,replicated:true,applicable:true,review:true,approve:false,retract:false,budget:12,zone:"A"},
    unverified:{title:"Unverified discovery",origin:"NOVA",claim:"An untested sparse execution hypothesis.",scope:"Unverified synthetic assertion",targets:["MATTER","OmniThreads","LAMB"],pivot:"LAMB",roots:[["A"],[]],complete:false,replicated:false,applicable:true,review:false,approve:false,retract:false,budget:12,zone:"A"},
    lineage:{title:"Shared evidence roots",origin:"MATTER",claim:"Two agreements are presented as independent; the synthetic lineage shows a shared measurement root.",scope:"Synthetic analogue of MATTER I-0033, not its dataset",targets:["NICEIL","LAMB","MOSAIC"],pivot:null,roots:[["AME-A","fit-1"],["AME-A","fit-2"]],complete:true,replicated:true,applicable:true,review:true,approve:false,retract:false,budget:12,zone:"A"},
    contradiction:{title:"Competing hypotheses",origin:"BABE",claim:"Two synthetic models make conflicting predictions.",scope:"Competing local assumption sets",targets:["MATTER","MOSAIC","NICEIL"],pivot:null,roots:[["C"],["D"]],complete:true,replicated:true,applicable:true,review:true,approve:false,retract:false,budget:12,zone:"B",contradiction:true},
    mismatch:{title:"False cross-domain correlation",origin:"NOVA",claim:"A computational property resembles a physical law.",scope:"Algorithm only; physical transfer not established",targets:["MATTER","BABE","LAMB"],pivot:"LAMB",roots:[["A"],["B"]],complete:true,replicated:true,applicable:false,review:true,approve:false,retract:false,budget:12,zone:"A"},
    retraction:{title:"Retraction and revalidation",origin:"NOVA",claim:"A synthetic result is later withdrawn after an oracle failure.",scope:"Synthetic sparse workload only",targets:["MATTER","OmniThreads","LAMB"],pivot:"LAMB",roots:[["A"],["B"]],complete:true,replicated:true,applicable:true,review:true,approve:true,retract:true,budget:12,zone:"A"},
    budget:{title:"Resource-limited propagation",origin:"NOVA",claim:"A scoped synthetic result competes for limited resources.",scope:"Synthetic workload only",targets:["MATTER","OmniThreads","LAMB"],pivot:"LAMB",roots:[["A"],["B"]],complete:true,replicated:true,applicable:true,review:true,approve:true,retract:false,budget:2,zone:"A"}
  };
  const phases=["Observe","Qualify","Map links","Route tubes","Evaluate decisions","Revise / settle"];
  function config(id,overrides={}){if(!Object.hasOwn(scenarios,id))throw Error("Unknown scenario");return {...scenarios[id],...overrides,id};}
  function simulate(c,step=5){
    step=Math.max(0,Math.min(5,Math.trunc(step)));
    const budget=Math.max(0,Math.min(30,Number(c.budget)||0)), shared=[...new Set(c.roots[0].filter(x=>c.roots[1].includes(x)))];
    const independence=!c.complete?"unknown":shared.length?"shared roots":"disjoint recorded roots";
    const checked=c.replicated&&c.complete&&c.roots.every(r=>r.length>0)&&!shared.length;
    const s={step,phase:phases[step],origin:c.origin,claim:c.claim,scope:c.scope,zone:c.zone,independence,shared,budget,spent:0,tubeStatus:"draft",projects:Object.fromEntries(Object.keys(projects).map(p=>[p,{status:p===c.origin?"source":"idle",reason:p===c.origin?"Origin of synthetic event":"No action"}])),events:[],routes:[],decisions:[],diff:[],pivot:"not evaluated"};
    function ev(phase,kind,target,reason){s.events.push({id:"EV-"+String(s.events.length+1).padStart(3,"0"),phase,kind,target,reason,causal_parent:s.events.length?s.events[s.events.length-1].id:null});}
    ev(0,"observe",c.origin,"Synthetic source event created.");
    if(step>=1){
      s.tubeStatus=checked?"checked":"quarantined";
      ev(1,checked?"qualify":"quarantine",c.origin,checked?"Disjoint recorded roots and simulated replication.":"Evidence not eligible for independent replication: "+independence+".");
      s.diff.push("Tube: draft → "+s.tubeStatus);
    }
    const targets=[...new Set(c.targets)].filter(t=>t!==c.origin&&Object.hasOwn(projects,t)).slice(0,3);
    if(step>=2)for(const t of targets){s.routes.push({target:t,state:"candidate"});s.projects[t]={status:"candidate",reason:"Candidate link; not accepted evidence"};ev(2,"candidate",t,"Potential relationship identified.");}
    if(step>=3)for(const r of s.routes){
      let state,reason;
      if(!checked){state="quarantined";reason="Independent evidence required";}
      else if(c.contradiction){state="zone isolated";reason="Competing assumption; compare in separate zone";}
      else if(!c.applicable){state="scope blocked";reason="Target applicability not established";}
      else if(s.spent+2>budget){state="budget blocked";reason="Insufficient remaining simulation units";}
      else {state="routed";reason="Scoped Tube delivered for simulated validation";s.spent+=2;}
      r.state=state;s.projects[r.target]={status:state,reason};ev(3,state,r.target,reason);s.diff.push(r.target+": candidate → "+state);
    }
    if(step>=4){
      for(const r of s.routes){
        let action,outcome,reason;
        if(r.state==="routed"){
          if(r.target===c.pivot){
            action="Propose alternative direction";
            if(!c.review){outcome="blocked";reason="Independent review missing";}
            else if(!c.approve){outcome="proposed";reason="External authorization missing";}
            else if(s.spent+3>budget){outcome="blocked";reason="Insufficient pivot budget";}
            else {outcome="authorized (simulation)";reason="Scope, replication, review, approval and budget satisfied";s.spent+=3;}
            s.pivot=outcome;
          }else{action="Request scoped experiment";outcome="proposed";reason="Target-local evaluation still required";}
        }else{action="Do not adopt";outcome="blocked";reason=s.projects[r.target].reason;if(r.target===c.pivot)s.pivot="blocked";}
        s.decisions.push({target:r.target,action,outcome,reason});ev(4,outcome,r.target,reason);
      }
      if(!c.pivot)s.pivot="not applicable";
    }
    if(step>=5){
      if(c.retract){
        s.tubeStatus="retracted";ev(5,"retract",c.origin,"Synthetic source withdrawn; original events retained.");s.diff.push("Tube: "+(checked?"checked":"quarantined")+" → retracted");
        for(const r of s.routes){
          if(r.state==="routed"){r.state="stale";s.projects[r.target]={status:"stale",reason:"Review source dependency; no claim erased"};const d=s.decisions.find(d=>d.target===r.target);d.outcome="stale";d.reason="Source retracted; revalidation required";ev(5,"revalidate",r.target,d.reason);s.diff.push(r.target+": routed → stale");if(r.target===c.pivot)s.pivot="suspended";}
        }
      } else ev(5,"settle","Governor","Simulation settled; no real tasks or changes executed.");
    }
    return s;
  }
  return {projects,scenarios,phases,config,simulate};
})();
if (typeof module !== 'undefined') module.exports = LinkzEngine;
