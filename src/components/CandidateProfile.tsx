import React from 'react';
import { Progress } from '@/components/ui/progress';

const CandidateProfile = () => {
  return (
    <div className="bg-white  rounded-lg overflow-hidden">
      <div className="flex">
        <div className="w-full">
          <img 
            src="/video.svg" 
            alt="Candidate" 
            className="w-full h-100px object-cover"
            style={{ objectPosition: "right" }}
          />
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-medium text-blue-700">UX Designer</h3>
        </div>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-gray-700">Eye contacting level</span>
              <span className="text-gray-700">: 95%</span>
            </div>
            <Progress className="h-1" value={95} />
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-gray-700">Attention score</span>
              <span className="text-gray-700">: 90%</span>
            </div>
            <Progress className="h-1" value={90} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfile;
