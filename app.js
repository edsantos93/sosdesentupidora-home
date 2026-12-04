const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.querySelector('.sr-only').textContent='Abrir menu';nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.querySelector('.sr-only').textContent=open?'Fechar menu':'Abrir menu';nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});

const attend=document.querySelector('#attend-dialog');
const privacy=document.querySelector('#privacy-dialog');
const form=document.querySelector('#attend-form');
let lastTrigger;
function openAttend({service,city,trigger}={}){
  if(service)form.elements.service.value=service;
  if(city)form.elements.city.value=city;
  lastTrigger=trigger;closeMenu();attend.showModal();
}
document.querySelectorAll('[data-attend]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();openAttend({service:link.dataset.service,city:link.dataset.city,trigger:link});}));
document.querySelector('#quick-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);openAttend({service:data.get('service'),city:data.get('city'),trigger:e.currentTarget.querySelector('button')});});
form.addEventListener('submit',e=>{
  e.preventDefault();const data=new FormData(form);
  const text=`Olá, SOS Desentupidora! Preciso de atendimento. Serviço: ${data.get('service')}. Cidade: ${data.get('city')}. Ambiente: ${data.get('environment')}. Vim pela proposta de nova home.`;
  window.open(`https://wa.me/5551992416666?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer');
});
document.querySelector('#privacy-open').addEventListener('click',e=>{lastTrigger=e.currentTarget;privacy.showModal();});
[attend,privacy].forEach(dialog=>{
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
  dialog.addEventListener('close',()=>lastTrigger?.focus());
});
