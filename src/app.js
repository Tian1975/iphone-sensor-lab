import {MotionSensor} from "./sensors/motion.js";
import {OrientationSensor} from "./sensors/orientation.js";
import {GPSSensor} from "./sensors/gps.js";
import {AudioSensor} from "./sensors/audio.js";
import {Recorder} from "./core/recorder.js";
import {fmt,setChip,toast,drawSpectrum,renderSessions} from "./ui/render.js";

const recorder=new Recorder(updateRecordUI);
const active={motion:false,orientation:false,gps:false,audio:false};
let latest={},motion=null,orientation=null,gps=null,audio=null;
const buttons=[...document.querySelectorAll(".sensor-toggle")];
function ingest(data){latest[data.type]=data;if(recorder.current)recorder.add(data);}
function status(id,text,state=""){setChip(id,text,state);}
function updateRecordUI(info={}){if(info.elapsed!==undefined)document.getElementById("recordDuration").textContent=new Date(info.elapsed).toISOString().slice(14,19);if(info.samples!==undefined)document.getElementById("sampleCount").textContent=info.samples;if(info.stopped){document.getElementById("recordState").textContent="Aturat";document.getElementById("sessionLabel").textContent="—";document.getElementById("startRecord").disabled=false;document.getElementById("stopRecord").disabled=true;refresh();}}
function updateButton(key,on){const b=buttons.find(x=>x.dataset.sensor===key);if(b)b.textContent=on?"Desactivar "+label(key):"Activar "+label(key);active[key]=on;}
function label(k){return {motion:"moviment",orientation:"orientació",gps:"GPS",audio:"micròfon"}[k];}
function fail(key,id,e){status(id,"Error","error");toast(e.message||"No s'ha pogut activar el sensor.");updateButton(key,false);}
motion=new MotionSensor(d=>{ingest(d);document.getElementById("accX").textContent=fmt(d.x);document.getElementById("accY").textContent=fmt(d.y);document.getElementById("accZ").textContent=fmt(d.z);document.getElementById("rotationReadout").textContent=[d.alpha,d.beta,d.gamma].map(v=>fmt(v,1)).join(" / ")+" °";},s=>status("motionState",s,s==="Actiu"?"active":""));
orientation=new OrientationSensor(d=>{ingest(d);const heading=d.webkitCompassHeading??(d.alpha===null?null:(360-d.alpha)%360);document.getElementById("heading").textContent=heading===null?"—":fmt(heading,0)+"°";document.getElementById("tilt").textContent=d.beta===null?"—":fmt(d.beta,1)+"°";if(heading!==null)document.getElementById("compassNeedle").style.transform=`rotate(${heading}deg)`;},s=>status("orientationState",s,s==="Actiu"?"active":""));
gps=new GPSSensor(d=>{ingest(d);document.getElementById("latitude").textContent=fmt(d.latitude,6);document.getElementById("longitude").textContent=fmt(d.longitude,6);document.getElementById("gpsAccuracy").textContent=fmt(d.accuracy,1)+" m";},s=>status("gpsState",s,s==="Actiu"?"active":""));
audio=new AudioSensor(d=>{ingest({type:"audio",timestamp:d.timestamp,relativeLevel:d.relativeLevel});document.getElementById("audioLevel").textContent=(d.relativeLevel*100).toFixed(1)+"%";},s=>status("audioState",s,s==="Actiu"?"active":""),bins=>drawSpectrum(document.getElementById("audioCanvas"),bins));

const sensorObjects={motion,orientation,gps,audio};
for(const b of buttons)b.addEventListener("click",async()=>{
 const k=b.dataset.sensor, id={motion:"motionState",orientation:"orientationState",gps:"gpsState",audio:"audioState"}[k];
 try{if(active[k]){await sensorObjects[k].stop();updateButton(k,false);status(id,"Aturat");}else{await sensorObjects[k].start();updateButton(k,true);status(id,"Actiu","active");}}
 catch(e){fail(k,id,e);}
});
document.getElementById("startRecord").addEventListener("click",()=>{
 if(!Object.values(active).some(Boolean)){toast("Activa almenys un sensor abans d'enregistrar.");return;}
 recorder.start(document.getElementById("sessionName").value);
 document.getElementById("recordState").textContent="Enregistrant";document.getElementById("sessionLabel").textContent="Activa";
 document.getElementById("startRecord").disabled=true;document.getElementById("stopRecord").disabled=false;toast("Captura iniciada.");
});
document.getElementById("stopRecord").addEventListener("click",async()=>{await recorder.stop();toast("Sessió desada al dispositiu.");});
function csvEscape(v){const s=typeof v==="object"?JSON.stringify(v):String(v??"");return '"'+s.replaceAll('"','""')+'"';}
function exportCSV(session){const rows=[["timestamp","sensor","dades"],...session.samples.map(s=>[s.timestamp,s.type,JSON.stringify(s)])];const csv="\uFEFF"+rows.map(r=>r.map(csvEscape).join(";")).join("\r\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`sensor-lab-${session.id}.csv`;a.click();URL.revokeObjectURL(url);}
async function refresh(){renderSessions(await recorder.list(),{export:exportCSV,remove:async id=>{if(confirm("Vols eliminar aquesta sessió?")){await recorder.remove(id);refresh();}}});}
document.getElementById("refreshSessions").addEventListener("click",refresh);
document.getElementById("appStatus").textContent=window.isSecureContext?"Preparat · HTTPS":"Cal HTTPS";
document.getElementById("appStatusDot").style.background=window.isSecureContext?"#6be0d1":"#ff7f86";
if("serviceWorker" in navigator && window.isSecureContext)navigator.serviceWorker.register("./service-worker.js").catch(()=>toast("No s'ha pogut activar el mode offline."));
if(!window.isSecureContext)document.getElementById("permissionNote").textContent="Cal obrir aquesta aplicació mitjançant HTTPS per accedir als sensors i als permisos del navegador.";
refresh();
