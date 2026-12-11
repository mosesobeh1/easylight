(function(){
const C=window.EASYLIGHT||{};
if(window.lucide)lucide.createIcons();
document.getElementById('yr').textContent=new Date().getFullYear();
const b=document.querySelector('.burger'),m=document.querySelector('.menu'),hd=document.querySelector('header');
const setMenu=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o);b.innerHTML='<i data-lucide="'+(o?'x':'menu')+'" class="i"></i>';window.lucide&&lucide.createIcons()};
b&&b.addEventListener('click',()=>setMenu(!m.classList.contains('open')));
m&&m.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
matchMedia('(min-width:861px)').addEventListener('change',e=>e.matches&&setMenu(false));
// Page transition: curtain lifts on load, drops before internal navigation
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pt=document.createElement('div');pt.className='pt';pt.innerHTML='<img src="/assets/img/logo.png" alt="">';document.body.appendChild(pt);
const lift=()=>setTimeout(()=>pt.classList.add('out'),250);
document.readyState==='complete'?lift():addEventListener('load',lift);
addEventListener('pageshow',e=>{if(e.persisted)pt.classList.add('out')});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||rm||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname||/^#/.test(a.getAttribute('href')))return;
 e.preventDefault();pt.style.transition='none';pt.classList.remove('out');pt.style.transform='translateY(100%)';void pt.offsetHeight;pt.style.transition='';pt.style.transform='';setTimeout(()=>location.href=a.href,650)});
// Scroll effects: progress bar, header shadow, gentle parallax
const pr=document.createElement('div');pr.className='prog';document.body.appendChild(pr);
document.querySelectorAll('.hero2 .pic img').forEach(el=>el.dataset.par=1);
let tick=false;const onS=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;pr.style.transform='scaleX('+(h>0?y/h:0)+')';hd.classList.toggle('scrolled',y>10);
 if(!rm)document.querySelectorAll('[data-par]').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.style.transform='translateY('+((r.top+r.height/2-innerHeight/2)*-.06).toFixed(1)+'px) scale(1.1)'});tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
// Preview/hash routing: replay curtain on view change
addEventListener('hashchange',()=>{if(rm)return;pt.style.transition='none';pt.classList.remove('out');pt.style.transform='translateY(100%)';void pt.offsetHeight;pt.style.transition='';pt.style.transform='';setTimeout(()=>{pt.classList.add('out');pt.style.transform=''},550)});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
// Auto-assign reveal variants: headings fade up, copy slides from the left, images from the right, cards stagger
document.querySelectorAll('.hero .g>:first-child,.svc .si').forEach(el=>el.classList.add('rv','l'));
document.querySelectorAll('.hero .g>img,.svc>img,.tri>img,.mosaic>img,.list>.rows').forEach(el=>el.classList.add('rv','r'));
document.querySelectorAll('.cta,.hero>.wrap>h1,.mega').forEach(el=>el.classList.add('rv','z'));
document.querySelectorAll('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));
 el.style.transitionDelay=Math.min(sib.indexOf(el),5)*90+'ms';io.observe(el)});
const show=(f,t,ok)=>{const s=f.querySelector('.msg');s.textContent=t;s.className='msg show note';s.style.borderLeftColor=ok?'#6fdc8c':'#ff7b7b'};
const data=f=>{const d={};new FormData(f).forEach((v,k)=>{if(!(v instanceof File))d[k]=d[k]?d[k]+', '+v:v});return d};
// Contact form
const cf=document.getElementById('contact-form');
cf&&cf.addEventListener('submit',async e=>{e.preventDefault();
 if(!C.contactEndpoint)return show(cf,'Online form is not connected yet. Please message us on Instagram @'+C.instagram+'.',false);
 try{const r=await fetch(C.contactEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data(cf))});
 if(!r.ok)throw 0;cf.reset();show(cf,'Thank you. Your enquiry has been sent.',true)}catch{show(cf,'Sending failed. Please try Instagram @'+C.instagram+'.',false)}});
// AI Lighting Designer wizard
const w=document.getElementById('wizard');
if(w){const fs=[...w.querySelectorAll('fieldset')],bar=[...document.querySelectorAll('.steps i')],pv=document.getElementById('prev'),fi=document.getElementById('photos');
 let s=0,files=[];const go=n=>{s=n;fs.forEach((f,i)=>f.hidden=i!==n);bar.forEach((x,i)=>x.classList.toggle('on',i<=n));
 w.querySelector('.back').style.visibility=n?'visible':'hidden';w.querySelector('.next').hidden=n===fs.length-1;w.querySelector('.send').hidden=n!==fs.length-1;scrollTo({top:w.offsetTop-90,behavior:'smooth'})};
 const draw=()=>{pv.innerHTML='';files.forEach((f,i)=>{const d=document.createElement('div');d.innerHTML='<img alt="Uploaded space photo '+(i+1)+'"><button type="button" aria-label="Remove photo">×</button>';
  d.querySelector('img').src=URL.createObjectURL(f);d.querySelector('button').onclick=()=>{files.splice(i,1);draw()};pv.appendChild(d)})};
 fi.addEventListener('change',()=>{const err=document.getElementById('uerr');err.textContent='';
  [...fi.files].forEach(f=>{if(!/^image\/(jpeg|png|webp)$/.test(f.type))err.textContent='Only JPG, PNG or WebP allowed.';
  else if(f.size>8*1048576)err.textContent='Each photo must be under 8 MB.';else if(files.length<6)files.push(f)});fi.value='';draw()});
 w.querySelector('.next').onclick=()=>{if(s===1&&!files.length)return document.getElementById('uerr').textContent='Please add at least one photo.';
  const r=fs[s].querySelector('[required]');if(r&&!r.value)return r.reportValidity();go(s+1)};
 w.querySelector('.back').onclick=()=>go(s-1);
 w.addEventListener('submit',async e=>{e.preventDefault();
  if(!C.aiEndpoint)return show(w,'The AI Lighting Designer is not connected yet. The owner must deploy the Supabase Edge Function and set aiEndpoint in js/config.js (see README). No concepts have been generated.',false);
  const fd=new FormData(w);files.forEach(f=>fd.append('photos',f));show(w,'Sending your brief for analysis…',true);
  try{const r=await fetch(C.aiEndpoint,{method:'POST',body:fd});if(!r.ok)throw 0;show(w,'Brief received. Your concepts will appear here once the server returns them.',true)}catch{show(w,'The design service did not respond. Please try again later.',false)}});
 go(0)}
// WhatsApp links
document.querySelectorAll('[data-wa]').forEach(a=>{if(C.whatsappNumber)a.href='https://wa.me/'+C.whatsappNumber;else a.hidden=true});
})();
