// LITU navigation bar. Load it before the page's own script: that script's EN / ES switch then also translates the menu.
(()=>{
const root=document.documentElement,body=document.body;
const own=!document.querySelector('.lang');if(!own)root.classList.add('haslang');
const home='#home';
const LINKS=[['home',home,'Home','Inicio'],['do','#what-we-do','What We Do','Qué Hacemos'],['kits','#bundles','Our Bundles','Nuestros Kits'],['contact','#contact','Contact','Contacto']];
const nav=()=>LINKS.map(([k,h,e,s])=>`<a href="${h}" data-k="${k}" data-es="${s}">${e}</a>`).join('');
const lang=own?'<div class="lang nav-lang" role="group" aria-label="Language" data-es-label="Idioma"><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="true">EN</button><button type="button" data-lang="es" lang="es" aria-label="Español" aria-pressed="false">ES</button></div>':'<div class="lang" role="group" aria-label="Language" data-es-label="Idioma"><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="true">EN</button><button type="button" data-lang="es" lang="es" aria-label="Español" aria-pressed="false">ES</button></div>';
const logo=`<img src="assets/${own?'litu-logo':'leave-it-to-us/logo'}.png" alt="" width="266" height="242">`;
const bar=document.createElement('header');bar.className='nbar soft';
bar.innerHTML=`<a class="nlogo fade" data-k="home" href="${home}" aria-label="LITU, home" data-es-label="LITU, inicio">${logo}</a><nav class="fade" aria-label="Main" data-es-label="Principal"><i class="pill" aria-hidden="true"></i>${nav()}</nav><div class="util"><button type="button" class="open fade" aria-haspopup="dialog" data-es="Menú">Menu</button>${own?lang:''}</div>`;
const menu=document.createElement('dialog');menu.className='nmenu';menu.setAttribute('aria-label','Menu');menu.dataset.esLabel='Menú';
menu.innerHTML=`<div class="base"></div><span class="nlogo">${logo}</span><nav class="soft" aria-label="Main" data-es-label="Principal">${nav()}</nav><div class="util soft"><button type="button" class="open" data-es="Cerrar">Close</button>${own?lang:''}</div>${own?'':lang}`;
body.prepend(bar);body.append(menu);
const $=(s,e)=>[...e.querySelectorAll(s)];
// every menu choice fades in
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function fade(change){const run=()=>{root.classList.add('cut');change()},done=()=>root.classList.remove('cut');
 if(!document.startViewTransition||calm.matches){run();setTimeout(done,60);return}
 document.startViewTransition(run).finished.finally(done)}
function here(k){if(menu.open)menu.close();toScene(LINKS.find(l=>l[0]===k)[1].slice(1));reveal()}
for(const a of [...$('nav a',bar),...$('nav a',menu),...$('a.nlogo',bar)])a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();const k=a.dataset.k,to=k==='home'?location.pathname+location.search:a.getAttribute('href');if(root.dataset.part!==k)try{history.pushState(null,'',to)}catch(e){}fade(()=>here(k))});
// the menu always knows which part is on screen
function mark(){for(const a of [...$('nav a',bar),...$('nav a',menu)])if(a.dataset.k===root.dataset.part)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')}
// the pill sits around the word of the part you are in and glides along; scenes.js gives it the piece of wall behind it
const pill=$('.pill',bar)[0];let set=false;
function glide(){const a=$('nav a[aria-current]',bar)[0];if(!a||!a.offsetWidth){pill.classList.remove('in');set=false;return}
 if(!set)pill.style.transition='none';pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px';pill.classList.add('in');if(!set){void pill.offsetWidth;pill.style.transition='';set=true}}
new MutationObserver(()=>{mark();glide()}).observe(root,{attributes:true,attributeFilter:['data-part']});
const ro=new ResizeObserver(glide);$('nav a',bar).forEach(a=>ro.observe(a));ro.observe($('nav',bar)[0]);
addEventListener('pageshow',e=>{if(e.persisted&&menu.open)menu.close()});
bar.querySelector('.open').addEventListener('click',()=>{menu.showModal();menu.querySelector('.open').focus({focusVisible:false})});
menu.querySelector('.open').addEventListener('click',()=>menu.close());
const small=matchMedia('(max-aspect-ratio:1/1),(max-height:480px),(max-width:860px)');small.addEventListener('change',()=>{if(!small.matches&&menu.open)menu.close()});
addEventListener('popstate',()=>setTimeout(reveal));
// away on the way down, back on the way up
let hold=performance.now()+600;const away=v=>bar.classList.toggle('away',v);
function reveal(){away(false);hold=performance.now()+500}
// one touch of the scroll is one scene, so the scene number says which way you go; from Contact round to Home counts as arriving at the top
let n=+root.dataset.scene||1;new MutationObserver(()=>{const m=+root.dataset.scene||1;if(m!==n){away(m>n&&performance.now()>hold);n=m}}).observe(root,{attributes:true,attributeFilter:['data-scene']});
})();
