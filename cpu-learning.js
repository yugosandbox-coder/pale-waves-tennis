/* PALE WAVES TENNIS — match-local learning. No browser storage or future input. */
(function(root){'use strict';
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), progress=n=>clamp((n-4)/16), weight=age=>Math.pow(.5,Math.max(0,age)/10);
 const third=(v)=>Math.min(2,Math.max(0,Math.floor(v*3)));
 function zone(x,z,hw,hl=(window.__TN&&window.__TN.HLc)||11.89){return third((x+hw)/(2*hw))+3*third(Math.abs(z)/hl);}
 function serveZone(x){return third(Math.abs(x)/4.11);}
 function create(){const players=new Map();let closed=false;
  function get(p){if(closed)return null;if(!players.has(p))players.set(p,{rally:[],serve:[],defense:[],rallyCount:0,serveCount:0});return players.get(p);}
  function observe(p,kind,first,hw,hl){const a=get(p);if(!a)return null;const serve=kind==='serve',valid=!!first?.valid,key=serve?'serve':'rally',counter=key+'Count';if(!serve||valid)a[counter]++;const r={n:a[counter],valid,zone:first?(serve?serveZone(first.x):zone(first.x,first.z,hw,hl)):null,x:first?.x??null,z:first?.z??null};a[key].push(r);return r;}
  function invalidate(p,kind,r){if(!r||!r.valid)return;const a=get(p);if(!a)return;if(kind==='serve'){a.serveCount--;for(const x of a.serve)if(x!==r&&x.n>r.n)x.n--;}r.valid=false;}
  function defense(p,z,v){const a=get(p);if(!a||!Number.isInteger(z)||z<0||z>8)return;a.defense.push({n:a.rallyCount,zone:z,value:clamp(v)});}
  function tendency(p,kind='rally'){const a=get(p);if(!a)return {n:0,progress:0,x:0,z:0,freq:[0,0,0]};const serve=kind==='serve',n=a[kind+'Count'],bins=Array(serve?3:9).fill(0);let total=0;for(const r of a[kind])if(r.valid&&r.zone!=null){const w=weight(n-r.n);bins[r.zone]+=w;total+=w;}const freq=[0,0,0];let x=0,z=0;if(total)bins.forEach((v,i)=>{const f=v/total;freq[i%3]+=f;x+=(i%3-1)*f;if(!serve)z+=(Math.floor(i/3)-1)*f;});return {n,progress:progress(n),x,z,freq};}
  function weakness(p,z){const a=get(p);if(!a)return 0;const list=a.defense.filter(r=>r.zone===z);if(list.length<3)return 0;let total=0,sum=0;for(const r of list){const w=weight(a.rallyCount-r.n);total+=w;sum+=r.value*w;}return total?sum/total*progress(a.rallyCount):0;}
  function offset(ps,role,kind='rally',box=1){if(!ps.length)return [0,0];let x=0,z=0;for(const p of ps){const t=tendency(p,kind),m=kind==='serve'?1:role==='f'?.5:1;x+=t.x*t.progress*m*(kind==='serve'?box:1);z+=t.z*t.progress*m;}return [x/ps.length,kind==='serve'?0:z/ps.length];}
  function poachChance(ps,col){if(!ps.length)return 0;let chance=0;for(const p of ps){const t=tendency(p),f=t.freq[col];chance+=.4*t.progress*clamp((f-.7)/.3);}return chance/ps.length;}
  function clear(){players.clear();closed=true;}
  function hasWeakness(p){const a=get(p);return !!a&&progress(a.rallyCount)>0&&Array.from({length:9},(_,i)=>i).some(i=>weakness(p,i)>0);}
  return {observe,invalidate,defense,tendency,weakness,hasWeakness,offset,poachChance,clear,inspect:p=>players.get(p),size:()=>players.size};
 }
 const api={create,zone,serveZone,progress,weight};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PWCpuLearning=api;
})(typeof globalThis==='object'?globalThis:this);
