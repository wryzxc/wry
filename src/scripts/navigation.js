// ============================================
// Navigation - 导航功能
// ============================================

class Navigation {
  constructor() {
    this.header = document.getElementById('header');
    this.navMenu = document.getElementById('nav-menu');
    this.navToggle = document.getElementById('nav-toggle');
    this.navClose = document.getElementById('nav-close');
    this.navLinks = document.querySelectorAll('.nav__link');
    this.sections = document.querySelectorAll('section[id]');
    
    this.scrollThreshold = 80;
    this.isMenuOpen = false;
    
    this.init();
  }
  
  init() {
    this.bindEvents();
    this.handleScroll(); // 初始检查
  }
  
  bindEvents() {
    // 导航链接点击
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleLinkClick(e, link));
    });
    
    // 移动端菜单切换
    if (this.navToggle) {
      this.navToggle.addEventListener('click', () => this.openMenu());
    }
    
    if (this.navClose) {
      this.navClose.addEventListener('click', () => this.closeMenu());
    }
    
    // 滚动监听
    window.addEventListener('scroll', () => {
      this.handleScroll();
      this.highlightActiveLink();
    });
    
    // 点击菜单外部关闭
    document.addEventListener('click', (e) => {
      if (this.isMenuOpen && 
          !this.navMenu.contains(e.target) && 
          !this.navToggle.contains(e.target)) {
        this.closeMenu();
      }
    });
    
    // ESC键关闭菜单
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isMenuOpen) {
        this.closeMenu();
      }
    });
  }
  
  handleLinkClick(e, link) {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    this.scrollToSection(targetId);
    
    // 关闭移动端菜单
    if (this.isMenuOpen) {
      this.closeMenu();
    }
  }
  
  scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      const headerOffset = 80;
      const elementPosition = section.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
  
  openMenu() {
    this.navMenu.classList.add('show-menu');
    this.isMenuOpen = true;
    document.body.style.overflow = 'hidden'; // 防止背景滚动
  }
  
  closeMenu() {
    this.navMenu.classList.remove('show-menu');
    this.isMenuOpen = false;
    document.body.style.overflow = ''; // 恢复滚动
  }
  
  handleScroll() {
    if (window.scrollY >= this.scrollThreshold) {
      this.header.classList.add('scroll-header');
    } else {
      this.header.classList.remove('scroll-header');
    }
  }
  
  highlightActiveLink() {
    const scrollY = window.pageYOffset;
    
    this.sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        this.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

export default Navigation;
