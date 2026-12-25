import { Game } from './game/Game';

const container = document.getElementById('app');
if (!container) {
  throw new Error('找不到 #app 容器');
}

const game = new Game(container);

// 仅开发环境暴露实例,便于自动化冒烟测试;生产构建不含此钩子
if (import.meta.env.DEV) {
  (window as unknown as Record<string, unknown>).__sfsf = game;
}

window.addEventListener('beforeunload', () => {
  game.dispose();
});