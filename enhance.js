'use strict';
// Archive switches preserve direct deep links and work without JS as ordinary anchor links.
const selectors=[...document.querySelectorAll('[data-view]')];
if(selectors.length){
 const panel=id=>document.getElementById(id);
 const setView=id=>{
  if(!['archive','photo-archive'].includes(id))id='archive';
  for(const button of selectors){const on=button.dataset.view===id;button.setAttribute('aria-pressed',String(on));button.classList.toggle('primary',on);button.classList.toggle('secondary',!on);const p=panel(button.dataset.view);if(p)p.hidden=!on;}
 };
 const fromHash=()=>setView(location.hash==='#photo-archive'?'photo-archive':'archive');
 fromHash();
 for(const a of selectors)a.addEventListener('click',e=>{e.preventDefault();setView(a.dataset.view);history.replaceState(null,'','#'+a.dataset.view);});
 window.addEventListener('hashchange',fromHash);
}
// Copy biographies only when clipboard-capable; plain text links serve as fallbacks.
for(const btn of document.querySelectorAll('[data-copy]')){
 if(!navigator.clipboard)continue;
 btn.hidden=false;btn.addEventListener('click',async()=>{const status=document.querySelector('.copy-status');try{const bio=document.getElementById(btn.dataset.copy);await navigator.clipboard.writeText(bio.innerText);status.textContent='Biography copied.';}catch{status.textContent='Copy unavailable. Use the Download text link instead.';}});
}
// Native dialog supplies keyboard focus containment, with image links as no-JS fallback.
const groups=[...document.querySelectorAll('[data-gallery]')];
if(groups.length && typeof HTMLDialogElement!=='undefined'){
 const dlg=document.createElement('dialog');dlg.className='image-viewer';dlg.setAttribute('aria-label','Photo viewer');
 dlg.innerHTML='<div class="viewer-top"><span class="viewer-counter" aria-live="polite"></span><button class="viewer-close" type="button" aria-label="Close photo viewer">Close ✕</button></div><div class="viewer-stage"><button type="button" class="viewer-control viewer-prev" aria-label="Previous image">‹</button><img alt=""><button type="button" class="viewer-control viewer-next" aria-label="Next image">›</button></div><div class="viewer-caption"><span></span><a target="_blank" rel="noopener">Open original image ↗</a></div>';
 document.body.append(dlg);let items=[],at=0,opener=null,x=null,y=null,oldOverflow='';
 const $=s=>dlg.querySelector(s), photo=$('img'), caption=$('.viewer-caption span'), original=$('.viewer-caption a'), prev=$('.viewer-prev'), next=$('.viewer-next');
 const show=i=>{at=(i+items.length)%items.length;const a=items[at],im=a.querySelector('img');photo.src=a.href;photo.alt=im.alt;caption.textContent=a.closest('figure').querySelector('figcaption')?.textContent||im.alt;original.href=a.href;$('.viewer-counter').textContent=`${at+1} / ${items.length}`;prev.hidden=next.hidden=items.length<=1;};
 for(const group of groups){const links=[...group.querySelectorAll('figure > a')];for(const [i,a] of links.entries())a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();items=links;opener=a;show(i);oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';history.pushState({...history.state,abnViewer:true},'',location.href);dlg.showModal();$('.viewer-close').focus();});}
 $('.viewer-close').addEventListener('click',()=>dlg.close());prev.addEventListener('click',()=>show(at-1));next.addEventListener('click',()=>show(at+1));
 dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(at+1);}if(e.key==='ArrowLeft'){e.preventDefault();show(at-1);}});
 window.addEventListener('popstate',()=>{if(dlg.open)dlg.close();});
 dlg.addEventListener('close',()=>{document.body.style.overflow=oldOverflow;photo.removeAttribute('src');opener?.focus();if(history.state?.abnViewer)history.back();});
 const stage=$('.viewer-stage');stage.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY;},{passive:true});stage.addEventListener('touchend',e=>{if(x===null)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3)show(at+(dx<0?1:-1));x=y=null;},{passive:true});
}
