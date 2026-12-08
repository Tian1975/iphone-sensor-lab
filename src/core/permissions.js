export async function requestMotionPermission() {
  const targets = [window.DeviceMotionEvent, window.DeviceOrientationEvent].filter(Boolean);
  for (const target of targets) {
    if (typeof target.requestPermission === "function") {
      const result = await target.requestPermission();
      if (result !== "granted") throw new Error("Permís de moviment no concedit.");
    }
  }
  return targets.length > 0;
}
export async function requestMicrophone() {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("El navegador no ofereix accés al micròfon. Comprova HTTPS i compatibilitat.");
  return navigator.mediaDevices.getUserMedia({audio:true});
}
export function secureContextAvailable() {
  return window.isSecureContext || location.hostname === "localhost";
}
