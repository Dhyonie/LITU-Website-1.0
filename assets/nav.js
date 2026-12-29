// LITU navigation bar. Load it before the page's own script: that script's EN / ES switch then also translates the menu.
(()=>{
const root=document.documentElement,body=document.body,page=body.dataset.page||'';
const own=!document.querySelector('.lang');if(!own)root.classList.add('haslang');
const home=page==='home'?'#home':'front-page.html';
const LINKS=[['home',home,'Home','Inicio'],['do','leave-it-to-us.html','What We Do','Qué Hacemos'],['kits',page==='home'?'#bundles':'front-page.html#bundles','Our Bundles','Nuestros Kits'],['contact','index.html#contact','Contact','Contacto']];
const PIC={do:'kitchen',kits:'kits',contact:'contact'};   // Home needs no preview, and neither does the page you are on
const nav=()=>LINKS.map(([k,h,e,s])=>`<a href="${h}" data-k="${k}" ${k===page?'aria-current="page"':''} data-es="${s}">${e}</a>`).join('');
const lang=own?'<div class="lang nav-lang" role="group" aria-label="Language" data-es-label="Idioma"><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="true">EN</button><button type="button" data-lang="es" lang="es" aria-label="Español" aria-pressed="false">ES</button></div>':'<div class="lang" role="group" aria-label="Language" data-es-label="Idioma"><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="true">EN</button><button type="button" data-lang="es" lang="es" aria-label="Español" aria-pressed="false">ES</button></div>';
const logo=`<img src="assets/${own?'litu-logo':'leave-it-to-us/logo'}.png" alt="" width="266" height="242">`,scene=l=>`<div class="nscene" aria-hidden="true">${l?`<span class="nlogo">${logo}</span>`:''}</div>`;
const bar=document.createElement('header');bar.className='nbar soft';
bar.innerHTML=`${page==='do'?'':`<a class="nlogo fade" href="${home}" aria-label="LITU, home" data-es-label="LITU, inicio">${logo}</a>`}<nav class="fade" aria-label="Main" data-es-label="Principal">${nav()}</nav><div class="util"><button type="button" class="open fade" aria-haspopup="dialog" data-es="Menú">Menu</button>${own?lang:''}</div>`;
const menu=document.createElement('dialog');menu.className='nmenu';menu.setAttribute('aria-label','Menu');menu.dataset.esLabel='Menú';
menu.innerHTML=`<div class="base"></div>${scene()}<span class="nlogo">${logo}</span><nav class="soft" aria-label="Main" data-es-label="Principal">${nav()}</nav><div class="util soft"><button type="button" class="open" data-es="Cerrar">Close</button>${own?lang:''}</div>${own?'':lang}`;
const holder=document.createElement('div');holder.innerHTML=scene(true);const over=holder.firstChild;
body.prepend(bar);body.append(over,menu);
const $=(s,e)=>[...e.querySelectorAll(s)];
const sets=[{box:over,links:$('nav a',bar)},{box:menu.querySelector('.nscene'),links:$('nav a',menu)}];
const fill=s=>{if(s.full)return;s.full=true;for(const k in PIC){if(k===page&&page==='do')continue;const d=document.createElement('div'),[, ,e,es]=LINKS.find(l=>l[0]===k);d.className='npic';d.dataset.n=k;
 d.innerHTML=`<picture><source media="(max-aspect-ratio:1/1)" srcset="assets/home/${PIC[k]}_p.webp"><img src="assets/home/${PIC[k]}_w.webp" alt="" fetchpriority="low"></picture><b></b>`;d.name_=[e,es];s.box.prepend(d)}};
let off=0,going=0;
function show(s,a){clearTimeout(off);fill(s);const k=a&&a.dataset.k,p=k&&s.box.querySelector(`[data-n="${k}"]`);
 if(p){p.querySelector('b').textContent=p.name_[root.lang==='es'?1:0];$('.npic',s.box).forEach(x=>x.classList.toggle('on',x===p))}
 s.box.classList.toggle('on',!!p);s.links.forEach(x=>x.classList.toggle('lit',x===a));if(s===sets[0]){bar.classList.toggle('seen',!!p);root.classList.toggle('peek',!!p)}}
const HOLD=650;
for(const s of sets)for(const a of s.links){
 a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(off);off=setTimeout(()=>show(s,a),90)}});   // passing by does nothing; resting on a word does
 a.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!going){clearTimeout(off);off=setTimeout(()=>show(s,null),140)}});
 a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))show(s,a)});a.addEventListener('blur',()=>{if(!going)show(s,null)});
 let touch=false;a.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse';if(touch)fill(s)});
 // finger: the scene shows for a moment, then the page opens
 a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const here=a.getAttribute('href').startsWith('#')||a.dataset.k===page,has=!!PIC[a.dataset.k]&&!(page==='do'&&a.dataset.k==='do');
  const open=()=>{going=0;if(here){if(menu.open)menu.close();const t=document.querySelector(a.getAttribute('href').replace(/^[^#]*/,'')||'body');if(a.dataset.k==='kits'&&t){t.scrollIntoView({behavior:'instant'});history.replaceState(null,'','#bundles')}else scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});show(s,null);reveal()}else location.href=a.href};
  if(!touch&&!here)return;e.preventDefault();clearTimeout(going);if(touch&&has){show(s,a);going=setTimeout(open,HOLD)}else open()})}
const rest=()=>{clearTimeout(going);going=0;sets.forEach(s=>show(s,null))};
menu.addEventListener('close',()=>{clearTimeout(going);going=0;show(sets[1],null)});addEventListener('pageshow',e=>{if(e.persisted){rest();if(menu.open)menu.close()}});
bar.querySelector('.open').addEventListener('click',()=>{fill(sets[1]);menu.showModal();menu.querySelector('.open').focus({focusVisible:false})});
menu.querySelector('.open').addEventListener('click',()=>menu.close());
const small=matchMedia('(max-aspect-ratio:1/1),(max-height:480px),(max-width:860px)');small.addEventListener('change',()=>{if(!small.matches&&menu.open)menu.close()});
addEventListener('load',()=>{if(matchMedia('(hover:hover)').matches&&!small.matches)setTimeout(()=>fill(sets[0]),600)});
// away on the way down, back on the way up
let y0=scrollY,hold=0;const away=v=>bar.classList.toggle('away',v);
function reveal(){away(false);hold=performance.now()+500}
const track=document.getElementById('track');
if(track){   // one swipe is one slide here, so the slide number says which way you go
 let n=+root.dataset.scene||1;new MutationObserver(()=>{const m=+root.dataset.scene||1;if(m!==n){away(m>n);n=m}}).observe(root,{attributes:true,attributeFilter:['data-scene']})}
addEventListener('scroll',()=>{const y=scrollY,d=y-y0;if(Math.abs(d)<6)return;y0=y;
 if(track){if(track.getBoundingClientRect().bottom<innerHeight-12)away(d>0)}
 else{bar.classList.toggle('over',y>innerHeight*.12);if(y<40)away(false);else if(performance.now()>hold)away(d>0)}},{passive:true});
if(!track)bar.classList.toggle('over',scrollY>innerHeight*.12);
})();
