// LITU navigation bar. Load it before the page's own script: that script's EN / ES switch then also translates the menu.
(()=>{
const root=document.documentElement,body=document.body,page=body.dataset.page||'';
const own=!document.querySelector('.lang');if(!own)root.classList.add('haslang');
const home=page==='home'?'#home':'front-page.html';
const LINKS=[['home',home,'Home','Inicio'],['do','leave-it-to-us.html','What We Do','Qué Hacemos'],['kits',page==='home'?'#bundles':'front-page.html#bundles','Our Bundles','Nuestros Kits'],['contact','contact.html','Contact','Contacto']];
const nav=()=>LINKS.map(([k,h,e,s])=>`<a href="${h}" data-k="${k}" ${k===page?'aria-current="page"':''} data-es="${s}">${e}</a>`).join('');
const lang=own?'<div class="lang nav-lang" role="group" aria-label="Language" data-es-label="Idioma"><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="true">EN</button><button type="button" data-lang="es" lang="es" aria-label="Español" aria-pressed="false">ES</button></div>':'<div class="lang" role="group" aria-label="Language" data-es-label="Idioma"><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="true">EN</button><button type="button" data-lang="es" lang="es" aria-label="Español" aria-pressed="false">ES</button></div>';
const logo=`<img src="assets/${own?'litu-logo':'leave-it-to-us/logo'}.png" alt="" width="266" height="242">`;
const bar=document.createElement('header');bar.className='nbar soft';
bar.innerHTML=`${page==='do'?'':`<a class="nlogo fade" href="${home}" aria-label="LITU, home" data-es-label="LITU, inicio">${logo}</a>`}<nav class="fade" aria-label="Main" data-es-label="Principal">${nav()}</nav><div class="util"><button type="button" class="open fade" aria-haspopup="dialog" data-es="Menú">Menu</button>${own?lang:''}</div>`;
const menu=document.createElement('dialog');menu.className='nmenu';menu.setAttribute('aria-label','Menu');menu.dataset.esLabel='Menú';
menu.innerHTML=`<div class="base"></div><span class="nlogo">${logo}</span><nav class="soft" aria-label="Main" data-es-label="Principal">${nav()}</nav><div class="util soft"><button type="button" class="open" data-es="Cerrar">Close</button>${own?lang:''}</div>${own?'':lang}`;
body.prepend(bar);body.append(menu);
const $=(s,e)=>[...e.querySelectorAll(s)];
// every menu choice fades in: other pages through @view-transition in nav.css, places on this page through fade()
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function fade(change){const run=()=>{root.classList.add('cut');change()},done=()=>root.classList.remove('cut');
 if(!document.startViewTransition||calm.matches){run();setTimeout(done,60);return}
 document.startViewTransition(run).finished.finally(done)}
function here(k){if(menu.open)menu.close();if(window.toScene)toScene(k==='kits'?'bundles':'');else if(typeof show==='function'){show(0);lastY=0;scrollTo({top:0,behavior:'instant'})}else scrollTo({top:0,behavior:'instant'});reveal()}
for(const a of [...$('nav a',bar),...$('nav a',menu),...$('a.nlogo',bar)])a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 if(a.dataset.k!==page&&!a.getAttribute('href').startsWith('#'))return;e.preventDefault();fade(()=>here(a.dataset.k))});
addEventListener('pageshow',e=>{if(e.persisted&&menu.open)menu.close()});
bar.querySelector('.open').addEventListener('click',()=>{menu.showModal();menu.querySelector('.open').focus({focusVisible:false})});
menu.querySelector('.open').addEventListener('click',()=>menu.close());
const small=matchMedia('(max-aspect-ratio:1/1),(max-height:480px),(max-width:860px)');small.addEventListener('change',()=>{if(!small.matches&&menu.open)menu.close()});
// the first picture of the other pages is fetched early, so a page fades in with its picture and not with an empty wall
const FIRST={home:'home/welcome',do:'leave-it-to-us/s1',contact:'home/contact'},up=matchMedia('(max-aspect-ratio:1/1)').matches;
addEventListener('load',()=>setTimeout(()=>{for(const k in FIRST)if(k!==page)new Image().src=`assets/${FIRST[k]}${k==='do'?(up?'p':'w'):(up?'_p':'_w')}.webp`},900));
// away on the way down, back on the way up
let y0=scrollY,hold=performance.now()+600;const away=v=>bar.classList.toggle('away',v);
function reveal(){away(false);hold=performance.now()+500}
const track=document.getElementById('track');
if(track){   // one swipe is one slide here, so the slide number says which way you go
 let n=+root.dataset.scene||1;new MutationObserver(()=>{const m=+root.dataset.scene||1;if(m!==n){away(m>n&&performance.now()>hold);n=m}}).observe(root,{attributes:true,attributeFilter:['data-scene']})}
if(!track)addEventListener('scroll',()=>{const y=scrollY,d=y-y0;if(Math.abs(d)<6)return;y0=y;
 {bar.classList.toggle('over',y>innerHeight*.12);if(y<40)away(false);else if(performance.now()>hold)away(d>0)}},{passive:true});
if(!track)bar.classList.toggle('over',scrollY>innerHeight*.12);
})();
