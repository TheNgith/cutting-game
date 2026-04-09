import { gameState, resetRound } from './state.js';
import { generateShape } from './shape.js';
import { clipPolygonByVerticalLine, polygonArea, getPolygonBounds } from './geometry.js';
import { clearSVG, renderShape, renderCutLine, updateCutLinePosition, renderHalves } from './renderer.js';
import { startTimer, stopTimer, resetTimer } from './timer.js';

const VB_WIDTH = 800;
const VB_HEIGHT = 550;

// DOM elements
const welcomeScreen = document.getElementById('welcome-screen');
const gameScreen = document.getElementById('game-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const svg = document.getElementById('game-svg');
const roundEl = document.getElementById('round-value');
const pctLeft = document.getElementById('pct-left');
const pctRight = document.getElementById('pct-right');

let cutLine = null;
let shapeBounds = null;

// ── Screen transitions ──
function showScreen(screen) {
  welcomeScreen.classList.remove('active');
  gameScreen.classList.remove('active');

  if (screen === 'welcome') {
    welcomeScreen.classList.add('active');
  } else {
    gameScreen.classList.add('active');
  }
  gameState.screen = screen;
}

// ── Start round ──
function startRound() {
  resetRound();
  resetTimer();
  clearSVG(svg);
  nextBtn.classList.remove('visible');
  pctLeft.classList.remove('visible');
  pctRight.classList.remove('visible');
  pctLeft.textContent = '';
  pctRight.textContent = '';

  gameState.round++;
  roundEl.textContent = gameState.round;

  const cx = VB_WIDTH / 2;
  const cy = VB_HEIGHT / 2;
  const avgRadius = Math.min(VB_WIDTH, VB_HEIGHT) * 0.3;

  const vertices = generateShape(gameState.round, cx, cy, avgRadius);
  gameState.shape = { vertices, color: gameState.shapeColor };

  shapeBounds = getPolygonBounds(vertices);

  renderShape(svg, vertices, gameState.shapeColor);
  cutLine = renderCutLine(svg, VB_HEIGHT);

  startTimer();
}

// ── Pointer: move cut line ──
function onPointerMove(e) {
  if (gameState.sliced || !cutLine) return;

  const rect = svg.getBoundingClientRect();
  const svgX = ((e.clientX - rect.left) / rect.width) * VB_WIDTH;

  const margin = 5;
  const clampedX = Math.max(shapeBounds.minX + margin, Math.min(shapeBounds.maxX - margin, svgX));

  cutLine.style.display = '';
  updateCutLinePosition(cutLine, clampedX);
}

function onPointerLeave() {
  if (cutLine) cutLine.style.display = 'none';
}

// ── Click: slice ──
function onSlice(e) {
  if (gameState.sliced || !gameState.shape) return;

  const rect = svg.getBoundingClientRect();
  const svgX = ((e.clientX - rect.left) / rect.width) * VB_WIDTH;

  const margin = 5;
  if (svgX < shapeBounds.minX + margin || svgX > shapeBounds.maxX - margin) return;

  const cutX = Math.max(shapeBounds.minX + margin, Math.min(shapeBounds.maxX - margin, svgX));

  const leftVerts = clipPolygonByVerticalLine(gameState.shape.vertices, cutX, true);
  const rightVerts = clipPolygonByVerticalLine(gameState.shape.vertices, cutX, false);

  if (leftVerts.length < 3 || rightVerts.length < 3) return;

  const totalArea = polygonArea(gameState.shape.vertices);
  const leftArea = polygonArea(leftVerts);
  const leftPctRaw = (leftArea / totalArea) * 100;
  const leftPct = Math.round(leftPctRaw * 100) / 100;
  const rightPct = Math.round((100 - leftPct) * 100) / 100;

  gameState.sliced = true;
  stopTimer();

  // Render split halves (shapes only)
  clearSVG(svg);
  renderHalves(svg, leftVerts, rightVerts, gameState.shapeColor);

  // Show side percentages
  pctLeft.textContent = `${leftPct.toFixed(2)}%`;
  pctRight.textContent = `${rightPct.toFixed(2)}%`;
  setTimeout(() => {
    pctLeft.classList.add('visible');
    pctRight.classList.add('visible');
  }, 300);

  // Show next button
  setTimeout(() => {
    nextBtn.classList.add('visible');
  }, 800);
}

// ── Event listeners ──
startBtn.addEventListener('click', () => {
  showScreen('playing');
  startRound();
});

nextBtn.addEventListener('click', () => {
  startRound();
});

svg.addEventListener('pointermove', onPointerMove);
svg.addEventListener('pointerleave', onPointerLeave);
svg.addEventListener('pointerdown', onSlice);

// Init
showScreen('welcome');
