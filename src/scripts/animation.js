// ============================================
// Animation Controller - 动画控制器
// ============================================

class AnimationController {
  constructor() {
    this.animatedElements = document.querySelectorAll('.animate-on-scroll');
    this.skillBars = document.querySelectorAll('.skill__progress');
    this.scrollUp = document.getElementById('scrollup');
    
    this.init();
  }
  
  init() {
    // 检查用户动画偏好
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
      this.initScrollAnimation();
      this.initSkillBarsAnimation();
    } else {
      // 如果用户偏好减少动画，直接显示所有元素
      this.showAllElements();
    }
    
    this.initScrollUp();
  }
  
  initScrollAnimation() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    this.animatedElements.forEach(el => {
      observer.observe(el);
    });
  }
  
  initSkillBarsAnimation() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const level = bar.dataset.level;
          
          // 延迟启动动画，让用户看到进度条从0开始
          setTimeout(() => {
            bar.style.width = `${level}%`;
          }, 200);
          
          observer.unobserve(bar);
        }
      });
    }, observerOptions);
    
    this.skillBars.forEach(bar => {
      observer.observe(bar);
    });
  }
  
  initScrollUp() {
    const scrollThreshold = 400;
    
    window.addEventListener('scroll', () => {
      if (window.scrollY >= scrollThreshold) {
        this.scrollUp.classList.add('show-scroll');
      } else {
        this.scrollUp.classList.remove('show-scroll');
      }
    });
    
    this.scrollUp.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  showAllElements() {
    // 为减少动画偏好的用户直接显示所有元素
    this.animatedElements.forEach(el => {
      el.classList.add('animate-in');
    });
    
    this.skillBars.forEach(bar => {
      const level = bar.dataset.level;
      bar.style.width = `${level}%`;
    });
  }
}

export default AnimationController;
