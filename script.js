// script.js — small interactions: smooth scroll, reveal on scroll, header shadow
document.addEventListener('DOMContentLoaded', function(){
  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // header shadow on scroll
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 20) header.style.boxShadow = '0 6px 18px rgba(0,0,0,0.06)';
    else header.style.boxShadow = 'none';
  });

  // reveal animation for sections
  const sections = document.querySelectorAll('section');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, {threshold: 0.15});
  sections.forEach(s => obs.observe(s));
});