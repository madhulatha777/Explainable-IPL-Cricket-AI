import React from 'react';
import { formatOvers } from '../utils/matchSimulator';

export default function LiveCommentary({ events }) {
  // Reversing events so the newest is at the top
  const reversedEvents = [...events].reverse();

  return (
    <div className="commentary-panel">
      <h3>Live Events</h3>
      <div className="feed">
        {reversedEvents.length === 0 ? (
          <div className="empty-state">Match is about to start...</div>
        ) : (
          reversedEvents.map((ev, idx) => {
            const isTurningPoint = !!ev.turningPoint;
            
            return (
              <div key={idx} className={`event-item ${ev.isWicket ? 'wicket-event' : ''} ${ev.runs >= 4 ? 'boundary-event' : ''}`}>
                <div className="event-meta">
                  <span className="over-label">{formatOvers(ev.balls)}</span>
                  <span className={`ball-outcome ${ev.label === 'W' ? 'w' : ev.runs >= 4 ? 'boundary' : 'dot'}`}>
                    {ev.label}
                  </span>
                </div>
                <div className="event-details">
                  <p className="main-desc">
                    {ev.isWicket ? 'WICKET! What a breakthrough.' : 
                     ev.runs === 6 ? 'SIX! Smashed out of the park.' : 
                     ev.runs === 4 ? 'FOUR! Great shot to the boundary.' : 
                     ev.runs === 0 ? 'Dot ball. Good bowling.' : 
                     `${ev.runs} run${ev.runs > 1 ? 's' : ''} taken.`}
                  </p>
                  {isTurningPoint && (
                    <div className="turning-point-badge">🔥 {ev.turningPoint}</div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
