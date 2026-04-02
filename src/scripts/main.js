// ============================================
// Main JavaScript Entry Point - 主入口
// ============================================

import Navigation from './navigation.js';
import AnimationController from './animation.js';

/**
 * 应用初始化
 */
class App {
  constructor() {
    this.navigation = null;
    this.animationController = null;
  }
  
  init() {
    try {
      // 初始化导航
      this.navigation = new Navigation();
      
      // 初始化动画控制器
      this.animationController = new AnimationController();
      
      console.log('✅ 应用初始化成功');
    } catch (error) {
      console.error('❌ 应用初始化失败:', error);
    }
  }
}

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});

// 全局错误处理
window.addEventListener('error', (event) => {
  console.error('全局错误:', event.error);
});

// 未处理的Promise拒绝
window.addEventListener('unhandledrejection', (event) => {
  console.error('未处理的Promise拒绝:', event.reason);
});
