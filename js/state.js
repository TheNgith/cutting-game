const SHAPE_COLORS = [
  '#b5c9b3', '#d4a5a5', '#c3b1d4', '#d4c5a9',
  '#a5c4d4', '#d4b5a5', '#a5d4c3', '#d4a5c3'
];

export const gameState = {
  screen: 'welcome',
  round: 0,
  shape: null,
  sliced: false,
  leftHalf: null,
  rightHalf: null,
  leftPercent: 0,
  rightPercent: 0,
  timerStart: null,
  timerElapsed: 0,
  timerInterval: null,
  shapeColor: SHAPE_COLORS[0]
};

export function resetRound() {
  gameState.sliced = false;
  gameState.leftHalf = null;
  gameState.rightHalf = null;
  gameState.leftPercent = 0;
  gameState.rightPercent = 0;
  gameState.timerStart = null;
  gameState.timerElapsed = 0;
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
  gameState.shapeColor = SHAPE_COLORS[gameState.round % SHAPE_COLORS.length];
}
