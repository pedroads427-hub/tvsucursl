class AuraApp {
  constructor() {
    this.cursorGlow = document.querySelector('.cursor-glow');
    this.header = document.querySelector('.site-header');
    this.lastScroll = 0;
    
    this.init();
  }

  init() {
    this.initPreloader();
    if(window.matchMedia("(pointer: fine)").matches) {
      this.initCursor();
    }
    this.initIntersectionObserver();
    this.initHeaderScroll();
  }

  initPreloader() {
    const preloader = document.querySelector('.preloader');
    const mainContent = document.querySelector('main');
    
    window.addEventListener('load', () => {
      setTimeout(() => {
        if(preloader) preloader.classList.add('hidden');
        if(mainContent) mainContent.classList.add('turn-on');
        
        setTimeout(() => {
          const heroElements = document.querySelectorAll('.hero .reveal-up, .hero .reveal-scale, .hero .glow-line');
          heroElements.forEach(el => el.classList.add('is-inview'));
        }, 800);
      }, 500);
    });
  }

  initCursor() {
    if(!this.cursorGlow) return;
    
    window.addEventListener('mousemove', (e) => {
      // Use requestAnimationFrame for smoother performance
      requestAnimationFrame(() => {
        this.cursorGlow.style.left = `${e.clientX}px`;
        this.cursorGlow.style.top = `${e.clientY}px`;
      });
    });
  }

  initIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale, .glow-line');
    revealElements.forEach(el => {
      if(!el.closest('.hero')) {
        observer.observe(el);
      }
    });
  }

  initHeaderScroll() {
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      
      if (currentScroll > 50 && currentScroll > this.lastScroll) {
        // Scroll Down
        this.header.classList.add('hidden');
      } else {
        // Scroll Up
        this.header.classList.remove('hidden');
      }
      
      this.lastScroll = currentScroll;
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AuraApp();
});
