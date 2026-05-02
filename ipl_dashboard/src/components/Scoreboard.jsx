import React from 'react';
import { formatOvers } from '../utils/matchSimulator';

export default function Scoreboard({ score, wickets, balls, target, crr, rrr }) {
  return (
    <div className="scoreboard-card">
      <div className="teams">
        <div className="team batting">
          <h2>Team B (Chasing)</h2>
          <div className="score">
            {score}/{wickets} <span className="overs">({formatOvers(balls)})</span>
          </div>
        </div>
        <div className="vs">VS</div>
        <div className="team bowling">
          <h2>Team A</h2>
          <div className="target">Target: {target}</div>
        </div>
      </div>
      
      <div className="stats-row">
        <div className="stat-box">
          <span className="label">CRR</span>
          <span className="value">{crr.toFixed(2)}</span>
        </div>
        <div className="stat-box">
          <span className="label">RRR</span>
          <span className="value">{rrr === Infinity ? '0.00' : rrr.toFixed(2)}</span>
        </div>
        <div className="stat-box">
          <span className="label">Needed</span>
          <span className="value">{Math.max(0, target - score)} off {120 - balls}</span>
        </div>
      </div>
    </div>
  );
}
