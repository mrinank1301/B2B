import React from 'react';

interface ScoreDisplayProps {
  score: number;
  maxScore: number;
}

const ScoreDisplay = ({ score, maxScore }: ScoreDisplayProps) => {
  const percentage = (score / maxScore) * 100;
  const strokeWidth = 12;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="flex flex-col items-center my-16">
      <h2 className="text-xl font-semibold mb-8 text-center">Your Score</h2>
      <div className="relative w-44 h-44 flex items-center justify-center">
        <svg width="100%" height="100%" viewBox="0 0 180 180">
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="#f0f0f0"
            strokeWidth={strokeWidth}
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="#2222dd"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 90 90)"
          />
        </svg>
        <div className="absolute text-xl font-medium">
          {score}/{maxScore}
        </div>
      </div>
    </div>
  );
};

export default ScoreDisplay;