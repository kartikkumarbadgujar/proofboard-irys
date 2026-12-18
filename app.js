/* Proofboard is a local interaction prototype. Every sample matter record is synthetic. */
const scenarios = {
  contract: {
    name:"Consumer contract review", stat:"Contract review", meta:"Consumer terms · synthetic matter PB-024", description:"Compare clauses and preserve open questions.",
    artifacts:[
      {id:"a1",role:"Researcher",initials:"R",title:"Arbitration clause located",detail:"Section 12 requires individual arbitration; the source excerpt is attached for review.",source:"sample_customer_terms.pdf · §12",time:"09:14"},
      {id:"a2",role:"Analyst",initials:"A",title:"Two review questions flagged",detail:"Check opt-out notice timing and whether fee language is consistent across versions.",source:"sample_review_checklist.md · items 2, 4",time:"09:16"},
      {id:"a3",role:"Reviewer",initials:"H",title:"Human checkpoint required",detail:"Confirm governing law and current authority before relying on a draft recommendation.",source:"sample_review_policy.md · gate 1",time:"09:17"}],
    more:[
      {role:"Researcher",initials:"R",title:"Version difference recorded",detail:"An earlier sample contains a 30-day opt-out window; the latest excerpt does not show one.",source:"sample_customer_terms_v2.pdf · §12"},
      {role:"Analyst",initials:"A",title:"Evidence gap added to board",detail:"Provisional note: the sample does not establish whether notice was delivered. Request the operative notice record.",source:""},
      {role:"Synthesizer",initials:"S",title:"Review-ready summary prepared",detail:"Draft flags a possible version change and requests the missing notice record; no legal conclusion is made.",source:"shared board · prior artifacts"}]},
  vendor: {
    name:"Vendor security review", stat:"Vendor review", meta:"Data processing addendum · synthetic matter PB-031", description:"Inspect retention, access, and unresolved safeguards.",
    artifacts:[
      {id:"b1",role:"Researcher",initials:"R",title:"Retention term located",detail:"The sample addendum sets a 90-day deletion period after service termination.",source:"sample_vendor_dpa.pdf · §8",time:"10:02"},
      {id:"b2",role:"Analyst",initials:"A",title:"Subprocessor notice needs review",detail:"The sample references a notice page but does not include its current contents.",source:"sample_security_checklist.md · item 3",time:"10:04"},
      {id:"b3",role:"Reviewer",initials:"H",title:"Control evidence is incomplete",detail:"Request the current access-control summary before marking the checklist complete.",source:"sample_vendor_policy.md · control AC-2",time:"10:05"}],
    more:[
      {role:"Researcher",initials:"R",title:"Deletion exception noted",detail:"A backup-retention exception appears in the sample and needs a defined expiry period.",source:"sample_vendor_dpa.pdf · §8.2"},
      {role:"Analyst",initials:"A",title:"Checklist gap preserved",detail:"Current subprocessor list and access-control summary remain missing from the sample packet.",source:"sample_security_checklist.md · items 3, 6"},
      {role:"Synthesizer",initials:"S",title:"Open-items summary prepared",detail:"Draft lists the deletion exception and missing control evidence for a human reviewer.",source:"shared board · prior artifacts"}]},
  policy: {
    name:"Policy change audit", stat:"Policy audit", meta:"Internal AI use policy · synthetic matter PB-042", description:"Trace proposed edits and identify affected controls.",
    artifacts:[
      {id:"c1",role:"Researcher",initials:"R",title:"Policy clause located",detail:"The sample limits approved tools to the current vendor inventory.",source:"sample_ai_policy.md · §4.1",time:"11:22"},
      {id:"c2",role:"Analyst",initials:"A",title:"Training control may be affected",detail:"The proposed exception does not state whether submitted data may be used for model training.",source:"sample_change_request.md · paragraph 2",time:"11:24"},
      {id:"c3",role:"Reviewer",initials:"H",title:"Owner decision required",detail:"A policy owner should confirm whether the change applies to confidential data categories.",source:"sample_policy_controls.csv · P-07",time:"11:26"}],
    more:[
      {role:"Researcher",initials:"R",title:"Change scope captured",detail:"The request adds a new class of tools but does not include an updated inventory.",source:"sample_change_request.md · paragraph 1"},
      {role:"Analyst",initials:"A",title:"Affected control linked",detail:"Inventory and training-use controls should be checked before the change is approved.",source:"sample_policy_controls.csv · P-02, P-07"},
      {role:"Synthesizer",initials:"S",title:"Decision brief prepared",detail:"Draft summarizes scope, affected controls, and the question reserved for the policy owner.",source:"shared board · prior artifacts"}]}
};
const roleConfig=[
  {id:"roleResearch",name:"Researcher",initials:"R",description:"Find source passages"},
  {id:"roleAnalyst",name:"Analyst",initials:"A",description:"Compare and flag gaps"},
  {id:"roleSynthesis",name:"Synthesizer",initials:"S",description:"Draft with citations"}
];
const styleDescriptions={balanced:"Balanced source coverage and handoff detail.",fast:"Shorter replay for a quick walkthrough.",careful:"More explicit source and evidence-gap checks."};
const roleClass=role=>role==="Analyst"?"analyst":role==="Synthesizer"?"synth":role==="Reviewer"?"reviewer":"researcher";
function fingerprint(text){
  if(globalThis.crypto?.subtle&&globalThis.isSecureContext)return crypto.subtle.digest("SHA-256",new TextEncoder().encode(text)).then(bytes=>[...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,"0")).join("").slice(0,16));
  let hash=2166136261;for(const ch of text){hash^=ch.charCodeAt(0);hash=Math.imul(hash,16777619)}return Promise.resolve("demo-"+(hash>>>0).toString(16).padStart(8,"0"));
}
let artifacts=[],history=[],running=false,completedRun=false,approved=false, comparison=null,activeDoneRoles=[];
const platformObservation={product:"IRYS",date:"2026-12-18T13:56:00",promptCount:1,synthetic:true,inlineSourceLabels:["Source A §8","Source B items 1–4"],structuredSources:0,structuredCitations:0,summary:"IRYS generated a source-grounded review brief from the supplied fictional DPA excerpt and checklist. It correctly repeated production deletion within 90 days and backup retention up to 180 days, marked the subprocessor list missing, access review pending, and incident-notice/model-training terms unknown. The response said no legal conclusion was drawn.",finding:"The answer contained inline source labels, while the separate Sources & Citations panel showed 0 citations from 0 sources. This is one synthetic run, not evidence of a general IRYS limitation.",nextExperiment:"Provide the same fictional evidence as source files, rerun, and compare inline labels with the structured source/citation panel."};
const $=s=>document.querySelector(s), artifactList=$("#artifactList"), proofRows=$("#proofRows"), toast=$("#toast"), storageKey="proofboard.local.v2";
function restoreLocalState(){
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey)||"null");if(!saved)return false;
    if(scenarios[saved.scenario])$("#scenarioSelect").value=saved.scenario;
    if(["balanced","fast","careful"].includes(saved.workStyle))$("#workStyle").value=saved.workStyle;
    if(["cinematic","electric","hyper"].includes(saved.motionIntensity))$("#motionIntensity").value=saved.motionIntensity;
    if([0,400,850].includes(saved.runSpeed))$("#runSpeed").value=String(saved.runSpeed);
    roleConfig.forEach(r=>{if(typeof saved.roles?.[r.name]==="boolean")$("#"+r.id).checked=saved.roles[r.name]});
    if(typeof saved.strictCitations==="boolean")$("#strictCitations").checked=saved.strictCitations;
    if(typeof saved.humanGate==="boolean")$("#humanGate").checked=saved.humanGate;
    for(const [id,value] of Object.entries(saved.calculator||{})){const input=$("#"+id);if(input&&Number.isFinite(Number(value)))input.value=String(value)}
    history=Array.isArray(saved.history)?saved.history.slice(0,20):[];comparison=saved.comparison||null;
    if(Array.isArray(saved.artifacts)){artifacts=saved.artifacts;completedRun=Boolean(saved.completedRun);approved=Boolean(saved.approved);activeDoneRoles=Array.isArray(saved.activeDoneRoles)?saved.activeDoneRoles:[];return true}
    return false;
  }catch{return false}
}
function saveLocalState(){
  const status=$("#saveStatus");
  try{
    const state={scenario:$("#scenarioSelect").value,workStyle:$("#workStyle").value,motionIntensity:$("#motionIntensity").value,runSpeed:Number($("#runSpeed").value),roles:Object.fromEntries(roleConfig.map(r=>[r.name,$("#"+r.id).checked])),strictCitations:$("#strictCitations").checked,humanGate:$("#humanGate").checked,calculator:Object.fromEntries(["baselineMinutes","swarmMinutes","criteriaTotal","criteriaCovered"].map(id=>[id,$("#"+id).value])),history:history.slice(0,20),comparison,artifacts,completedRun,approved,activeDoneRoles};
    localStorage.setItem(storageKey,JSON.stringify(state));if(status)status.lastChild.textContent=" Saved on this device";
  }catch{if(status)status.lastChild.textContent=" Session only"}
}
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2800)}
function activeScenario(){return scenarios[$("#scenarioSelect").value]}
function selectedRoles(){return roleConfig.filter(role=>$("#"+role.id).checked)}
function updateScenario(){const s=activeScenario();$("#scenarioStat").textContent=s.stat;$("#scenarioMeta").textContent=s.meta;$("#scenarioDescription").textContent=s.description;resetWorkflow(false)}
function updateStyle(){const style=$("#workStyle").value;$("#styleDescription").textContent=styleDescriptions[style];$("#flowSubtitle").textContent=style==="careful"?"Evidence-first, explicit handoffs":style==="fast"?"Short replay, same shared state":"Sequential, inspectable handoffs"}
function updateRoleSummary(){const roles=selectedRoles(),count=roles.length;$("#roleSummary").innerHTML=`${count} specialist role${count===1?"":"s"} <b>·</b> 1 shared state`;$("#runButton").disabled=count===0||running||completedRun;$("#runButton").title=count===0?"Select at least one specialist role":completedRun?"Reset the demo to run it again":"";const avatars=$("#roleAvatars");if(avatars)avatars.innerHTML=roles.map(r=>`<span class="avatar agent ${roleClass(r.name)}">${r.initials}</span>`).join("")||'<span class="no-roles">No roles selected</span>';}
function renderFlow(doneRoles=[]){
  const list=$("#flowList"), roles=selectedRoles();
  if(!roles.length){list.innerHTML='<div class="flow-empty">Select one or more roles to build a workflow.</div>';return}
  list.innerHTML=roles.map((role,i)=>`<div class="flow-step ${doneRoles.includes(role.name)?"done":"pending"}"><span class="flow-dot">${doneRoles.includes(role.name)?"✓":role.initials}</span><span><b>${role.name}</b><small>${role.description}</small></span><time>${String(i+1).padStart(2,"0")}</time></div>${i<roles.length-1?'<div class="flow-line"></div>':''}`).join("");
  $("#flowNoteTitle").textContent=$("#strictCitations").checked?"Evidence stays attached.":"Source links are advisory.";
  $("#flowNoteText").textContent=$("#humanGate").checked?"A human reviewer keeps the final say.":"This run does not require a sign-off step.";
}
async function render(){
  for(const a of artifacts)if(!a.fingerprint)a.fingerprint=await fingerprint(JSON.stringify({id:a.id,role:a.role,title:a.title,source:a.source,detail:a.detail,time:a.time}));
  artifactList.innerHTML=artifacts.slice().reverse().map(a=>`<article class="artifact"><div class="artifact-mark">${a.initials}</div><div><div class="artifact-title">${a.title}</div><div class="artifact-desc">${a.detail}</div><div class="artifact-meta">${a.role.toUpperCase()} · ${a.time} · ${a.source||"No source attached"}</div></div><span class="artifact-status ${a.role==="Reviewer"?"checkpoint":""}">${a.role==="Reviewer"?"CHECKPOINT":a.source?"PUBLISHED":"UNSOURCED"}</span></article>`).join("");
  proofRows.innerHTML=artifacts.map(a=>`<div class="proof-row"><span class="proof-claim">${a.title}</span><span class="proof-source">${a.source||"No source attached"}</span><span class="proof-agent"><i class="mini-agent ${roleClass(a.role)}">${a.initials}</i>${a.role}</span><span class="fingerprint">${a.fingerprint}</span></div>`).join("");
  $("#artifactCount").textContent=String(artifacts.length).padStart(2,"0");
  $("#evidenceCount").textContent=String(artifacts.filter(a=>a.source).length).padStart(2,"0");
  $("#reviewState").textContent=running?"Workflow running":$("#humanGate").checked&&completedRun&&!approved?"Sign-off needed":approved?"Signed off":"Ready to inspect";
  $("#approveButton").hidden=!($("#humanGate").checked&&completedRun&&!approved&&artifacts.some(a=>a.role==="Synthesizer"));
  renderFlow(activeDoneRoles);renderHistory();
}
function resetWorkflow(showNotice=true){if(running)return;artifacts=activeScenario().artifacts.map((a,i)=>({...a,id:`${$("#scenarioSelect").value}-${i+1}`}));completedRun=false;approved=false;activeDoneRoles=[];$("#approveButton").hidden=true;$("#runButton").disabled=selectedRoles().length===0;$("#runButton").innerHTML="<span>▶</span> Run the workflow";renderFlow([]);render();window.dispatchEvent(new CustomEvent("proofboard:reset"));saveLocalState();if(showNotice)notify("Scenario reset to its synthetic starting board.")}
function nowTime(i=0){const base=new Date();base.setMinutes(base.getMinutes()+i);return base.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}
async function runWorkflow(){if(running)return;const roles=selectedRoles();if(!roles.length){notify("Choose at least one specialist role first.");return}if(completedRun){notify("Reset the workflow or choose another scenario to start a fresh run.");return}
  running=true;activeDoneRoles=[];window.dispatchEvent(new CustomEvent("proofboard:run-start"));const button=$("#runButton");button.disabled=true;button.innerHTML="<span>…</span> Publishing shared artifacts";$("#reviewState").textContent="Workflow running";
  const scenario=activeScenario(),style=$("#workStyle").value,done=[];const entries=[];
  const defaults={Researcher:scenario.more[0],Analyst:scenario.more[1],Synthesizer:scenario.more[2]};
  for(let i=0;i<roles.length;i++){
    const role=roles[i],template=defaults[role.name]||scenario.more[0];
    if(style==="fast"&&role.name==="Analyst")template={...template,detail:template.detail+" Fast mode: this pass is illustrative and needs verification."};
    if(style==="careful"&&role.name==="Analyst")template={...template,title:"Evidence gap and verification check recorded",detail:template.detail+" Verify the linked source before relying on this statement."};
    const entry={...template,id:`run-${Date.now()}-${i}`,role:role.name,initials:role.initials,time:nowTime(i+1),source:template.source||""};
    if($("#strictCitations").checked&&!entry.source){entry.detail="Claim held: a source reference is required before this artifact can be published.";entry.role="Analyst";entry.initials="A";entry.title="Unsupported claim held for review"}
    await new Promise(resolve=>setTimeout(resolve,Number($("#runSpeed").value)));artifacts.push(entry);entries.push(entry);done.push(role.name);activeDoneRoles=done.slice();renderFlow(done);await render();window.dispatchEvent(new CustomEvent("proofboard:run-step",{detail:{role:role.name,index:i+1}}));
  }
  running=false;completedRun=true;approved=false;history.unshift({id:`RUN-${String(history.length+1).padStart(3,"0")}`,at:new Date().toISOString(),scenario:scenario.name,scenarioId:$("#scenarioSelect").value,style,roles:roles.map(r=>r.name),strict:$("#strictCitations").checked,gate:$("#humanGate").checked,doneRoles:done,artifacts:entries.map(a=>({...a})),status:$("#humanGate").checked&&roles.some(r=>r.name==="Synthesizer")?"Awaiting sign-off":"Complete"});
  button.disabled=false;button.innerHTML="<span>✓</span> Workflow complete";renderFlow(done);await render();saveLocalState();window.dispatchEvent(new CustomEvent("proofboard:run-end"));notify(`${entries.length} local artifact${entries.length===1?"":"s"} added to the shared board.`)
}
function approveRun(){if(!completedRun)return;approved=true;if(history[0])history[0].status="Signed off locally";render();saveLocalState();notify("Human sign-off recorded in this browser session.")}
function renderHistory(){const list=$("#historyList");if(!history.length){list.innerHTML='<div class="empty-history">No workflow runs yet. Configure an experiment and run it to create a local record.</div>';return}list.innerHTML=history.map(run=>`<div class="history-row"><span class="run-id">${run.id}<small>${new Date(run.at).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</small></span><span>${run.scenario}</span><span>${run.style} · ${run.roles.length} role${run.roles.length===1?"":"s"}${run.strict?" · citations":""}</span><span>${run.artifacts.length} artifacts</span><span class="history-status">${run.status}</span></div>`).join("")}
function showComparison(c){if(!c)return;const d=c.minutesDifference,p=c.percentDifference;$("#timeResult").textContent=d>0?`${d} min saved`:d<0?`${Math.abs(d)} min more`:"No time difference";$("#timeContext").textContent=p===null?"Baseline is zero minutes":`${Math.abs(p)}% ${d>=0?"less":"more"} than baseline`;$("#coverageResult").textContent=`${c.evidenceCoveragePercent}%`;$("#coverageContext").textContent=`${c.criteriaWithCitedEvidence} cited criteria / ${c.criteriaTotal} total`;$("#interpretation").textContent=d>0?"Faster in this pair":d<0?"Slower in this pair":"Same time in this pair";$("#interpretationContext").textContent="Review quality is not measured by this calculator"}
function calculate(){const baseline=Number($("#baselineMinutes").value),swarm=Number($("#swarmMinutes").value),total=Number($("#criteriaTotal").value),covered=Number($("#criteriaCovered").value);if(![baseline,swarm,total,covered].every(Number.isFinite)||baseline<0||swarm<0||total<1||covered<0||covered>total){notify("Enter valid values. Cited criteria cannot exceed the total.");return}const delta=baseline-swarm,pct=baseline?Math.round((delta/baseline)*100):null,coverage=Math.round((covered/total)*100);$("#timeResult").textContent=delta>0?`${delta} min saved`:delta<0?`${Math.abs(delta)} min more`:`No time difference`;$("#timeContext").textContent=pct===null?"Baseline is zero minutes":`${Math.abs(pct)}% ${delta>=0?"less":"more"} than baseline`;$("#coverageResult").textContent=`${coverage}%`;$("#coverageContext").textContent=`${covered} cited criteria / ${total} total`;const interp=delta>0?"Faster in this pair":delta<0?"Slower in this pair":"Same time in this pair";$("#interpretation").textContent=interp;$("#interpretationContext").textContent="Review quality is not measured by this calculator";comparison={baselineMinutes:baseline,statefulMinutes:swarm,minutesDifference:delta,percentDifference:pct,criteriaTotal:total,criteriaWithCitedEvidence:covered,evidenceCoveragePercent:coverage,calculatedAt:new Date().toISOString()};saveLocalState();notify("Comparison calculated from the values you entered.")}
function projectData(){return {project:"Proofboard",schemaVersion:"1.1",exportedAt:new Date().toISOString(),notice:"Synthetic demo. Local calculations and records; not benchmark evidence, legal advice, or an IRYS receipt.",configuration:{scenario:$("#scenarioSelect").value,workStyle:$("#workStyle").value,motionIntensity:$("#motionIntensity").value,roles:selectedRoles().map(r=>r.name),requireCitations:$("#strictCitations").checked,humanSignoff:$("#humanGate").checked,replaySpeedMs:Number($("#runSpeed").value)},currentArtifacts:artifacts,runHistory:history,comparison:comparison||null,manualPlatformObservation:platformObservation}}
function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportJson(){download("proofboard-run-record.json",JSON.stringify(projectData(),null,2),"application/json");notify("Run record exported to your downloads.")}
function exportMarkdown(){const data=projectData(),lines=["# Proofboard local run report","",`Exported: ${new Date(data.exportedAt).toLocaleString()}`,"","> Synthetic demo record. Not benchmark evidence, legal advice, or an IRYS receipt.","","## Configuration",`- Scenario: ${activeScenario().name}`,`- Work style: ${data.configuration.workStyle}`,`- Roles: ${data.configuration.roles.join(", ")||"None selected"}`,`- Citation requirement: ${data.configuration.requireCitations?"On":"Off"}`,`- Human sign-off: ${data.configuration.humanSignoff?"On":"Off"}`,"","## Current board",...artifacts.map(a=>`- **${a.title}** (${a.role}) — ${a.detail} Source: ${a.source||"none"}. Fingerprint: ${a.fingerprint||"pending"}`),"","## IRYS synthetic observation","- Inline answer references: Source A §8 and Source B items 1–4.","- Sources & Citations panel: 0 structured sources, 0 structured citations.","- Interpretation: one synthetic run; inline labels and indexed citations were not the same in this observation.",`- Next experiment: ${platformObservation.nextExperiment}`,"","## Workflow run history",...(history.length?history.map(r=>`- ${r.id}: ${r.scenario}; ${r.roles.join(", ")}; ${r.status}.`):["No runs recorded."]),"","## Paired-run calculation",...(comparison?[`- Baseline: ${comparison.baselineMinutes} minutes`,`- Stateful: ${comparison.statefulMinutes} minutes`,`- Difference: ${comparison.minutesDifference} minutes`,`- Evidence coverage: ${comparison.criteriaWithCitedEvidence}/${comparison.criteriaTotal} (${comparison.evidenceCoveragePercent}%)`]:["No calculation entered."])];download("proofboard-run-report.md",lines.join("\n"),"text/markdown");notify("Readable report exported to your downloads.")}
$("#runButton").addEventListener("click",runWorkflow);$("#resetButton").addEventListener("click",()=>resetWorkflow());$("#scenarioSelect").addEventListener("change",()=>{updateScenario();saveLocalState()});$("#workStyle").addEventListener("change",()=>{updateStyle();saveLocalState()});$("#motionIntensity").addEventListener("change",()=>{document.documentElement.dataset.motion=$("#motionIntensity").value;saveLocalState()});$("#runSpeed").addEventListener("change",saveLocalState);roleConfig.forEach(r=>$("#"+r.id).addEventListener("change",()=>{updateRoleSummary();renderFlow([]);saveLocalState()}));$("#strictCitations").addEventListener("change",()=>{renderFlow([]);saveLocalState()});$("#humanGate").addEventListener("change",()=>{renderFlow([]);render();saveLocalState()});["baselineMinutes","swarmMinutes","criteriaTotal","criteriaCovered"].forEach(id=>$("#"+id).addEventListener("change",saveLocalState));$("#approveButton").addEventListener("click",approveRun);$("#calculateButton").addEventListener("click",calculate);$("#exportJson").addEventListener("click",exportJson);$("#exportMarkdown").addEventListener("click",exportMarkdown);
const hasSavedState=restoreLocalState();document.documentElement.dataset.motion=$("#motionIntensity").value;updateStyle();updateRoleSummary();if(!hasSavedState)resetWorkflow(false);else{if(completedRun){$("#runButton").innerHTML="<span>✓</span> Workflow complete";$("#runButton").disabled=true}renderFlow(activeDoneRoles);render()}showComparison(comparison);saveLocalState();render();
