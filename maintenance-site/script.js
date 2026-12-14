const d=document,b=d.body,h=d.querySelector('header');
let y=0;
const sc=()=>{const c=scrollY,m=d.documentElement.scrollHeight-innerHeight;
h.classList.toggle('s',c>20);
h.classList.toggle('h',c>y&&c>260&&!h.classList.contains('open'));
h.style.setProperty('--p',m>0?c/m:0);y=c};
addEventListener('scroll',sc,{passive:true});sc();

d.querySelector('.bg').onclick=()=>{b.style.overflow=h.classList.toggle('open')?'hidden':''};

d.querySelectorAll('.tape').forEach(t=>{for(let i=1;i<40;i++){const s=d.createElement('span');s.style.left=i*60+6+'px';s.textContent=i;t.append(s)}});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
d.querySelectorAll('.rule').forEach(e=>io.observe(e));

d.querySelectorAll('a[href]').forEach(a=>a.addEventListener('click',e=>{
const u=new URL(a.href);
if(u.origin!==location.origin||u.pathname===location.pathname||a.target||e.metaKey||e.ctrlKey)return;
e.preventDefault();b.style.transition='opacity .3s';b.style.opacity=0;
setTimeout(()=>location.href=a.href,300)}));
addEventListener('pageshow',e=>{if(e.persisted){b.style.opacity=1;b.style.overflow=''}});

const yr=d.querySelector('.yr');if(yr)yr.textContent=new Date().getFullYear();

const f=d.querySelector('form');
if(f)f.addEventListener('submit',async e=>{
e.preventDefault();
const s=f.querySelector('.st'),btn=f.querySelector('button');
if(!f.checkValidity()){f.reportValidity();return}
btn.disabled=true;s.textContent='Sending...';
try{
const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
if(!r.ok)throw 0;
f.reset();s.textContent="Request sent. We'll reply within one working day."
}catch{s.textContent="That didn't send. Call or WhatsApp us instead."}
btn.disabled=false});
