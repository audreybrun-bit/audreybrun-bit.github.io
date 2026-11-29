(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.carousel').forEach(function(root){
    var track=root.querySelector('.carousel__track');
    if(!track){return;}
    var slides=[].slice.call(track.children);
    var tabs=[].slice.call(root.querySelectorAll('.stepper button'));
    var prev=root.querySelector('[data-prev]'), next=root.querySelector('[data-next]');
    var status=root.querySelector('.carousel__status');
    var bar=root.querySelector('.progress'), fill=root.querySelector('.progress__fill');
    var noun=root.getAttribute('data-noun')||'élément';
    var Noun=noun.charAt(0).toUpperCase()+noun.slice(1);
    var total=slides.length, current=-1, ticking=false;

    function render(i){
      if(i===current){return;}
      current=i;
      slides.forEach(function(s,k){
        if(k===i){s.removeAttribute('inert');s.removeAttribute('aria-hidden');}
        else{s.setAttribute('inert','');s.setAttribute('aria-hidden','true');}
      });
      tabs.forEach(function(t,k){
        if(k===i){t.setAttribute('aria-current','step');}else{t.removeAttribute('aria-current');}
        t.classList.toggle('is-done',k<i);
      });
      var label=Noun+' '+(i+1)+' sur '+total;
      fill.style.width=((i+1)/total*100)+'%';
      bar.setAttribute('aria-valuenow',i+1);
      bar.setAttribute('aria-valuetext',label);
      status.textContent=label+' : '+slides[i].getAttribute('data-title');
      var hadPrev=(document.activeElement===prev),hadNext=(document.activeElement===next);
      prev.disabled=(i===0);
      next.disabled=(i===total-1);
      if(hadPrev&&prev.disabled){next.focus();}
      else if(hadNext&&next.disabled){prev.focus();}
    }
    function go(i){
      i=Math.max(0,Math.min(total-1,i));
      track.scrollTo({left:slides[i].offsetLeft,behavior:reduce.matches?'auto':'smooth'});
      render(i);
    }
    function nearest(){
      var best=0,d=Infinity;
      slides.forEach(function(s,k){var x=Math.abs(s.offsetLeft-track.scrollLeft);if(x<d){d=x;best=k;}});
      return best;
    }
    track.addEventListener('scroll',function(){
      if(ticking){return;}
      ticking=true;
      window.requestAnimationFrame(function(){ticking=false;render(nearest());});
    },{passive:true});
    prev.addEventListener('click',function(){go(current-1);});
    next.addEventListener('click',function(){go(current+1);});
    tabs.forEach(function(t,k){t.addEventListener('click',function(){go(k);});});
    root.addEventListener('keydown',function(e){
      var t=e.target;
      if(!(t.closest&&(t.closest('.stepper button')||t.matches('[data-prev],[data-next]')))){return;}
      var k=e.key,to=null;
      if(k==='ArrowRight'){to=current+1;}else if(k==='ArrowLeft'){to=current-1;}
      else if(k==='Home'){to=0;}else if(k==='End'){to=total-1;}else{return;}
      e.preventDefault();go(to);
      var a=document.activeElement;
      if(!a||a===document.body||a.disabled){(tabs[current]||root).focus();}
    });
    window.addEventListener('resize',function(){track.scrollTo({left:slides[current].offsetLeft,behavior:'auto'});});
    function fromHash(){
      var id=decodeURIComponent(location.hash.slice(1));
      if(!id){return;}
      for(var k=0;k<slides.length;k++){
        if(slides[k].id===id){
          render(k);
          track.scrollTo({left:slides[k].offsetLeft,behavior:'auto'});
          root.scrollIntoView({behavior:'auto',block:'start'});
          return;
        }
      }
    }
    render(0);
    fromHash();
    window.addEventListener('hashchange',fromHash);
  });
})();
/* Hauteur du carrousel ajustée à l'élément affiché */
(function(){
  if(!('ResizeObserver' in window)||!('MutationObserver' in window)){return;}
  document.querySelectorAll('.carousel__track').forEach(function(track){
    var slides=[].slice.call(track.children);
    function fit(){
      var active=slides.filter(function(s){return !s.hasAttribute('inert');})[0];
      if(!active){return;}
      var cs=getComputedStyle(track);
      var pad=cs.boxSizing==='border-box'?parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom):0;
      track.style.height=(active.offsetHeight+pad)+'px';
    }
    var mo=new MutationObserver(fit);
    slides.forEach(function(s){mo.observe(s,{attributes:true,attributeFilter:['inert']});});
    var ro=new ResizeObserver(fit);
    slides.forEach(function(s){ro.observe(s);});
    fit();
  });
})();