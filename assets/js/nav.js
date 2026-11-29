(function(){
  var btn=document.querySelector('.nav-toggle'), nav=document.getElementById('menu-principal');
  function setOpen(open){nav.classList.toggle('is-open',open);btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Fermer':'Menu';}
  if(btn&&nav){
    btn.addEventListener('click',function(){setOpen(!nav.classList.contains('is-open'));});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&nav.classList.contains('is-open')){setOpen(false);btn.focus();}
    });
  }
  var page=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('#menu-principal ul a').forEach(function(a){
    if(a.getAttribute('href')===page){a.setAttribute('aria-current','page');}
  });
})();
