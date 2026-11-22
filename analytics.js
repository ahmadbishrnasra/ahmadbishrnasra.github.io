'use strict';
// Basic consent mode: Google code is not fetched until affirmative consent.
(()=>{
 const id='G-ZX5TSJ614N', key='abn.analytics.consent.v1';
 const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
 const write=v=>{try{localStorage.setItem(key,v)}catch{}};
 let active=false,choice=read();
 const disabled='ga-disable-'+id;
 window[disabled]=true;
 const box=document.createElement('section');box.className='analytics-banner';box.setAttribute('aria-label','Optional analytics');box.hidden=true;
 const settings=document.querySelector('[data-analytics-preferences]');
 const privacy=document.querySelector('footer a[href*="privacy/index.html"]');
 box.innerHTML='<div class="analytics-copy"><strong>Optional website analytics</strong><p>Allow optional usage measurement to help improve this academic website? Analytics is off unless you agree. <a>Privacy notice</a>.</p></div><div class="analytics-actions"><button type="button" class="button secondary" data-deny>Decline</button><button type="button" class="button primary" data-allow>Allow analytics</button></div>';
 box.querySelector('a').href=privacy?.href||'/privacy/';
 document.body.append(box);
 function start(){
  if(active)return;active=true;window[disabled]=false;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
  window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('js',new Date());window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:true});
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);tag.id='abn-gtag';document.head.append(tag);
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||!active)return;let u;try{u=new URL(a.href)}catch{return};if(u.origin===location.origin&&/Ahmad_Bishr_Nasra_CV\.pdf$/i.test(u.pathname))window.gtag('event','cv_link_click',{link_path:u.pathname});else if(u.protocol==='https:'&&u.origin!==location.origin&&(/doi\.org$/.test(u.hostname)||a.rel.split(' ').includes('me')))window.gtag('event','academic_link_click',{link_domain:u.hostname,link_url:u.origin+u.pathname});});
 }
 function clearCookies(){for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(!/^(_ga($|_)|_gid$|_gat)/.test(n))continue;for(const domain of ['',location.hostname,'.'+location.hostname])document.cookie=n+'=; Max-Age=0; path=/; SameSite=Lax'+(domain?'; domain='+domain:'');}}
 box.querySelector('[data-allow]').onclick=()=>{choice='yes';write(choice);box.hidden=true;start();settings?.focus()};
 box.querySelector('[data-deny]').onclick=()=>{choice='no';write(choice);box.hidden=true;window[disabled]=true;clearCookies();if(active){active=false;location.reload()}else settings?.focus()};
 if(settings){settings.hidden=false;settings.onclick=()=>{box.hidden=false;box.querySelector('[data-deny]').focus()}}
 if(choice==='yes')start();else if(choice!=='no')box.hidden=false;
})();
