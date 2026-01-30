document.addEventListener('DOMContentLoaded', function(){
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  if(menuToggle){
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('show');
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        if(nav.classList.contains('show')){ nav.classList.remove('show'); menuToggle.setAttribute('aria-expanded','false'); }
      }
    });
  });

  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Thanks! Your message has been received. We will contact you shortly.');
      form.reset();
    });
  }
});