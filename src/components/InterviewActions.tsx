import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const InterviewActions = () => {
    const navigate=useNavigate()
  return (
    <div className="space-y-4">
      <Button 
        className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4"
        onClick={()=>navigate("/interview/score")}
      >
        🚪 Exit Interview
      </Button>
      
      <Button 
        variant="outline" 
        className="w-full border-gray-300 py-4"
      >
        Evaluation Criteria
      </Button>
    </div>
  );
};

export default InterviewActions;