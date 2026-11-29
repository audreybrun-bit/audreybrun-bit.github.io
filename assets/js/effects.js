/* Effets dynamiques sobres : tous désactivés si l'utilisateur demande moins de mouvement (sauf la barre de lecture et le bouton retour). */
(function(){
  var reduceMq=window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduce=reduceMq.matches;
  var header=document.querySelector('.site-header');

  /* 1. Barre de lecture, ombre de l'en-tête, bouton "retour en haut" */
  var bar=document.createElement('div');
  bar.className='scroll-progress';bar.setAttribute('aria-hidden','true');
  bar.innerHTML='<span></span>';document.body.appendChild(bar);
  var fill=bar.firstChild;
  var toTop=document.createElement('button');
  toTop.type='button';toTop.className='to-top';toTop.setAttribute('aria-label','Retour en haut de la page');
  toTop.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 15l7-7 7 7"/></svg>';
  document.body.appendChild(toTop);
  toTop.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:reduceMq.matches?'auto':'smooth'});
    var brand=document.querySelector('.brand');
    if(brand){brand.focus({preventScroll:true});}
  });
  var lastY=window.scrollY,ticking=false;
  function onScroll(){
    var y=window.scrollY,max=document.documentElement.scrollHeight-window.innerHeight;
    fill.style.transform='scaleX('+(max>0?Math.min(y/max,1):0)+')';
    if(header){header.classList.toggle('is-scrolled',y>8);}
    var show=y>900&&(y<lastY||max-y<400);
    toTop.classList.toggle('is-visible',show);
    lastY=y;ticking=false;
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ticking=true;window.requestAnimationFrame(onScroll);}
  },{passive:true});
  onScroll();

  var canObserve='IntersectionObserver' in window;

  /* 2. Apparition douce des blocs au défilement */
  if(!reduce&&canObserve){
    var sel='.section-intro,.card,.timeline__item,.acc,.quote,.summary,.cert-list li,.stats__list li,.contact-list > div,.group-title,.transversal,.flow';
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting){return;}
        var el=en.target;io.unobserve(el);
        el.classList.add('is-visible');
        var d=parseFloat(el.style.transitionDelay)||0;
        setTimeout(function(){el.classList.remove('reveal','is-visible');el.style.transitionDelay='';},900+d*1000);
      });
    },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll(sel).forEach(function(el){
      if(el.closest('.hero,.carousel__track,[inert]')){return;}
      var r=el.getBoundingClientRect();
      if(r.top<window.innerHeight&&r.bottom>0){return;}
      var i=Array.prototype.indexOf.call(el.parentElement.children,el);
      el.style.transitionDelay=(Math.min(i,4)*0.08)+'s';
      el.classList.add('reveal');io.observe(el);
    });
  }

  /* 3. Décompte des repères chiffrés (le texte final reste lu par les lecteurs d'écran) */
  var stats=document.querySelectorAll('.stat__n');
  if(!reduce&&canObserve&&stats.length){
    var so=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting){return;}
        var el=en.target;so.unobserve(el);
        var finalTxt=el.textContent,parts=finalTxt.split(/(\d+)/),start=null,dur=1200;
        var sr=document.createElement('span');sr.className='visually-hidden';sr.textContent=finalTxt;
        el.parentNode.insertBefore(sr,el);el.setAttribute('aria-hidden','true');
        (function step(t){
          if(start===null){start=t;}
          var p=Math.min((t-start)/dur,1),e=1-Math.pow(1-p,3);
          el.textContent=parts.map(function(s,i){return i%2?String(Math.round(parseInt(s,10)*e)):s;}).join('');
          if(p<1){window.requestAnimationFrame(step);}else{el.textContent=finalTxt;}
        })(performance.now());
      });
    },{threshold:0.6});
    stats.forEach(function(el){so.observe(el);});
  }

  /* 4. Copier l'adresse e-mail */
  document.querySelectorAll('[data-copy]').forEach(function(btn){
    var status=document.getElementById('copy-status');
    var label=btn.textContent;
    btn.addEventListener('click',function(){
      var txt=btn.getAttribute('data-copy');
      function done(okk){
        btn.textContent=okk?'Copié ✓':'Copie impossible';
        if(status){status.textContent=okk?'Adresse e-mail copiée dans le presse-papiers.':'La copie a échoué : sélectionnez l’adresse manuellement.';}
        setTimeout(function(){btn.textContent=label;if(status){status.textContent='';}},2200);
      }
      function fallback(){
        var ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');
        ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
        var okk=false;try{okk=document.execCommand('copy');}catch(e){}
        document.body.removeChild(ta);done(okk);
      }
      if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(function(){done(true);},fallback);}
      else{fallback();}
    });
  });
})();
