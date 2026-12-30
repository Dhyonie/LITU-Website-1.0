// LITU: the whole site as one scroll. One touch of the scroll is one scene: Home, What We Do, the bundles, Contact, and round to Home again
(()=>{
const root=document.documentElement,$=(s,e=document)=>[...e.querySelectorAll(s)],track=document.getElementById('track'),L=$('.layer',track),N=L.length;
const upright=matchMedia('(max-aspect-ratio:1/1)'),STEP=700,NEAR=6,GAP=420;
let shown=0,last=0,q=0,lastY=0,down=false,idle=0,timer=0,dir=1;
const MAP=L.findIndex(l=>l.querySelector('.pins'));
// pictures arrive in the order you will meet them: this scene and the next two at once, the rest one scene at a time
let loaded=false;const fetched=new Set;
const pics=l=>Promise.all($('.stage img,.wst img',l).filter(m=>m.closest('.stage,.wst').offsetWidth).map(m=>{m.loading='eager';return m.decode?m.decode().catch(()=>{}):0}));
function warm(){if(!loaded)return;for(const d of[0,1,2,-1]){const l=L[(shown+d+N)%N];if(!fetched.has(l)){fetched.add(l);pics(l)}}}
async function all(){loaded=true;fetched.clear();warm();for(let d=0;d<N;d++){const l=L[(shown+d)%N];fetched.add(l);await pics(l)}}
if(document.readyState==='complete')setTimeout(all);else addEventListener('load',all);upright.addEventListener('change',all);
const down_=$('.down')[0],part=n=>L[n].dataset.part;
const zone=()=>L[0].offsetHeight,pos=()=>-track.getBoundingClientRect().top;
function show(n){shown=n;last=performance.now();L.forEach((l,i)=>{if(i!==n&&i!==n-1)l.classList.remove('still');l.classList.toggle('on',i<=n);l.classList.toggle('show',i===n||i===n-1);l.inert=i!==n;if(i!==n)$('details[open]',l).forEach(d=>{d.open=false})});root.dataset.scene=n+1;if(root.dataset.part!==part(n)){root.dataset.part=part(n);address()}if(part(n)!=='do'||n!==MAP)shut();label();warm();moving()}
// the address follows the part you are in, so a reload or a shared link opens there
const HASH={home:'',do:'#what-we-do',kits:'#bundles',contact:'#contact'};let ready=false;
function address(){if(!ready||location.hash===HASH[root.dataset.part])return;try{history.replaceState(null,'',HASH[root.dataset.part]||location.pathname+location.search)}catch(e){}}
function want(y,d){const z=zone();return Math.max(0,Math.min(N,d>0?Math.ceil((y-NEAR)/z):Math.floor((y+NEAR)/z)))}
function tick(){q=0;if(held()){lastY=shown*zone();const g=lastY-pos();if(Math.abs(g)>1)scrollBy({top:g,behavior:'instant'});return}const y=pos();if(Math.abs(y-lastY)>.5){dir=y>lastY?1:-1;lastY=y}
 const w=want(y,dir);if(w===shown)return;const wait=STEP-(performance.now()-last);
 if(wait>0){clearTimeout(timer);timer=setTimeout(ask,wait+10);return}if(w>shown&&shown===N-1)round();else if(w<N)show(shown+(w>shown?1:-1))}
const ask=()=>{if(!q)q=requestAnimationFrame(tick)};
// scroll snapping: at rest the page always lines up with the scene on screen
function settle(){if(down)return;clearTimeout(timer);const y=pos(),t=shown*zone();if(y<0&&shown===0)return;if(Math.abs(y-t)>1){lastY=t;scrollBy({top:t-y,behavior:'instant'})}}
const rest=()=>{clearTimeout(idle);idle=setTimeout(settle,160)};
addEventListener('scroll',()=>{ask();rest()},{passive:true});
addEventListener('touchstart',()=>{down=true},{passive:true});for(const e of['touchend','touchcancel'])addEventListener(e,ev=>{down=ev.touches.length>0;rest()},{passive:true});
function jump(n){show(n);lastY=n*zone();scrollBy({top:lastY-pos(),behavior:'instant'})}
let next=0;function go(d){const n=shown+d;if(n<0||looping)return;const wait=GAP-(performance.now()-last);clearTimeout(next);if(wait>0){next=setTimeout(()=>go(d),wait);return}if(n>=N)round();else jump(n)}
// after Contact one more touch opens Home over it, with the same movement; then the page is quietly back at its top
let looping=false,hold=0,lastWheel=0;const held=()=>looping||performance.now()<hold;
function round(){if(looping)return;looping=true;clearTimeout(timer);const h=L[0],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;h.classList.add('over');void h.offsetWidth;h.classList.add('open');last=performance.now();moving();
 setTimeout(()=>{root.classList.add('cut');show(0);lastY=0;scrollBy({top:-pos(),behavior:'instant'});h.classList.remove('over','open');void h.offsetWidth;looping=false;hold=performance.now()+260;setTimeout(()=>root.classList.remove('cut'),60)},calm?0:780)}
// what is left of a hard flick does not run on into the next scene
addEventListener('wheel',e=>{const t=performance.now();if(held()){if(e.cancelable)e.preventDefault();if(!looping&&t-lastWheel<220&&t<last+2600)hold=t+220}lastWheel=t},{passive:false});
// the chevrons: the same step as one touch of the scroll, down or up
down_.addEventListener('click',()=>go(1));$('.up')[0].addEventListener('click',()=>go(-1));
function label(){const end=shown===N-1,es=root.lang==='es';down_.setAttribute('aria-label',end?(es?'Volver al inicio':'Back to Home'):(es?'Siguiente sección':'Next section'))}
// chosen from the menu: the scene is simply there (the menu fades it in), without the wipe and the sliding box of the scroll
function place(n){jump(n);L[n].classList.add('still')}
const find=id=>L.findIndex(l=>l.id===(id==='bundles'?'weather':id));window.toScene=id=>place(Math.max(0,find(id)));
for(const a of $('.go'))a.addEventListener('click',e=>{e.preventDefault();go(1)});
addEventListener('pagereveal',e=>{if(e.viewTransition)L[shown].classList.add('still')});
// finger: one swipe is one scene; an opened price card that is taller than its space scrolls by itself
let sw=null;const zoomed=()=>window.visualViewport&&visualViewport.scale>1.05,own=t=>{const c=t.closest&&t.closest('.card');return c&&c.scrollHeight>c.clientHeight+2};
document.addEventListener('touchstart',e=>{const t=e.touches[0];sw=e.touches.length===1&&!zoomed()&&track.contains(e.target)&&!own(e.target)?{x:t.clientX,y:t.clientY,done:false}:null},{passive:true});
document.addEventListener('touchmove',e=>{if(!sw||e.touches.length>1){sw=null;return}if(e.cancelable)e.preventDefault();if(sw.done)return;
 const t=e.touches[0],dy=sw.y-t.clientY,dx=sw.x-t.clientX;if(Math.abs(dy)<22||Math.abs(dy)<Math.abs(dx))return;sw.done=true;go(dy>0?1:-1)},{passive:false});
document.addEventListener('touchend',()=>{sw=null},{passive:true});
const WALL=l=>P(/return|pool/.test(l.id)?'assets/home/contact_w_c.webp':l.dataset.pic?`assets/${l.dataset.pic}_w_c.webp`:`assets/leave-it-to-us/${l.classList.contains('s1')?'s1w_c':l.className.match(/\bs\d/)[0]+'w_h'}.webp`),pill=$('.nbar .pill')[0];
function paint(){if(!pill||!pill.offsetWidth)return;const l=L[shown],st=$('.stage,.wst.w',l)[0],u=WALL(l);if(!st||!have(u)){pill.style.backgroundImage='';return}const b=st.getBoundingClientRect(),r=pill.getBoundingClientRect();Object.assign(pill.style,{backgroundImage:`url(${u})`,backgroundSize:`${b.width}px ${b.height}px`,backgroundPosition:`${b.left-r.left}px ${b.top-r.top}px`})}
// texture mapping: each headline carries the piece of wall that is behind it, and follows it while the picture moves
const got={},P=u=>window.pic?pic(u):u;function have(u){if(!(u in got)){got[u]=false;const i=new Image;i.onload=()=>{got[u]=true;light()};i.src=u}return got[u]}
function light(){paint();const k=upright.matches?'p':'w';for(const l of L){if(!l.matches('.show,.over')&&root.classList.contains('js'))continue;const st=$('.stage,.wst.'+k,l)[0];if(!st)continue;const b=st.getBoundingClientRect();
 for(const e of $('[data-map],.lit',l)){const u=P(e.dataset.map?`assets/${l.dataset.pic}_${k}_${e.dataset.map}.webp`:`assets/${e.dataset[k]}.webp`);if(!have(u)){e.classList.remove('ok');e.style.backgroundImage='';continue}
  const r=e.getBoundingClientRect();e.classList.add('ok');Object.assign(e.style,{backgroundImage:`url(${u})`,backgroundSize:`${b.width}px ${b.height}px`,backgroundPosition:`${b.left-r.left}px ${b.top-r.top}px`})}}}
let until=0,run=0;function follow(){light();run=performance.now()<until?requestAnimationFrame(follow):0}
function moving(){until=performance.now()+2500;if(!run)run=requestAnimationFrame(follow)}
addEventListener('resize',()=>{light();lastY=shown*zone();scrollBy({top:lastY-pos(),behavior:'instant'})});document.addEventListener('transitionend',e=>{if(e.target.matches('.stage,.wst'))light()});
document.fonts&&document.fonts.ready.then(light);
// the order button always says what you chose: kit, size, price and language
function kits(){const es=root.lang==='es';$('.kit').forEach(s=>{const d=$('[value=d]',s)[0].checked,n=es?s.dataset.kes:s.dataset.en,p=s.dataset.p.split(',')[+d],z=d?'Deluxe':es?'Estándar':'Standard';
 $('.order',s)[0].href='https://wa.me/2975695090?text='+encodeURIComponent(es?`¡Hola LITU! Quisiera pedir el ${n} (${z}, $${p}).`:`Hi LITU! I'd like to order the ${n} (${z}, $${p}).`);
 const t=`${n} ${z}, $${p}`,o=$('.sum',s)[0];if(o.textContent!==t)o.textContent=t})}
document.addEventListener('change',e=>{if(e.target.matches('.kit input'))kits()});
// island map in What We Do: a tap opens a short explanation
const card=document.getElementById('card'),pins=$('.pin-b'),cards=pins.map(b=>[b,b.dataset.h,b.dataset.t,b.dataset.esH,b.dataset.esT]);
function shut(){card.hidden=true;pins.forEach(b=>b.setAttribute('aria-expanded','false'))}
pins.forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';shut();if(open)return;b.setAttribute('aria-expanded','true');card.replaceChildren();card.style.setProperty('--c',getComputedStyle(b).getPropertyValue('--c'));const t=document.createElement('b');t.textContent=b.dataset.h;card.append(t,b.dataset.t);card.hidden=false;card.style.animation='none';void card.offsetWidth;card.style.animation=''}));
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
// EN / ES: every text keeps both versions; the choice is shared by all pages
const texts=$('[data-es]').map(e=>[e,e.innerHTML,e.dataset.es]),names=$('[data-es-label]').map(e=>[e,e.getAttribute('aria-label'),e.dataset.esLabel]),langs=$('.lang button'),title=[document.title,document.body.dataset.esTitle];
function speak(l){const es=l==='es',open=pins.find(b=>b.getAttribute('aria-expanded')==='true');shut();cards.forEach(([b,h,t,eh,et])=>{b.dataset.h=es?eh:h;b.dataset.t=es?et:t});root.lang=es?'es':'en';texts.forEach(([e,a,b])=>{e.innerHTML=es?b:a});names.forEach(([e,a,b])=>e.setAttribute('aria-label',es?b:a));langs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===root.lang));kits();document.title=title[+es];label();if(open)open.click();light()}
langs.forEach(b=>b.addEventListener('click',()=>{speak(b.dataset.lang);try{localStorage.setItem('litu-lang',root.lang)}catch(e){}}));
let l=location.hash==='#es'?'es':location.hash==='#en'?'en':'';if(!l)try{l=localStorage.getItem('litu-lang')}catch(e){}if(l==='es')speak('es');else kits();
const at=()=>{const i=find(location.hash.slice(1));if(i<1)return false;if(part(i)!==part(shown)||location.hash!==HASH[part(i)]){root.classList.add('cut');place(i);setTimeout(()=>root.classList.remove('cut'),60)}return true};
show(Math.min(N-1,want(pos(),1)));at();ready=true;last=0;addEventListener('hashchange',()=>{if(!at()&&!location.hash)place(0)});
})();
