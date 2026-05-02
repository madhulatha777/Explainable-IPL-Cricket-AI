import React from 'react';
import { TrendingUp, TrendingDown, Target, Brain } from 'lucide-react';

export default function Insights({ momentum, predictedScore, explainability }) {
  const isHighMomentum = momentum === 'High Momentum (Batting)';
  const isMomentumShift = momentum === 'Momentum Shift (Bowling)';

  return (
    <div className="insights-panel">
      <h3><Brain className="icon" size={20} /> AI Match Insights</h3>
      
      <div className="insight-cards">
        <div className={`insight-card momentum ${isHighMomentum ? 'positive' : isMomentumShift ? 'negative' : 'neutral'}`}>
          <div className="card-header">
            {isHighMomentum ? <TrendingUp size={18} /> : isMomentumShift ? <TrendingDown size={18} /> : <TrendingUp size={18} />}
            <span>Momentum</span>
          </div>
          <div className="card-value">{momentum}</div>
        </div>

        <div className="insight-card projection">
          <div className="card-header">
            <Target size={18} />
            <span>Projected Final Score</span>
          </div>
          <div className="card-value">{predictedScore}</div>
        </div>
      </div>

      <div className="explainability-box">
        <h4>Latest Analysis</h4>
        <p className="explanation-text">{explainability}</p>
      </div>
    </div>
  );
}
