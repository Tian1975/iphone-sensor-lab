export class GPSSensor {
  constructor(onData,onStatus){this.onData=onData;this.onStatus=onStatus;this.watchId=null;}
  start(){
    if(!navigator.geolocation) throw new Error("Geolocalització no disponible.");
    this.watchId=navigator.geolocation.watchPosition(p=>{this.onStatus("Actiu");this.onData({type:"gps",timestamp:p.timestamp,latitude:p.coords.latitude,longitude:p.coords.longitude,accuracy:p.coords.accuracy,altitude:p.coords.altitude,speed:p.coords.speed,heading:p.coords.heading});},e=>this.onStatus(e.message),{enableHighAccuracy:true,maximumAge:1000,timeout:15000});
  }
  stop(){if(this.watchId!==null)navigator.geolocation.clearWatch(this.watchId);this.watchId=null;this.onStatus("Aturat");}
}
