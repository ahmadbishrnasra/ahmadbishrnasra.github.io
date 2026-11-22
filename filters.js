'use strict';
for(const group of document.querySelectorAll('[data-filter-group]')){
 const q=group.querySelector('[data-search]'), y=group.querySelector('[data-year-filter]'), k=group.querySelector('[data-kind-filter]'), items=[...group.querySelectorAll('[data-filter-item]')], count=group.querySelector('[data-count]'), empty=group.querySelector('[data-empty]');
 const update=()=>{let n=0;const terms=q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);for(const item of items){const txt=item.textContent.toLowerCase();const visible=(!y.value||item.dataset.year===y.value)&&(!k.value||item.dataset.kind===k.value)&&terms.every(t=>txt.includes(t));item.hidden=!visible;if(visible)n++;} count.textContent=`Showing ${n} of ${items.length} records`;empty.hidden=n!==0;};
 q.addEventListener('input',update);y.addEventListener('change',update);k.addEventListener('change',update);group.querySelector('[data-reset]').addEventListener('click',()=>{q.value=y.value=k.value='';update();q.focus();});update();
}
