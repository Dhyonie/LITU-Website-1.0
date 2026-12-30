// Older phones (iOS 15 and Android browsers of before mid-2022) do not know some of the units and selectors in the styles.
// This file is only loaded there: it reads the same styles, writes those parts in a way the phone understands, and leaves newer phones alone.
(()=>{
const root=document.documentElement,ok=t=>window.CSS&&CSS.supports(t),svh=ok('height:1svh'),clip=ok('overflow:clip'),has=ok('selector(:has(a))');
// one hundredth of the width and height of a scene
let W=0,H=0;const probe=document.createElement('div');probe.style.cssText='position:fixed;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
function size(){const w=root.clientWidth||innerWidth,h=svh&&probe.isConnected?probe.offsetHeight:innerHeight;if(!w||!h)return;if(svh||w!==W||h<H||h>H*1.25)H=h;W=w;root.style.setProperty('--cw',W/100+'px');root.style.setProperty('--ch',H/100+'px')}
if(svh)root.append(probe);size();addEventListener('resize',size);
const HAS=[['.o:has(:checked)','.o.h-on'],['.o:has(:focus-visible)','.o.h-key'],['.card:has([value=s]:checked)','.card.h-s'],['.card:has([value=d]:checked)','.card.h-d'],['.card:has(details[open])','.card.h-open'],['.pins:has([aria-expanded=true])','.pins.h-ex'],['.pin:has(#card:not([hidden]))','.pin.h-card']];
for(const l of [...document.querySelectorAll('link[rel=stylesheet][href^="assets/"]')]){
 const r=new XMLHttpRequest;r.open('GET',l.href,false);try{r.send()}catch(e){continue}if(r.status&&r.status!==200)continue;
 let t=r.responseText.replace(/container-type:size;?/g,'').replace(/(-?[\d.]+)cq([wh])/g,'calc($1*var(--c$2))').replace(/url\((?!["']?(?:data:|https?:|\/))(["']?)/g,'url($1assets/');
 if(!svh)t=t.replace(/(-?[\d.]+)[sd]vh/g,'calc($1*var(--ch))');
 if(!clip)t=t.replace(/overflow:clip/g,'overflow:hidden');
 if(!has)for(const[a,b]of HAS)t=t.split(a).join(b);
 const s=document.createElement('style');s.textContent=t;l.replaceWith(s)}
// the phone menu, where the browser has no dialog of its own (iOS 15.0 to 15.3)
if(!window.HTMLDialogElement){const s=document.createElement('style');s.textContent='dialog{display:none;position:fixed;inset:0;z-index:100}dialog[open]{display:block}';document.head.append(s);
 const P=Object.getPrototypeOf(document.createElement('dialog'));P.showModal=function(){this.setAttribute('open','')};P.close=function(){if(this.hasAttribute('open')){this.removeAttribute('open');this.dispatchEvent(new Event('close'))}};
 Object.defineProperty(P,'open',{configurable:true,get(){return this.hasAttribute('open')}});addEventListener('keydown',e=>{const d=document.querySelector('dialog[open]');if(e.key==='Escape'&&d)d.close()})}
// what :has() would see
if(!has){let key=false;const set=(e,c,v)=>e&&e.classList.toggle(c,!!v),each=(q,f)=>document.querySelectorAll(q).forEach(f);
 const sync=()=>{each('.o',o=>{set(o,'h-on',o.querySelector(':checked'));set(o,'h-key',key&&o.contains(document.activeElement))});
  each('.kit .card',c=>{const d=c.querySelector('[value=d]').checked;set(c,'h-d',d);set(c,'h-s',!d);set(c,'h-open',c.querySelector('details[open]'))});
  each('.pins',p=>set(p,'h-ex',p.querySelector('[aria-expanded=true]')));const c=document.getElementById('card');set(document.querySelector('.pin'),'h-card',c&&!c.hidden)};
 const soon=()=>setTimeout(sync);addEventListener('keydown',()=>{key=true;soon()});addEventListener('pointerdown',()=>{key=false},true);
 for(const e of['change','click','toggle','focusin','focusout'])document.addEventListener(e,soon,true);document.addEventListener('DOMContentLoaded',sync);new MutationObserver(soon).observe(root,{attributes:true,attributeFilter:['data-scene']})}
})();
