import { requestMicrophone } from "../core/permissions.js";
export class AudioSensor {
  constructor(onData,onStatus,onSpectrum){this.onData=onData;this.onStatus=onStatus;this.onSpectrum=onSpectrum;this.stream=null;this.context=null;this.analyser=null;this.raf=null;this.active=false;}
  async start(){
    this.stream=await requestMicrophone();
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx) throw new Error("Web Audio API no disponible.");
    this.context=new Ctx();await this.context.resume();
    const source=this.context.createMediaStreamSource(this.stream);
    this.analyser=this.context.createAnalyser();this.analyser.fftSize=1024;source.connect(this.analyser);
    this.active=true;this.onStatus("Actiu");this.loop();
  }
  loop(){
    if(!this.active)return;
    const bins=new Uint8Array(this.analyser.frequencyBinCount);this.analyser.getByteFrequencyData(bins);
    let sum=0;for(const v of bins)sum+=v*v;
    const rms=Math.sqrt(sum/bins.length)/255;
    this.onData({type:"audio",timestamp:Date.now(),relativeLevel:rms,frequencyBins:Array.from(bins)});
    this.onSpectrum(bins);
    this.raf=requestAnimationFrame(()=>this.loop());
  }
  async stop(){
    this.active=false;if(this.raf)cancelAnimationFrame(this.raf);
    this.stream?.getTracks().forEach(t=>t.stop());
    if(this.context)await this.context.close();
    this.stream=null;this.context=null;this.onStatus("Aturat");
  }
}
