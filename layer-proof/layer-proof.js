const tag='sealcurrent-layer-proof', initial=Object.freeze({"layers": 3}), duration=640, kind='layers';
const clamp=(n,min,max)=>Math.min(max,Math.max(min,Math.round(n)));
const span=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const lerp=(a,b,x)=>a+(b-a)*x;
const ease=t=>t*t*(3-2*t);
export class SealcurrentLayerProof extends HTMLElement{
 #state={...initial};#frame=0;#canvas;#root;#body;#output;#motion;#current;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
  this.#root.innerHTML=`<style>
  :host{display:block;color:#eee9d4;font:15px/1.45 system-ui,sans-serif}
  section{padding:clamp(16px,4vw,28px);border-radius:15px;border:1px solid #a495746b;background:linear-gradient(145deg,#394338,#202e2d 55%,#252d2d);box-shadow:0 17px 46px #1020286e,inset 0 0 0 4px #353a3189,inset 0 0 0 5px #c5ad7245}
  header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.2em 1em;color:#dfc794;font:700 12px ui-monospace,monospace;letter-spacing:.1em}output{color:#e8eed1;font-size:13px;letter-spacing:0}
  canvas{display:block;width:100%;height:auto;aspect-ratio:640/260;margin:12px auto 15px;border-radius:10px;background:#2a3732;border:1px solid #d3ba8c63;box-sizing:border-box}
  .controls{display:flex;align-items:end;flex-wrap:wrap;gap:7px 14px}
  label{font-weight:650;flex:1;min-width:min(100%,152px)}input[type=range]{display:block;width:100%;height:44px;margin:0;accent-color:#f1c378}input[type=checkbox]{accent-color:#dbbf81}
  select,button{min-height:44px;background:#4a4738;color:#ffebc4;border:1px solid #b8a279;border-radius:7px;padding:0 10px;font:inherit;cursor:pointer}
  select{display:block;margin-top:4px}button[aria-pressed=true]{background:#bd9662;color:#1d2825}button[aria-disabled=true]{opacity:.68;cursor:default}
  fieldset{padding:0;margin:0;border:0;width:100%;display:flex;gap:6px;flex-wrap:wrap}legend{font-weight:650;margin-bottom:5px}fieldset label{min-width:0;flex:0 1 auto;display:inline-flex;gap:4px;align-items:center;min-height:44px;padding:0 7px;border:1px solid #a99267;border-radius:6px;cursor:pointer}
  :is(button,input,select):focus-visible,label:has(:focus-visible){outline:2px solid white;outline-offset:3px}
  </style><section><header><span>SC / 04 · LAYER PROOF</span><output aria-live="polite"></output></header><canvas width="640" height="260" aria-hidden="true"></canvas><div class="controls"><fieldset><legend>Proof color blocks</legend><label><input type="checkbox" data-layer="1" checked>Celadon</label><label><input type="checkbox" data-layer="2" checked>Red clay</label><label><input type="checkbox" data-layer="4">Carbon</label></fieldset></div></section>`;
  this.#body=this.#root.querySelector('section');this.#output=this.#root.querySelector('output');this.#canvas=this.#root.querySelector('canvas');
  this.#body.addEventListener('input',e=>{
   if(e.target.dataset.key)this.#set({...this.#state,[e.target.dataset.key]:+e.target.value},true);
   if(e.target.dataset.layer)this.#set({...this.#state,layers:this.#state.layers^+e.target.dataset.layer},true);
  });
  this.#body.addEventListener('change',e=>{if(e.target.hasAttribute('data-material'))this.#set({material:e.target.value},true);});
  this.#body.addEventListener('click',e=>{
   const press=e.target.closest('button'); if(!press)return;
   if(press.hasAttribute('data-gate'))this.#set({open:!this.#state.open},true);
   if(press.hasAttribute('data-stamp'))this.#set({count:this.#state.count+1},true);
   if(press.hasAttribute('data-clear'))this.#set({count:0},true);
   if(press.hasAttribute('data-next'))this.#set({value:this.#state.value+20},true);
   if(press.hasAttribute('data-back'))this.#set({value:this.#state.value-20},true);
   if(press.hasAttribute('data-center'))this.#set({yaw:0,pitch:0},true);
  });
 }
 connectedCallback(){
  for(const key in initial){
   if(key==='open'){this.#state.open=this.hasAttribute('open')||this.#state.open;continue;}
   const attr=key==='material'?'value':key;
   if(this.hasAttribute(attr))this.#state[key]=this.#normalized(key,this.getAttribute(attr),this.#state[key]);
  }
  this.#sync();this.#paint(this.#state,this.#state,1);
 }
 disconnectedCallback(){cancelAnimationFrame(this.#frame);this.#frame=0;}
 get value(){return kind==='angles'?{...this.#state}:this.#state[kind];}
 set value(raw){this.#set(kind==='angles'?raw:{[kind]:raw},false);}
 get open(){return Boolean(this.#state.open);}
 set open(raw){if(kind==='open')this.#set({open:Boolean(raw)},false);}
 #normalized(key,raw,old){
  if(key==='open')return Boolean(raw);
  if(key==='material')return ['mulberry','bamboo','silk'].includes(raw)?raw:old;
  if(!Number.isFinite(Number(raw)))return old;
  if(key==='layers')return clamp(Number(raw),0,7);
  if(key==='count')return clamp(Number(raw),0,4);
  if(key==='yaw'||key==='pitch')return clamp(Number(raw),-24,24);
  if(tag.endsWith('traverse'))return clamp(Number(raw)/20,0,5)*20;
  return clamp(Number(raw),0,100);
 }
 #set(next,user){
  if(!next||typeof next!=='object')return;
  const prior=this.#state, state={...prior};
  for(const [key,raw] of Object.entries(next)){if(key in initial)state[key]=this.#normalized(key,raw,state[key]);}
  if(Object.keys(state).every(k=>prior[k]===state[k]))return;
  this.#state=state;this.#sync();cancelAnimationFrame(this.#frame);this.#frame=0;
  if(this.isConnected){
   if(!user||this.#motion.matches)this.#paint(state,state,1);
   else {
    const start=performance.now(), from=this.#current??prior;
    const tick=now=>{
     const elapsed=this.#motion.matches?1:Math.min(1,(now-start)/duration);
     this.#paint(from,state,elapsed);
     this.#frame=elapsed<1?requestAnimationFrame(tick):0;
    };
    this.#frame=requestAnimationFrame(tick);
   }
  }
  if(user)this.dispatchEvent(new CustomEvent('sealcurrent-change',{detail:{...state},bubbles:true,composed:true}));
 }
 #sync(){
  const s=this.#state;
  this.#output.value=kind==='count'?s.count+' of 4 impressions':kind==='layers'?[1,2,4].filter(b=>s.layers&b).length+' active blocks':kind==='angles'?'Turn '+s.yaw+'° / tilt '+s.pitch+'°':kind==='material'?({mulberry:'Mulberry pulp',bamboo:'Bamboo pulp',silk:'Plain silk'})[s.material]:kind==='open'?(s.open?'Gate open':'Gate sealed'):s.value+'%';
  for(const input of this.#root.querySelectorAll('[data-key]')){
   const key=input.dataset.key;input.value=String(s[key]);input.setAttribute('aria-valuetext',s[key]+(kind==='angles'?' degrees':' percent'));
  }
  for(const input of this.#root.querySelectorAll('[data-layer]'))input.checked=Boolean(s.layers&+input.dataset.layer);
  const select=this.#root.querySelector('select');if(select)select.value=s.material;
  const gate=this.#root.querySelector('[data-gate]');if(gate)gate.setAttribute('aria-pressed',String(s.open));
  for(const [selector,disabled] of [['[data-stamp]',s.count===4],['[data-clear]',s.count===0],['[data-next]',s.value===100],['[data-back]',s.value===0]]){
   const button=this.#root.querySelector(selector);if(button)button.setAttribute('aria-disabled',String(disabled));
  }
 }
 #paint(a,b,t){
  const c=this.#canvas.getContext('2d');if(!c)return;
  this.#current=t>=1?b:Object.fromEntries(Object.keys(a).map(k=>[k,(k==='value'||k==='yaw'||k==='pitch')?lerp(a[k],b[k],ease(t)):t<.46?a[k]:b[k]]));
  const gradient=(ca,cb,x,y,u,v)=>{const g=c.createLinearGradient(x,y,u,v);g.addColorStop(0,ca);g.addColorStop(1,cb);return g;};
  const wash=(ca,cb)=>{c.fillStyle=gradient(ca,cb,50,0,590,253);c.fillRect(0,0,640,260);};
  const panel=(x,y,w,h,fill,edge,r=7)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=1.4;c.stroke();};
  const ellipse=(x,y,rx,ry,fill)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();};
  const path=p=>{c.beginPath();c.moveTo(...p[0]);for(const v of p.slice(1))c.lineTo(...v);};
  const line=(p,color,width)=>{path(p);c.strokeStyle=color;c.lineWidth=width;c.stroke();};
  const poly=(p,fill)=>{path(p);c.closePath();c.fillStyle=fill;c.fill();};
  const grain=(x,y,w,h)=>{for(let i=0;i<155;i++){const a=x+(i*541%997)/997*w,b=y+(i*i*81+i*171)%977/977*h;line([[a,b],[a+2+i%6,b-1+(i%4)*.38]],i%2?'#664c391e':'#fff0c947',.64);}};
  c.globalAlpha=1;c.globalCompositeOperation='source-over';c.lineJoin='round';c.lineCap='round';
  
wash('#34504a','#182d30');panel(51,24,538,210,'#edd6ac','#9b7b59',13);grain(66,43,510,173);
const colors=['#4c8474','#b3534b','#382b3b'];
c.globalCompositeOperation='multiply';
for(let j=0;j<3;j++){
 const bit=1<<j,v=lerp((a.layers&bit)?1:0,(b.layers&bit)?1:0,ease(span(t,j*.075,1)));
 if(v<.001)continue;c.globalAlpha=.94*v;c.save();c.translate((1-v)*(34-23*j),(1-v)*(-21+20*j));
 if(j===0){for(let i=0;i<4;i++){const x=110+i*66,y=183-i*17;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+21,y-72,x+85,y-83,x+110,y-39);c.bezierCurveTo(x+60,y-4,x+19,y+14,x,y);c.fillStyle=colors[j];c.fill();}}
 if(j===1){for(let i=0;i<7;i++){c.save();c.translate(364,120);c.rotate(i*Math.PI*2/7);ellipse(0,-22,14,34,colors[j]);c.restore();}ellipse(364,120,12,12,'#e3b277');}
 if(j===2){line([[110,190],[239,157],[420,70],[508,49]],colors[j],4.4);for(let i=0;i<13;i++)ellipse(130+i*29,176-i*9,2.4,2,colors[j]);}
 c.restore();
}
c.globalAlpha=1;c.globalCompositeOperation='source-over';for(let j=0;j<3;j++)ellipse(540,160+j*17,5,5,b.layers&(1<<j)?colors[j]:'#c6b490');

 }
}
if(!customElements.get(tag))customElements.define(tag,SealcurrentLayerProof);
