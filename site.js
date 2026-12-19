{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const h=document.querySelector('header');
const onS=()=>h.classList.toggle('solid',scrollY>20);
addEventListener('scroll',onS,{passive:true});onS();
const b=document.querySelector('.burger');
b.addEventListener('click',()=>{const o=document.body.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const count=el=>{
  const end=+el.dataset.n,suf=el.dataset.s||'',t0=performance.now();
  if(R){el.textContent=end+suf;return}
  const f=t=>{const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*(1-(1-p)**3))+suf;if(p<1)requestAnimationFrame(f)};
  requestAnimationFrame(f);
};
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target);
}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const f=document.getElementById('f');
const q=new URLSearchParams(location.search).get('for'),sel=document.getElementById('s');
if(q&&sel&&[...sel.options].some(o=>o.value===q)){sel.value=q;setTimeout(()=>f.scrollIntoView({block:'start'}),50)}
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  const n=(v('n1')+' '+v('n2')).trim(),p=v('p'),ok=document.getElementById('ok');
  ok.style.display='block';
  if(!v('n1')||!p){ok.textContent='Please add your name and phone number so we can reach you.';document.getElementById(v('n1')?'p':'n1').focus();return}
  const txt=`Hello MPR Wellness,\n\nName: ${n}\nPhone: +91 ${p}\nOrganisation: ${v('o')||'-'}\nInterested in: ${sel.options[sel.selectedIndex].text}\n\n${v('m')}`;
  const url='https://wa.me/919911659057?text='+encodeURIComponent(txt);
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Open WhatsApp to send it';
  ok.textContent='Thank you, '+v('n1')+'. Your message is ready. ';ok.append(a,'.');
  try{window.open(url,'_blank','noopener')}catch(_){}
});
}
