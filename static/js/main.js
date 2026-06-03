document.addEventListener('DOMContentLoaded', function() {
  // Mobile toggle
  var toggle = document.querySelector('.mobile-toggle');
  if (toggle) {
    toggle.addEventListener('click', function() {
      document.querySelector('.nav-main').classList.toggle('open');
    });
  }

  // Scroll-triggered animations
  var animateElements = document.querySelectorAll(
    '.about-preview, .solutions, .services-overview, .partners, .cta-section, ' +
    '.solution-card, .service-card, .post-card, .stat-item, .partner-logo'
  );

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('solution-card') ||
              entry.target.classList.contains('service-card') ||
              entry.target.classList.contains('post-card') ||
              entry.target.classList.contains('partner-logo')) {
            observer.unobserve(entry.target);
          }
        }
      });
    }, { threshold: 0.1 });

    animateElements.forEach(function(el) {
      if (el.classList.contains('solution-card') ||
          el.classList.contains('service-card') ||
          el.classList.contains('post-card') ||
          el.classList.contains('partner-logo')) {
        el.classList.add('animate-in');
      }
      if (el.classList.contains('stat-item')) {
        el.classList.add('animate-scale');
      }
      observer.observe(el);
    });

    // Section-level animations
    document.querySelector('.about-preview')?.classList.add('animate-in');
    document.querySelector('.solutions')?.classList.add('animate-in');
    document.querySelector('.services-overview')?.classList.add('animate-in');
    document.querySelector('.partners')?.classList.add('animate-in');
    document.querySelector('.cta-section')?.classList.add('animate-in');

    document.querySelectorAll('.about-preview, .solutions, .services-overview, .partners, .cta-section')
      .forEach(function(el) { observer.observe(el); });
  } else {
    animateElements.forEach(function(el) { el.classList.add('visible'); });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
