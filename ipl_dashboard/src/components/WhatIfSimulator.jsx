import React from 'react';
import { Play, Pause, FastForward, Wand2 } from 'lucide-react';

export default function WhatIfSimulator({ 
  isRunning, 
  onTogglePlay, 
  onSimulateScenario 
}) {
  return (
    <div className="simulator-panel">
      <div className="controls">
        <button onClick={onTogglePlay} className={`btn ${isRunning ? 'btn-danger' : 'btn-primary'}`}>
          {isRunning ? <><Pause size={16}/> Pause Match</> : <><Play size={16}/> Resume Match</>}
        </button>
        <button className="btn btn-secondary" onClick={() => onSimulateScenario({ runs: 0, isWicket: false, label: '0' })} disabled={isRunning}>
          <FastForward size={16}/> Next Ball
        </button>
      </div>

      <div className="what-if-section">
        <h4 className="flex-center"><Wand2 size={16} style={{marginRight: 8}}/> "What If" Scenarios</h4>
        <p className="helper-text">Pause the match and inject custom events to see how AI predictions shift.</p>
        
        <div className="scenario-buttons">
          <button 
            className="scenario-btn wicket" 
            disabled={isRunning}
            onClick={() => onSimulateScenario({ runs: 0, isWicket: true, label: 'W' })}
          >
            Wicket Next Ball
          </button>
          <button 
            className="scenario-btn boundary" 
            disabled={isRunning}
            onClick={() => onSimulateScenario({ runs: 6, isWicket: false, label: '6' })}
          >
            Six Next Ball
          </button>
          <button 
            className="scenario-btn dot" 
            disabled={isRunning}
            onClick={() => onSimulateScenario({ runs: 0, isWicket: false, label: '0' })}
          >
            Dot Ball
          </button>
        </div>
      </div>
    </div>
  );
}
