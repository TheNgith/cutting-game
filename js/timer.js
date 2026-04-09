import { gameState } from './state.js';

const timerEl = () => document.getElementById('timer-value');

export function startTimer() {
  gameState.timerStart = Date.now();
  gameState.timerElapsed = 0;

  gameState.timerInterval = setInterval(() => {
    gameState.timerElapsed = Date.now() - gameState.timerStart;
    const el = timerEl();
    if (el) el.textContent = formatTime(gameState.timerElapsed);
  }, 50);
}

export function stopTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
  gameState.timerElapsed = Date.now() - gameState.timerStart;
  const el = timerEl();
  if (el) el.textContent = formatTime(gameState.timerElapsed);
}

export function resetTimer() {
  const el = timerEl();
  if (el) el.textContent = '0.0s';
}

function formatTime(ms) {
  const seconds = ms / 1000;
  if (seconds < 10) return seconds.toFixed(1) + 's';
  return Math.floor(seconds) + 's';
}
