import React, { useState, useEffect, useCallback } from 'react';
import Scoreboard from './components/Scoreboard';
import ProbabilityChart from './components/ProbabilityChart';
import Insights from './components/Insights';
import LiveCommentary from './components/LiveCommentary';
import DataTransparencyPanel from './components/DataTransparencyPanel';
import WhatIfSimulator from './components/WhatIfSimulator';
import { TARGET_SCORE, TOTAL_BALLS, simulateBall, formatOvers } from './utils/matchSimulator';
import { calculateIntelligence } from './utils/intelligenceEngine';
import './App.css';

function App() {
  const [matchState, setMatchState] = useState({
    score: 0,
    wickets: 0,
    balls: 0,
  });
  
  const [history, setHistory] = useState([
    { balls: 0, score: 0, wickets: 0, winProbability: 50 }
  ]);
  
  const [events, setEvents] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [analytics, setAnalytics] = useState(calculateIntelligence(0, 0, 0, TARGET_SCORE, null));

  // Main game loop function
  const processNextBall = useCallback((customBall = null) => {
    setMatchState(prev => {
      // Check if match is over
      if (prev.wickets >= 10 || prev.balls >= TOTAL_BALLS || prev.score >= TARGET_SCORE) {
        setIsRunning(false);
        return prev;
      }

      // 1. Simulate or use custom ball
      const ball = customBall || simulateBall(prev.score, prev.wickets, prev.balls);
      if (!ball) {
        setIsRunning(false);
        return prev;
      }

      const nextBalls = prev.balls + 1;
      const isEndOfOver = nextBalls % 6 === 0 && !ball.isExtra;
      const actualBallsCounted = ball.isExtra ? prev.balls : nextBalls;
      
      const newScore = prev.score + ball.runs;
      const newWickets = prev.wickets + (ball.isWicket ? 1 : 0);

      const enrichedBall = { ...ball, isEndOfOver, balls: actualBallsCounted };

      // 2. Intelligence Engine Calculations
      const prevAnalytics = analytics ? analytics.outputs : null;
      
      const newAnalytics = calculateIntelligence(
        newScore, 
        newWickets, 
        actualBallsCounted, 
        TARGET_SCORE, 
        prevAnalytics ? { 
          score: prev.score, 
          wickets: prev.wickets, 
          winProbability: prevAnalytics.winProbability,
          crr: prev.balls > 0 ? (prev.score / prev.balls) * 6 : 0,
          rrr: ((TARGET_SCORE - prev.score) / (TOTAL_BALLS - prev.balls)) * 6
        } : null
      );

      // Add raw overs for the panel
      newAnalytics.inputs.rawOvers = formatOvers(actualBallsCounted);

      // 3. Update States
      setAnalytics(newAnalytics);

      setHistory(h => [...h, { 
        balls: actualBallsCounted, 
        score: newScore, 
        wickets: newWickets, 
        winProbability: newAnalytics.outputs.winProbability 
      }]);

      setEvents(ev => [...ev, { 
        ...enrichedBall, 
        turningPoint: ball.isWicket ? "Wicket" : ball.runs >= 4 ? "Boundary" : null 
      }]);

      return {
        score: newScore,
        wickets: newWickets,
        balls: actualBallsCounted
      };
    });
  }, [analytics]);

  // Effect for Auto-Simulation
  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        processNextBall();
      }, 2000); // 2 seconds per ball
    }
    return () => clearInterval(timer);
  }, [isRunning, processNextBall]);

  const togglePlay = () => setIsRunning(!isRunning);
  const handleSimulateScenario = (customBall) => processNextBall(customBall);

  const matchOver = matchState.wickets >= 10 || matchState.balls >= TOTAL_BALLS || matchState.score >= TARGET_SCORE;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🏏 Simulated Match Intelligence</h1>
        {matchOver && <div className="match-status-badge">Match Ended</div>}
      </header>

      <div className="dashboard-grid">
        <div className="left-column">
          <Scoreboard 
            score={matchState.score} 
            wickets={matchState.wickets} 
            balls={matchState.balls} 
            target={TARGET_SCORE}
            crr={parseFloat(analytics.inputs.crr || 0)}
            rrr={parseFloat(analytics.inputs.rrr || 0)}
          />
          <ProbabilityChart history={history} />
          <WhatIfSimulator 
            isRunning={isRunning} 
            onTogglePlay={togglePlay} 
            onSimulateScenario={handleSimulateScenario}
          />
        </div>
        
        <div className="right-column">
          <Insights 
            momentum={analytics.outputs.momentum}
            predictedScore={analytics.outputs.predictedScore}
            explainability={analytics.outputs.explainability}
          />
          <LiveCommentary events={events} />
        </div>
      </div>

      <DataTransparencyPanel 
        inputs={analytics.inputs}
        calculations={analytics.calculations}
        outputs={analytics.outputs}
      />
    </div>
  );
}

export default App;
