import React from 'react';
import { Database, Calculator, Activity } from 'lucide-react';

export default function DataTransparencyPanel({ inputs, calculations, outputs }) {
  if (!inputs) return null;

  return (
    <div className="transparency-panel">
      <h3><Database className="icon" size={20} /> Data Transparency & Math</h3>
      <p className="helper-text">Real-time view into the AI Model's variables and outputs.</p>

      <div className="transparency-grid">
        <div className="t-card inputs">
          <div className="t-header"><Activity size={16}/> Live Inputs</div>
          <div className="t-row"><span>Runs Scored</span> <strong>{inputs.score}</strong></div>
          <div className="t-row"><span>Wickets Lost</span> <strong>{inputs.wickets}</strong></div>
          <div className="t-row"><span>Overs Bowled</span> <strong>{inputs.rawOvers}</strong></div>
          <div className="t-row"><span>Target Score</span> <strong>{inputs.target}</strong></div>
          <div className="t-row highlight"><span>Current Run Rate</span> <strong>{inputs.crr}</strong></div>
          <div className="t-row highlight"><span>Required Rate</span> <strong>{inputs.rrr}</strong></div>
        </div>

        <div className="t-card calculations">
          <div className="t-header"><Calculator size={16}/> Intermediate Math</div>
          <div className="t-row"><span>Balls Remaining</span> <strong>{calculations.ballsRemaining}</strong></div>
          <div className="t-row"><span>Runs Needed</span> <strong>{calculations.runsNeeded}</strong></div>
          <div className="t-row"><span>Resource Score (0-100)</span> <strong>{calculations.resourceScore}</strong></div>
          <div className="t-row"><span>Wicket Penalty factor</span> <strong>{calculations.wicketPenalty.toFixed(2)}x</strong></div>
          <div className="t-row"><span>Momentum Rating</span> <strong>{calculations.momentumScore}</strong></div>
        </div>

        <div className="t-card outputs">
          <div className="t-header"><Activity size={16}/> Model Outputs</div>
          <div className="t-row highlight-output">
            <span>Win Probability</span> 
            <strong className={outputs.winProbability > 50 ? 'positive' : 'negative'}>
              {outputs.winProbability}%
            </strong>
          </div>
          <div className="t-row highlight-output">
            <span>Projected Final Score</span> 
            <strong>{outputs.predictedScore}</strong>
          </div>
          <div className="t-row"><span>Match Phase</span> <strong>{outputs.phase}</strong></div>
        </div>
      </div>
    </div>
  );
}
