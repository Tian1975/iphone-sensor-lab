import {saveSession,getSessions,deleteSession} from "../storage/db.js";
export class Recorder{
  constructor(onChange){this.onChange=onChange;this.current=null;this.samples=0;this.timer=null;}
  start(name){if(this.current)throw new Error("Ja hi ha una captura activa.");this.current={id:crypto.randomUUID(),name:name.trim()||"Experiment sense nom",startedAt:Date.now(),endedAt:null,samples:[]};this.samples=0;this.timer=setInterval(()=>this.onChange({elapsed:Date.now()-this.current.startedAt,samples:this.samples}),500);this.onChange({elapsed:0,samples:0});}
  add(sample){if(!this.current)return;this.current.samples.push(sample);this.samples++;if(this.samples%5===0)this.onChange({elapsed:Date.now()-this.current.startedAt,samples:this.samples});}
  async stop(){if(!this.current)return null;clearInterval(this.timer);this.current.endedAt=Date.now();const done=this.current;this.current=null;await saveSession(done);this.onChange({elapsed:done.endedAt-done.startedAt,samples:done.samples.length,stopped:true});return done;}
  async list(){return getSessions();}
  async remove(id){return deleteSession(id);}
}
