import { Game } from './game/Game';

const container = document.getElementById('app');
if (!container) {
  throw new Error('找不到 #app 容器');
}

const game = new Game(container);

window.addEventListener('beforeunload', () => {
  game.dispose();
});