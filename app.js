const sections=[...document.querySelectorAll('.page')], links=[...document.querySelectorAll('header nav a')];
const mobile=matchMedia('(max-width:960px)');
const headerEl=document.querySelector('header');
const menuBtn=document.querySelector('.menu-toggle');
if(menuBtn && headerEl){
  menuBtn.addEventListener('click',()=>{
    const open=headerEl.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded',String(open));
  });
}
links.forEach(a=>a.addEventListener('click',e=>{
  if(headerEl){headerEl.classList.remove('menu-open');if(menuBtn)menuBtn.setAttribute('aria-expanded','false');}
  if((mobile.matches || document.body.dataset.page==='home') && !['tax','premium'].includes(document.body.dataset.page) && a.dataset.section){
    const target=document.getElementById(a.dataset.section);
    if(target && (document.body.dataset.page==='home' || (mobile.matches && !['tax','premium'].includes(a.dataset.section)))){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth'});
      history.replaceState(null,'','#'+a.dataset.section);
    }
  }
}));
function highlight(){let active='';for(const section of sections){if(section.getBoundingClientRect().top<=180 && section.getBoundingClientRect().bottom>180)active=section.id;}links.forEach(a=>a.dataset.section===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));}
let ticking=false;addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{highlight();ticking=false});ticking=true;}},{passive:true});addEventListener('resize',highlight);addEventListener('load',()=>{if(location.hash){let target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView()}highlight()});highlight();
const floorNames=['B1F','1F','2F','3F','4F','5F','6F','7F','8F','9F','10F','11F'],tabs=document.querySelector('.floor-tabs'),floorImage=document.querySelector('#floor-image');
if(tabs && floorImage){
  floorNames.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(i===0));b.addEventListener('click',()=>{tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));floorImage.src='assets/floor_'+String(i+1).padStart(2,'0')+'.jpg';floorImage.alt='뉴브 클라우드힐스 '+name+' 층별 도면'});tabs.append(b)});
}
const form=document.querySelector('#visit-form'),status=document.querySelector('#status'),submit=form&&form.querySelector('.submit');
if(form && status && submit){
  form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);if(data.get('_honey'))return;submit.disabled=true;status.textContent='예약 요청을 전송하고 있습니다.';const body=Object.fromEntries(data);delete body._honey;body._subject='뉴브 클라우드힐스 방문상담 신청';body._template='table';try{const response=await fetch('https://formsubmit.co/ajax/kts641@hanmail.net',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body)});const result=await response.json();if(!response.ok||!(result.success===true||result.success==='true'))throw Error();status.textContent='예약 요청이 전송되었습니다. 방문 일정은 담당자의 확인 연락 후 확정됩니다.';form.reset()}catch{status.textContent='전송을 확인하지 못했습니다. 중복 신청 전 전화 010-4870-0646으로 접수 여부를 확인해 주세요.'}finally{submit.disabled=false}});
}
const quickContact=document.querySelector('[data-quick-contact]');
if(quickContact){
  quickContact.addEventListener('click',e=>{if((mobile.matches || document.body.dataset.page==='home') && !['tax','premium'].includes(document.body.dataset.page)){e.preventDefault();const c=document.getElementById('contact');if(c){c.scrollIntoView({behavior:'smooth'});history.replaceState(null,'','#contact')}}});
}
const quickTop=document.querySelector('[data-quick-top]');
if(quickTop){quickTop.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});}
document.querySelectorAll('.willow-cta[href^="#"], .willow-scroll[href^="#"]').forEach(el=>{
  el.addEventListener('click',e=>{
    const target=document.querySelector(el.getAttribute('href'));
    if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'});}
  });
});
const floorDialog=document.querySelector('.floor-dialog'),floorDialogImage=document.querySelector('#floor-dialog-image');
function openPlanZoom(src,alt){if(!floorDialog||!floorDialogImage)return;floorDialogImage.classList.remove('zoomed');const tBtn=document.querySelector('#floor-zoom-toggle');if(tBtn){tBtn.textContent='2배 확대 +';tBtn.setAttribute('aria-pressed','false');}floorDialogImage.src=src;floorDialogImage.alt=alt;document.querySelector('#floor-dialog-title').textContent=alt+' · 다시 클릭하면 원래 크기로 돌아갑니다';floorDialog.showModal()}
const floorZoom=document.querySelector('#floor-zoom');if(floorZoom&&floorImage)floorZoom.addEventListener('click',()=>openPlanZoom(floorImage.src,floorImage.alt));
const complexZoom=document.querySelector('#complex-zoom');if(complexZoom)complexZoom.addEventListener('click',()=>openPlanZoom('assets/complex.jpg','뉴브 클라우드힐스 배치도'));
const floorClose=document.querySelector('#floor-dialog-close');if(floorClose&&floorDialog)floorClose.addEventListener('click',()=>floorDialog.close());
if(floorDialogImage&&floorDialog){floorDialogImage.addEventListener('click',()=>floorDialog.close());}
if(floorDialog){floorDialog.addEventListener('click',e=>{if(e.target===floorDialog)floorDialog.close();});}
const floorToggle=document.querySelector('#floor-zoom-toggle');if(floorToggle&&floorDialogImage)floorToggle.addEventListener('click',e=>{const expanded=floorDialogImage.classList.toggle('zoomed');e.currentTarget.setAttribute('aria-pressed',String(expanded));e.currentTarget.textContent=expanded?'축소 −':'2배 확대 +';});
const setHeaderTone=()=>{if(headerEl)headerEl.classList.toggle('is-scrolled',window.scrollY>48);document.body.classList.toggle('show-quick',window.scrollY>window.innerHeight*0.55)};addEventListener('scroll',setHeaderTone,{passive:true});setHeaderTone();
const mapDialog=document.querySelector('.map-dialog'),mapImage=document.querySelector('.map-trigger');
function openMap(){if(!mapDialog)return;mapDialog.showModal();mapDialog.querySelector('.map-dialog-scroll').scrollTo({top:0,left:0})}
if(mapImage){mapImage.addEventListener('click',openMap);mapImage.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMap()}});}
const mapClose=mapDialog&&mapDialog.querySelector('.map-close');if(mapClose)mapClose.addEventListener('click',()=>mapDialog.close());
