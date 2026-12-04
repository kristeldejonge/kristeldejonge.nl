/* Cookiebanner + Google Analytics (laadt pas na toestemming) */
(function(){
  var GA_ID='G-VN48MS2972', KEY='kdj-cookies';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function loadGA(){
    if(window.__gaLoaded)return; window.__gaLoaded=true;
    var s=document.createElement('script'); s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID; document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date()); gtag('config',GA_ID,{anonymize_ip:true});
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href*="calendar.app.google"]');
      if(a) gtag('event','generate_lead',{method:'kennismaking',link_text:(a.textContent||'').trim()});
    });
  }
  function banner(){
    if(document.getElementById('cookiebar'))return;
    var d=document.createElement('div'); d.id='cookiebar'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Cookies');
    var priv=(document.querySelector('a[href$="privacy/"]')||{}).getAttribute?document.querySelector('a[href$="privacy/"]').getAttribute('href'):'/privacy/';
    d.innerHTML='<p><b>Mag ik meekijken?</b> Ik gebruik Google Analytics om te zien hoe bezoekers mijn site gebruiken. Dat doe ik alleen als jij het goed vindt. <a href="'+priv+'">Meer in mijn privacyverklaring</a>.</p><div class="cb-btns"><button type="button" class="cb-no">Liever niet</button><button type="button" class="cb-yes">Akkoord</button></div>';
    document.body.appendChild(d);
    d.querySelector('.cb-yes').onclick=function(){set('ja');d.remove();loadGA()};
    d.querySelector('.cb-no').onclick=function(){set('nee');d.remove()};
  }
  window.cookieInstellingen=function(){ set(''); banner(); };
  var c=get();
  if(c==='ja') loadGA(); else if(c!=='nee') document.addEventListener('DOMContentLoaded',banner);
  if(document.readyState!=='loading' && c!=='ja' && c!=='nee') banner();
})();
