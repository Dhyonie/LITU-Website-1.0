// Older phones (iOS 13 to 15 and Android browsers of before mid-2022) do not know some of the units, words and selectors in the styles.
// This file is only loaded there: it reads the same styles, writes those parts in a way the phone understands, and leaves newer phones alone.
(()=>{
const root=document.documentElement,ok=t=>window.CSS&&CSS.supports(t),svh=ok('height:1svh'),clip=ok('overflow:clip'),knows=q=>{try{document.createDocumentFragment().querySelector(q);return true}catch(e){return false}},has=knows(':has(a)');
// iOS 13 and older: a few names the scripts use
const mq=Object.getPrototypeOf(matchMedia('all'));if(!mq.addEventListener)mq.addEventListener=function(t,f){this.addListener(f)};
if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...n){while(this.firstChild)this.firstChild.remove();this.append(...n)};
// "a b" or "calc(1px + 2px) b" into its parts
const parts=v=>v.trim().match(/(?:[^\s(]*\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|[^\s(]+)+/g)||[v];
const isWord=knows(':is(a)')?'':knows(':matches(a)')?':matches(':':-webkit-any(',ring=knows(':focus-visible'),inset=ok('inset:0'),ratio=ok('aspect-ratio:1/1'),move=ok('translate:0 1px'),block=ok('margin-block:auto');
const flexgap=(()=>{const d=document.createElement('div');d.style.cssText='position:absolute;visibility:hidden;display:flex;flex-direction:column;row-gap:1px';d.append(document.createElement('i'),document.createElement('i'));root.append(d);const h=d.scrollHeight;d.remove();return h===1})();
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
 if(isWord)t=t.replace(/:is\(/g,isWord);
 if(!ring)t=t.replace(/:focus-visible/g,'.h-focus');
 if(!inset)t=t.replace(/([;{\s])inset:([^;}]+)/g,(m,p,v)=>{const a=parts(v),[x,y=x,z=x,w=y]=a;return`${p}top:${x};right:${y};bottom:${z};left:${w}`});
 if(!block)t=t.replace(/margin-block:([^;}]+)/g,(m,v)=>{const[x,y=x]=parts(v);return`margin-top:${x};margin-bottom:${y}`});
 if(!move)t=t.replace(/([;{\s])translate:([^;}]+)/g,(m,p,v)=>{const[x,y='0']=parts(v);return`${p}transform:translate(${x},${y})`}).replace(/([;{\s])scale:([^;}]+)/g,'$1transform:scale($2)');
 if(!flexgap)t=t.replace(/([;{\s])gap:([^;}]+)/g,(m,p,v)=>{const[y,x=y]=parts(v);return`${m};--gy:${y};--gx:${x}`});
 const s=document.createElement('style');s.textContent=t;l.replaceWith(s)}
const more=t=>{const s=document.createElement('style');s.textContent=t;document.head.append(s)};
if(!ratio)more('.stage{height:max(calc(56.25*var(--cw)),calc(100*var(--ch)))}@media (max-aspect-ratio:1/1){#home .stage,#contact .stage{height:max(calc(177.78*var(--cw)),calc(100*var(--ch)))}.kit .stage{height:calc(163.33*var(--cw))}}');
// before iOS 15 the line "See what's inside" cannot lay out its arrow by itself
if(!ratio)more('.in summary{display:block;position:relative;box-sizing:border-box;padding-top:12px;padding-right:34px}.in summary::after{position:absolute;right:8px;top:17px}@media (max-height:520px){.in summary{padding-top:9px}.in summary::after{top:14px}}');
// space between things in a row, where the browser cannot do that by itself
if(!flexgap)more('.btn>svg,.pin-b span>:first-child,.in li::before,.util>:not(:last-child),.nav-lang>:not(:last-child),.nbar nav>a:not(:last-child),.reach>:not(:last-child),.direct>:not(:last-child){margin-right:var(--gx)}.steps li>b{margin-bottom:var(--gy)}@media (max-aspect-ratio:1/1){.steps li>b{margin:0 var(--gx) 0 0}.reach>:not(:last-child){margin:0 0 var(--gy)}.direct>*{margin:0}}@media (max-aspect-ratio:1/1) and (max-height:520px){#contact .reach>:not(:last-child){margin:0 var(--gx) 0 0}}');
// pictures for browsers without webp (iOS 13, and Macs of before 2020)
const png=/^(?:box_hygiene|box_pool|p_bottles|p_bowl|p_d1|p_d2|p_d3|p_eggs|p_eggs2|p_fruit|p_greens|p_jars|p_lettuce|p_loaf1|p_loaf2|p_milk|p_mix|p_orange|p_pine|p_r1|p_r2|p_r3|p_r4|p_r5|s5p_0|s5p_1|s5p_2|s5p_3|s5w_0|s5w_1|s5w_2|s5w_3|s6p_car|s6w_car|w_bottles|w_bowl|w_d1|w_d2|w_d3|w_eggs|w_eggs2|w_fruit|w_greens|w_jars|w_lettuce|w_loaf1|w_loaf2|w_milk|w_mix|w_orange|w_pine|w_r1|w_r2|w_r3|w_r4|w_r5)$/;window.pic=u=>u;
{const t=new Image;t.onload=t.onerror=()=>{if(t.width===1)return;const re=/assets\/([\w-]+\/)([\w-]+?)(?:_hd)?\.webp/g,sw=window.pic=u=>u.replace(re,(m,d,n)=>`assets/old/${d}${n}.${png.test(n)?'png':'jpg'}`);
 const swap=()=>{for(const e of document.querySelectorAll('source[srcset],img')){for(const a of['srcset','src']){const v=e.getAttribute(a);if(v&&/webp/.test(v))e.setAttribute(a,sw(v))}}for(const s of document.querySelectorAll('style'))if(/\.webp/.test(s.textContent))s.textContent=sw(s.textContent);dispatchEvent(new Event('resize'))};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',swap);else swap()};t.src='data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA=='}
// the phone menu, where the browser has no dialog of its own (iOS 15.0 to 15.3)
if(!window.HTMLDialogElement){const s=document.createElement('style');s.textContent='dialog{display:none;position:fixed;top:0;right:0;bottom:0;left:0;z-index:100}dialog[open]{display:block}';document.head.append(s);
 const P=Object.getPrototypeOf(document.createElement('dialog'));P.showModal=function(){this.setAttribute('open','')};P.close=function(){if(this.hasAttribute('open')){this.removeAttribute('open');this.dispatchEvent(new Event('close'))}};
 Object.defineProperty(P,'open',{configurable:true,get(){return this.hasAttribute('open')}});addEventListener('keydown',e=>{const d=document.querySelector('dialog[open]');if(e.key==='Escape'&&d)d.close()})}
// what :has() would see
if(!has){let key=false;const set=(e,c,v)=>e&&e.classList.toggle(c,!!v),each=(q,f)=>document.querySelectorAll(q).forEach(f);
 const sync=()=>{each('.o',o=>{set(o,'h-on',o.querySelector(':checked'));set(o,'h-key',key&&o.contains(document.activeElement))});
  each('.kit .card',c=>{const d=c.querySelector('[value=d]').checked;set(c,'h-d',d);set(c,'h-s',!d);set(c,'h-open',c.querySelector('details[open]'))});
  each('.pins',p=>set(p,'h-ex',p.querySelector('[aria-expanded=true]')));const c=document.getElementById('card');set(document.querySelector('.pin'),'h-card',c&&!c.hidden)};
 const soon=()=>setTimeout(sync);addEventListener('keydown',()=>{key=true;soon()});addEventListener('pointerdown',()=>{key=false},true);
 if(!ring){more(':focus:not(.h-focus){outline:none}');document.addEventListener('focusin',e=>{if(key)e.target.classList.add('h-focus')});document.addEventListener('focusout',e=>e.target.classList.remove('h-focus'))}
 for(const e of['change','click','toggle','focusin','focusout'])document.addEventListener(e,soon,true);document.addEventListener('DOMContentLoaded',sync);new MutationObserver(soon).observe(root,{attributes:true,attributeFilter:['data-scene']})}
})();
