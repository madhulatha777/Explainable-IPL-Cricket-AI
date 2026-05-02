export const TARGET_SCORE = 185; // Target set by Team A
export const MAX_OVERS = 20;
export const TOTAL_BALLS = MAX_OVERS * 6;

// Simulates a single ball based on current match state
export const simulateBall = (currentScore, wickets, balls) => {
  // If innings is over, return null
  if (wickets >= 10 || balls >= TOTAL_BALLS || currentScore >= TARGET_SCORE) {
    return null;
  }

  // Simple probability distribution for outcomes
  // 0, 1, 2, 3, 4, 6, W, Extra
  const rand = Math.random();
  let runs = 0;
  let isWicket = false;
  let isExtra = false;
  let label = '';

  if (rand < 0.05) {
    isWicket = true;
    label = 'W';
  } else if (rand < 0.1) {
    isExtra = true;
    runs = 1; // Wide or No Ball
    label = 'Wd';
  } else if (rand < 0.4) {
    runs = 0;
    label = '0';
  } else if (rand < 0.75) {
    runs = 1;
    label = '1';
  } else if (rand < 0.82) {
    runs = 2;
    label = '2';
  } else if (rand < 0.85) {
    runs = 3;
    label = '3';
  } else if (rand < 0.95) {
    runs = 4;
    label = '4';
  } else {
    runs = 6;
    label = '6';
  }

  return {
    runs,
    isWicket,
    isExtra,
    label
  };
};

// Calculate overs format from balls (e.g., 14 balls = 2.2)
export const formatOvers = (balls) => {
  const overs = Math.floor(balls / 6);
  const remainingBalls = balls % 6;
  return `${overs}.${remainingBalls}`;
};
