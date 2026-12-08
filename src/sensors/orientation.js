import { requestMotionPermission } from "../core/permissions.js";
export class OrientationSensor {
  constructor(onData,onStatus){this.onData=onData;this.onStatus=onStatus;this.handler=this.handle.bind(this);this.active=false;}
  async start(){
    await requestMotionPermission();
    if(!("DeviceOrientationEvent" in window)) throw new Error("DeviceOrientation no està disponible.");
    window.addEventListener("deviceorientation",this.handler,true);this.active=true;this.onStatus("Actiu");
  }
  handle(e){
    this.onData({type:"orientation",timestamp:Date.now(),alpha:e.alpha??null,beta:e.beta??null,gamma:e.gamma??null,absolute:e.absolute??false,webkitCompassHeading:e.webkitCompassHeading??null});
  }
  stop(){window.removeEventListener("deviceorientation",this.handler,true);this.active=false;this.onStatus("Aturat");}
}
