const EMAIL='hussainwork25@gmail.com';
// Contact form: paste your free access key from https://web3forms.com (sign up with the email that should receive messages).
const W3F_KEY='8fa22115-a0f8-40fe-9032-58c4dc109bd0';

const P=[
  {
    id:'mzg-connect',
    t:'MZG Connect',
    st:'A local business discovery platform for Muzaffargarh',
    c:'website',
    cl:'Web Development',
    cli:'MZG Connect',
    r:'Design & Development',
    y:'2026',
    img:'mzg-hero',
    gallery:['mzg-hero','mzg-businesses'],
    alt:'Home page of MZG Connect, a local business discovery website',
    s:'A city-focused directory that brings local shops, food spots, studios and services together in one place, helping people discover businesses and contact them directly.',
    ch:'Local businesses often rely on word of mouth and have limited online visibility. Customers also need a simple way to discover nearby businesses and understand what they offer.',
    so:'Created a searchable, category-based showcase for local businesses, with individual business information, photos, timings, reviews and direct WhatsApp contact.',
    shots:['Home page','Businesses directory'],
    stack:['Responsive web design','Business directory','Category browsing','WhatsApp contact'],
    url:'https://muhammadhussain25.github.io/MZGConnect/',
    facts:[['Businesses','7'],['Categories','3'],['Location','Muzaffargarh']]
  },
  {
    id:'flavor-bazzar',
    t:'Flavor Bazzar',
    st:'A restaurant website with a WhatsApp ordering experience',
    c:'website',
    cl:'Web Development',
    cli:'Flavor Bazzar',
    r:'Design & Development',
    y:'2026',
    img:'flavor-hero',
    gallery:['flavor-hero','flavor-menu'],
    alt:'Home page of the Flavor Bazzar restaurant website',
    s:'A restaurant website for a Muzaffargarh food spot, presenting its menu, opening hours, location and delivery information while making it easy for customers to build an order and send it through WhatsApp.',
    ch:'Customers need to find menu information, understand delivery availability and place an order without a complicated checkout process.',
    so:'Built a restaurant-focused experience with menu browsing and search, an order summary, WhatsApp order handoff, opening-hour information and location details.',
    shots:['Home page','Menu with prices'],
    stack:['Responsive restaurant website','Menu browsing','Order summary','WhatsApp integration'],
    url:'https://muhammadhussain25.github.io/FlavorBazzar/',
    facts:[['Opening hours','12 PM–2 AM'],['Delivery','Within 3 km'],['Ordering','WhatsApp']]
  }
];

const F=[['all','All Projects'],['website','Websites']];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// theme
const root=document.documentElement,tb=$('#theme');
const setTheme=t=>{root.dataset.theme=t;tb.textContent=t==='dark'?'☀':'☾';try{localStorage.setItem('theme',t)}catch(e){}};
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
setTheme(saved||'dark');tb.onclick=()=>setTheme(root.dataset.theme==='dark'?'light':'dark');
// menu
$('#menu').onclick=e=>{const o=$('#links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
// work grid
let filter='all';
function render(){
 $('#tabs').innerHTML=F.map(([k,l])=>`<button role="tab" aria-selected="${k===filter}" class="${k===filter?'on':''}" data-f="${k}">${l}</button>`).join('');
 $('#grid').innerHTML=P.filter(p=>filter==='all'||p.c===filter).map(p=>`
 <article class="pj" data-id="${p.id}">
   <button type="button" class="project-preview" data-id="${p.id}" aria-label="View details of ${esc(p.t)}">
     <img src="images/${p.img}.jpg" alt="${esc(p.alt)}" loading="lazy">
     <span class="preview-link">View details</span>
   </button>
   <div class="bd">
     <div class="meta"><span><b>${p.cl}</b> · ${p.y}</span><button type="button" class="text-link" data-id="${p.id}">View details ↗</button></div>
     <h3>${p.t}</h3><p>${p.s}</p>
   </div>
 </article>`).join('');
}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-f]');if(b){filter=b.dataset.f;render()}};
$('#grid').onclick=e=>{const b=e.target.closest('[data-id]');if(b)openProject(P.find(p=>p.id===b.dataset.id))};
render();
// modals
const modal=$('#modal'),drawer=$('#drawer');
function show(el){el.hidden=false;document.body.style.overflow='hidden'}
function hide(el){el.hidden=true;document.body.style.overflow=''}
function openProject(p){
 $('#panel').innerHTML=`<button class="icon close" data-close aria-label="Close">✕</button>
 <div class="gallery"><img id="gmain" src="images/${p.gallery[0]}.jpg" alt="${esc(p.alt)}">
   <div class="thumbs">${p.gallery.map((g,i)=>`<button type="button" class="${i?'':'on'}" data-g="${g}" aria-label="Show ${esc(p.shots[i])}"><img src="images/${g}.jpg" alt=""><span>${esc(p.shots[i])}</span></button>`).join('')}</div></div>
 <div class="pb"><p class="muted sm">${p.cl} · ${p.cli} · ${p.y}</p><h2>${p.t}</h2><p class="eyebrow">${p.st}</p>
 <div class="row top"><a class="btn accent sm" href="${p.url}" target="_blank" rel="noopener noreferrer">Open Site ↗</a><button class="btn outline sm" id="sim">Discuss a Similar Project</button></div>
 <p class="muted" style="margin-top:18px">${p.s}</p>
 <div class="stats">${p.facts.map(([l,v])=>`<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
 <div class="cols"><div><h3>The Challenge</h3><p class="muted">${p.ch}</p></div><div><h3>What I Built</h3><p class="muted">${p.so}</p></div></div>
 <p class="sm muted" style="margin-top:20px">Focus: <b style="color:var(--fg)">${p.stack.join(' · ')}</b></p></div>`;
 $('.thumbs').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;$('#gmain').src=`images/${b.dataset.g}.jpg`;$$('.thumbs button').forEach(x=>x.classList.toggle('on',x===b))};
 show(modal);$('#panel').scrollTop=0;$('#sim').onclick=()=>{hide(modal);openContact(`Hi Hussain, I saw ${p.t} and would like to discuss a similar website project.`)};
}
function openContact(msg){if(msg)$('#form2').message.value=msg;show(drawer)}
$$('[data-contact]').forEach(b=>b.onclick=()=>openContact());
[modal,drawer].forEach(m=>m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close]'))hide(m)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hide(modal);hide(drawer)}});
// forms: send through Web3Forms (works on GitHub Pages, no backend). Falls back to the visitor's email app if no key is set.
function wire(f){const er=f.querySelector('.err'),btn=f.querySelector('button[type=submit]'),label=btn.textContent;
 const fail=t=>{er.textContent=t;er.classList.remove('ok');er.hidden=false};
 f.addEventListener('submit',async e=>{e.preventDefault();
 const n=f.elements.name.value.trim(),m=f.elements.email.value.trim(),t=f.elements.message.value.trim();
 if(!n||!m||!t)return fail('Please enter your name, email address, and a short note.');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m))return fail('Please provide a valid email address.');
 if(f.elements.botcheck&&f.elements.botcheck.checked)return;
 er.hidden=true;
 if(W3F_KEY.startsWith('YOUR_')){location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Project Inquiry from '+n)}&body=${encodeURIComponent(t+'\n\n— '+n+' ('+m+')')}`;return}
 btn.disabled=true;btn.textContent='Sending…';
 try{
  const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
   body:JSON.stringify({access_key:W3F_KEY,subject:'Portfolio inquiry from '+n,from_name:n,name:n,email:m,message:t})});
  const d=await r.json();
  if(d.success){f.reset();er.textContent='Thanks! Your message is on its way. I will reply within 24 hours.';er.classList.add('ok');er.hidden=false}
  else fail('Could not send your message. Please try again or email '+EMAIL+'.');
 }catch(_){fail('Network problem. Please try again or email '+EMAIL+'.')}
 btn.disabled=false;btn.textContent=label;
 })}
wire($('#form'));wire($('#form2'));
$$('.chips [data-t]').forEach(b=>b.onclick=()=>$('#form').message.value=b.dataset.t);
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(EMAIL);e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy',2000)}catch(_){}};
