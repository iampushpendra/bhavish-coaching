const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.library-item').forEach(item=>item.hidden=!(f==='all'||item.dataset.category===f));}));
const form=document.querySelector('[data-contact-form]');
if(form){
  const topic=new URLSearchParams(location.search).get('topic');
  const sel=form.querySelector('select[name="interest"]');
  if(topic&&sel){const w=topic.toLowerCase().split(/\s+/)[0];const o=[...sel.options].find(o=>o.text.toLowerCase().includes(w));if(o)sel.value=o.value;}
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const note=form.querySelector('.form-note');const btn=form.querySelector('button[type="submit"]');
    const data=new FormData(form);data.append('_subject','Website enquiry — '+(data.get('interest')||'General'));
    btn.disabled=true;note.textContent='Sending…';
    try{
      const r=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
      if(!r.ok)throw new Error(r.status);
      form.reset();note.textContent='Thank you. Your message has been sent — Bhavish will reply by email.';
    }catch(err){
      const mail=document.querySelector('.footer-social a[href^="mailto:"]');note.textContent='Sorry, the message could not be sent. Please email us directly'+(mail?' at ':'.');if(mail)note.append(mail.cloneNode(true));;
    }finally{btn.disabled=false;}
  });
}
