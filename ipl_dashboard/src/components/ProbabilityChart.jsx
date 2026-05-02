import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

export default function ProbabilityChart({ history }) {
  // Map history to chart format
  const data = history.map((h) => ({
    ball: h.balls,
    probability: h.winProbability,
    score: `${h.score}/${h.wickets}`
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">Ball: {label}</p>
          <p className="prob">Team B Win Prob: <strong>{payload[0].value}%</strong></p>
          <p className="desc">Score: {payload[0].payload.score}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <h3>Win Probability (Team B)</h3>
      <div className="chart-wrapper" style={{ height: 300, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis dataKey="ball" stroke="#888" label={{ value: 'Balls', position: 'insideBottomRight', offset: -5 }} />
            <YAxis domain={[0, 100]} stroke="#888" tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={50} stroke="#555" strokeDasharray="3 3" />
            <Line 
              type="monotone" 
              dataKey="probability" 
              stroke="#00e676" 
              strokeWidth={3} 
              dot={false}
              activeDot={{ r: 8 }}
              isAnimationActive={false} // Disable to avoid jitter on every ball
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
