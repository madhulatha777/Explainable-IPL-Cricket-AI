// Refactored Intelligence Engine for API Data

const TOTAL_BALLS = 120;

export const calculateIntelligence = (score, wickets, balls, target, lastData = null) => {
  const runsNeeded = target - score;
  const ballsRemaining = TOTAL_BALLS - balls;
  const wicketsInHand = 10 - wickets;
  
  const crr = balls > 0 ? (score / balls) * 6 : 0;
  const rrr = ballsRemaining > 0 ? (runsNeeded / ballsRemaining) * 6 : 0;

  // Resource scoring (Duckworth-Lewis simplified concept)
  // Max resources = 100 (10 wickets, 120 balls)
  const resourceScore = Math.round(((wicketsInHand / 10) * 0.6 + (ballsRemaining / 120) * 0.4) * 100);
  
  // Win Probability Logic
  let winProbability = 50;
  if (runsNeeded <= 0) winProbability = 100;
  else if (wickets >= 10 || ballsRemaining <= 0) winProbability = 0;
  else {
    // If RRR is much higher than CRR, prob drops
    const rateDiff = rrr - crr;
    winProbability = 50 - (rateDiff * 4) + ((wicketsInHand - 5) * 3);
    
    // Cap it
    if (winProbability > 99) winProbability = 99;
    if (winProbability < 1) winProbability = 1;
  }

  // Momentum Detection (comparing to last known state)
  let momentumScore = 0;
  let momentum = "Neutral";
  if (lastData) {
    const runDiff = score - lastData.score;
    const wicketDiff = wickets - lastData.wickets;
    momentumScore = runDiff - (wicketDiff * 10);
    
    if (momentumScore > 12) momentum = "High Momentum (Batting)";
    else if (momentumScore < -5 || wicketDiff > 0) momentum = "Momentum Shift (Bowling)";
    else if (rrr > crr + 2) momentum = "Pressure Situation";
  } else {
    if (rrr > 10) momentum = "Pressure Situation";
  }

  // Phase
  let phase = "Powerplay";
  if (balls > 36) phase = "Middle Overs";
  if (balls > 90) phase = "Death Overs";

  // Wicket Penalty
  const wicketPenalty = (wickets / 10) * 0.4;
  
  // Projected Score
  const projectedCRR = Math.max(crr * (1 - wicketPenalty), 5); // Base minimum 5 RPO
  const projectedExtra = (projectedCRR / 6) * ballsRemaining;
  const predictedScore = Math.round(score + projectedExtra);

  // Explainability
  let explainability = "Match progressing steadily.";
  if (lastData) {
    const probDiff = Math.round(winProbability) - Math.round(lastData.winProbability);
    if (wickets > lastData.wickets) {
      explainability = `Momentum shifted due to a wicket. Win probability dropped by ${Math.abs(probDiff)}%.`;
    } else if (crr > lastData.crr && rrr < lastData.rrr) {
      explainability = `Win probability increased by ${probDiff}% because the batting team is scoring above the required rate.`;
    } else if (rrr > crr + 2) {
      explainability = `Pressure increased as the required run rate (${rrr.toFixed(1)}) significantly exceeds current rate (${crr.toFixed(1)}).`;
    } else if (probDiff > 0) {
      explainability = `Steady batting increases win probability to ${Math.round(winProbability)}%.`;
    } else if (probDiff < 0) {
      explainability = `Dot balls and tight bowling drop win probability by ${Math.abs(probDiff)}%.`;
    }
  }

  return {
    inputs: {
      score,
      wickets,
      target,
      crr: crr.toFixed(2),
      rrr: rrr === Infinity ? "0.00" : rrr.toFixed(2),
    },
    calculations: {
      ballsRemaining,
      runsNeeded,
      resourceScore,
      wicketPenalty,
      momentumScore
    },
    outputs: {
      winProbability: Math.round(winProbability),
      predictedScore,
      phase,
      momentum,
      explainability
    }
  };
};
