// LITU scenes: one touch of the scroll is one scene (the same way the What We Do page works)
(()=>{
const root=document.documentElement,$=(s,e=document)=>[...e.querySelectorAll(s)],track=document.getElementById('track'),L=$('.layer',track),N=L.length;
const upright=matchMedia('(max-aspect-ratio:1/1)'),STEP=700,NEAR=6,GAP=420;
let shown=0,last=0,q=0,lastY=0,down=false,idle=0,timer=0,dir=1;
const zone=()=>L[0].offsetHeight,pos=()=>-track.getBoundingClientRect().top;
function show(n){shown=n;last=performance.now();L.forEach((l,i)=>{if(i!==n&&i!==n-1)l.classList.remove('still');l.classList.toggle('on',i<=n);l.classList.toggle('show',i===n||i===n-1);l.inert=i!==n;if(i!==n)$('details[open]',l).forEach(d=>{d.open=false})});root.dataset.scene=n+1;moving()}
function want(y,d){const z=zone();return Math.max(0,Math.min(N-1,d>0?Math.ceil((y-NEAR)/z):Math.floor((y+NEAR)/z)))}
function tick(){q=0;const y=pos();if(Math.abs(y-lastY)>.5){dir=y>lastY?1:-1;lastY=y}
 const w=want(y,dir);if(w===shown)return;const wait=STEP-(performance.now()-last);
 if(wait>0){clearTimeout(timer);timer=setTimeout(ask,wait+10);return}show(shown+(w>shown?1:-1))}
const ask=()=>{if(!q)q=requestAnimationFrame(tick)};
// scroll snapping: at rest the page always lines up with the scene on screen
function settle(){if(down)return;clearTimeout(timer);const y=pos(),t=shown*zone();if(y<0&&shown===0)return;if(Math.abs(y-t)>1){lastY=t;scrollBy({top:t-y,behavior:'instant'})}}
const rest=()=>{clearTimeout(idle);idle=setTimeout(settle,160)};
addEventListener('scroll',()=>{ask();rest()},{passive:true});
addEventListener('touchstart',()=>{down=true},{passive:true});for(const e of['touchend','touchcancel'])addEventListener(e,ev=>{down=ev.touches.length>0;rest()},{passive:true});
function jump(n){show(n);lastY=n*zone();scrollBy({top:lastY-pos(),behavior:'instant'})}
let next=0;function go(d){const n=shown+d;if(n<0||n>=N)return;const wait=GAP-(performance.now()-last);clearTimeout(next);if(wait>0){next=setTimeout(()=>go(d),wait);return}jump(n)}
// chosen from the menu: the scene is simply there (the menu fades it in), without the wipe and the sliding box of the scroll
function place(n){jump(n);L[n].classList.add('still')}
window.toScene=id=>place(Math.max(0,L.findIndex(l=>l.id===(id==='bundles'?'weather':id))));
addEventListener('pagereveal',e=>{if(e.viewTransition)L[shown].classList.add('still')});
// finger: one swipe is one scene; an opened price card that is taller than its space scrolls by itself
let sw=null;const zoomed=()=>window.visualViewport&&visualViewport.scale>1.05,own=t=>{const c=t.closest&&t.closest('.card');return c&&c.scrollHeight>c.clientHeight+2};
document.addEventListener('touchstart',e=>{const t=e.touches[0];sw=e.touches.length===1&&!zoomed()&&track.contains(e.target)&&!own(e.target)?{x:t.clientX,y:t.clientY,done:false}:null},{passive:true});
document.addEventListener('touchmove',e=>{if(!sw||e.touches.length>1){sw=null;return}if(e.cancelable)e.preventDefault();if(sw.done)return;
 const t=e.touches[0],dy=sw.y-t.clientY,dx=sw.x-t.clientX;if(Math.abs(dy)<22||Math.abs(dy)<Math.abs(dx))return;sw.done=true;go(dy>0?1:-1)},{passive:false});
document.addEventListener('touchend',()=>{sw=null},{passive:true});
// texture mapping: each headline carries the piece of wall that is behind it, and follows it while the picture moves
const got={};function have(u){if(!(u in got)){got[u]=false;const i=new Image;i.onload=()=>{got[u]=true;light()};i.src=u}return got[u]}
function light(){for(const l of L){if(!l.classList.contains('show')&&root.classList.contains('js'))continue;const st=$('.stage',l)[0];if(!st)continue;const b=st.getBoundingClientRect(),k=upright.matches?'p':'w';
 for(const e of $('[data-map]',l)){const u=`assets/${l.dataset.pic}_${k}_${e.dataset.map}.webp`;if(!have(u)){e.classList.remove('ok');e.style.backgroundImage='';continue}
  const r=e.getBoundingClientRect();e.classList.add('ok');Object.assign(e.style,{backgroundImage:`url(${u})`,backgroundSize:`${b.width}px ${b.height}px`,backgroundPosition:`${b.left-r.left}px ${b.top-r.top}px`})}}}
let until=0,run=0;function follow(){light();run=performance.now()<until?requestAnimationFrame(follow):0}
function moving(){until=performance.now()+2500;if(!run)run=requestAnimationFrame(follow)}
addEventListener('resize',()=>{light();lastY=shown*zone();scrollBy({top:lastY-pos(),behavior:'instant'})});document.addEventListener('transitionend',e=>{if(e.target.classList.contains('stage'))light()});
document.fonts&&document.fonts.ready.then(light);
// the order button always says what you chose: kit, size, price and language
function kits(){const es=root.lang==='es';$('.kit').forEach(s=>{const d=$('[value=d]',s)[0].checked,n=es?s.dataset.kes:s.dataset.en,p=s.dataset.p.split(',')[+d],z=d?'Deluxe':es?'Estándar':'Standard';
 $('.order',s)[0].href='https://wa.me/2975695090?text='+encodeURIComponent(es?`¡Hola LITU! Quisiera pedir el ${n} (${z}, $${p}).`:`Hi LITU! I'd like to order the ${n} (${z}, $${p}).`);
 const t=`${n} ${z}, $${p}`,o=$('.sum',s)[0];if(o.textContent!==t)o.textContent=t})}
document.addEventListener('change',e=>{if(e.target.matches('.kit input'))kits()});
// EN / ES: every text keeps both versions; the choice is shared by all pages
const texts=$('[data-es]').map(e=>[e,e.innerHTML,e.dataset.es]),names=$('[data-es-label]').map(e=>[e,e.getAttribute('aria-label'),e.dataset.esLabel]),langs=$('.lang button'),title=[document.title,document.body.dataset.esTitle];
function speak(l){const es=l==='es';root.lang=es?'es':'en';texts.forEach(([e,a,b])=>{e.innerHTML=es?b:a});names.forEach(([e,a,b])=>e.setAttribute('aria-label',es?b:a));langs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===root.lang));kits();document.title=title[+es];light()}
langs.forEach(b=>b.addEventListener('click',()=>{speak(b.dataset.lang);try{localStorage.setItem('litu-lang',root.lang)}catch(e){}}));
let l=location.hash==='#es'?'es':location.hash==='#en'?'en':'';if(!l)try{l=localStorage.getItem('litu-lang')}catch(e){}if(l==='es')speak('es');else kits();
const at=()=>{const h=location.hash.slice(1),i=h==='bundles'?1:L.findIndex(x=>x.id===h);if(h&&i>0){root.classList.add('cut');place(i);setTimeout(()=>root.classList.remove('cut'),60)}return i>0};
if(!at())show(want(pos(),1));last=0;addEventListener('hashchange',at);
requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('in')));
const warm=()=>$('.stage img').forEach(m=>{m.loading='eager';m.decode&&m.decode().catch(()=>{})});if(document.readyState==='complete')warm();else addEventListener('load',warm);upright.addEventListener('change',warm);
})();
