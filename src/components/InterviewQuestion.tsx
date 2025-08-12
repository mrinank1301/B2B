import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

const InterviewQuestion = () => {
  const [isAnswering, setIsAnswering] = useState(false);

  const handleStartAnswering = () => {
    setIsAnswering(true);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="mb-4">
        <div className="text-gray-600 text-sm mb-1">
          1. As a UX designer, can you share a specific example of how you adapted your communication
          style to effectively convey complex design concepts to a non-technical stakeholder?
        </div>
        <div className="flex items-center text-blue-700 text-sm font-medium mt-4">
          Screening round
          <div className="flex items-center ml-auto">
            <Button 
              variant="outline" 
              size="sm" 
              className="mr-2 h-8 rounded-full flex items-center justify-center border-gray-300 text-gray-600"
            >
              <RefreshCw size={16} className="mr-1" />
              skip
            </Button>
            <Button 
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full flex items-center justify-center bg-gray-100 border-gray-300"
            >
              <div className="h-3 w-3 rounded-full border-2 border-gray-600"></div>
            </Button>
          </div>
        </div>
      </div>
      {!isAnswering && (
        <Button 
          className="bg-blue-600 hover:bg-blue-700 text-white flex items-center px-4 py-2 rounded"
          onClick={handleStartAnswering}
        >
          <span className="mr-2">🎙️</span>
          Start Answering
        </Button>
      )}
      {isAnswering && (
        <div className="text-center py-2 text-sm text-gray-600">
          00:30
        </div>
      )}
    </div>
  );
};

export default InterviewQuestion;