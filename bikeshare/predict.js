'use strict';
function probability(model,inputs){
  const x=inputs.map(v=>Math.fround(v));
  let sum=0;
  for(const tree of model.trees){
    let node=tree[0];
    while(Array.isArray(node)){
      const [feature,split,left,right]=node;
      node=tree[x[feature]<=split?left:right];
    }
    sum+=node;
  }
  const p=sum/model.trees.length,k=model.knots,y=model.values;
  if(p<=k[0])return y[0];
  for(let i=1;i<k.length;i++){
    if(p<=k[i])return y[i-1]+(p-k[i-1])/(k[i]-k[i-1])*(y[i]-y[i-1]);
  }
  return y[y.length-1];
}
function stationInputs(s,neighbors,read){
  const v=read(s),r=s.report;
  if(v.bikes==null||!Number.isInteger(s.capacity)||s.capacity<=0||
     !Number.isInteger(r.num_docks_available)||r.num_docks_available<0||v.ebikes==null)return null;
  const counts=neighbors.map(o=>read(o).bikes).filter(n=>n!=null);
  return [v.bikes,r.num_docks_available,s.capacity,v.ebikes,v.bikes/s.capacity,
    neighbors.length,counts.length,counts.length?counts.reduce((x,y)=>x+y,0):-1,
    counts.length?counts.filter(n=>n===0).length:-1];
}
function nearby(s,all){
  const rad=Math.PI/180;
  return all.filter(o=>o.id!==s.id &&
    Math.sin((o.lat-s.lat)*rad/2)**2+Math.cos(o.lat*rad)*Math.cos(s.lat*rad)*
    Math.sin((o.lon-s.lon)*rad/2)**2<=Math.sin(500/(2*6371008.8))**2);
}
if(typeof module!=='undefined')module.exports={probability,stationInputs,nearby};
