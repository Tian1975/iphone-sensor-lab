import test from "node:test";
import assert from "node:assert/strict";

function normalizeSample(input){
  return {type:String(input.type),timestamp:Number(input.timestamp),x:Number.isFinite(input.x)?input.x:null};
}
test("normalitza una mostra de moviment vàlida",()=>{
  const result=normalizeSample({type:"motion",timestamp:1234,x:1.25});
  assert.deepEqual(result,{type:"motion",timestamp:1234,x:1.25});
});
test("converteix valors no numèrics a null",()=>{
  const result=normalizeSample({type:"motion",timestamp:1234,x:"no-data"});
  assert.equal(result.x,null);
});
test("el tipus es conserva com a text",()=>{
  assert.equal(normalizeSample({type:"gps",timestamp:1}).type,"gps");
});
