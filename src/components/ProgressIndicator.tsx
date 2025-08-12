import React from 'react';

interface ProgressIndicatorProps {
  currentRound: string;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ currentRound }) => {
  const rounds = [
    { id: 'screening', label: 'Screening round' },
    { id: 'technical', label: 'Technical round' },
    { id: 'behavioral', label: 'Behavioral round' },
  ];

  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        {rounds.map((round, index) => (
          <div 
            key={round.id} 
            className={`text-xs text-center ${
              currentRound === round.id ? 'text-blue-700 font-medium' : 'text-gray-600'
            }`}
            style={{ width: '33%' }}
          >
            {round.label}
          </div>
        ))}
      </div>
      <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
        {rounds.map((round, index) => {
          const isActive = rounds.findIndex(r => r.id === currentRound) >= index;
          return (
            <div 
              key={round.id} 
              className={`h-full ${isActive ? 'bg-blue-600' : 'bg-gray-200'}`}
              style={{ width: '33%', marginRight: index < rounds.length - 1 ? '2px' : '0' }}
            ></div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;