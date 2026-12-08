import { requestMotionPermission } from "../core/permissions.js";
export class MotionSensor {
  constructor(onData, onStatus) { this.onData=onData; this.onStatus=onStatus; this.active=false; this.handler=this.handle.bind(this); }
  async start() {
    await requestMotionPermission();
    if (!("DeviceMotionEvent" in window)) throw new Error("DeviceMotion no està disponible en aquest navegador.");
    window.addEventListener("devicemotion",this.handler);
    this.active=true; this.onStatus("Actiu");
  }
  handle(e) {
    const a=e.accelerationIncludingGravity || e.acceleration || {};
    const r=e.rotationRate || {};
    this.onData({type:"motion",timestamp:Date.now(),x:a.x??null,y:a.y??null,z:a.z??null,alpha:r.alpha??null,beta:r.beta??null,gamma:r.gamma??null});
  }
  stop(){window.removeEventListener("devicemotion",this.handler);this.active=false;this.onStatus("Aturat");}
}
