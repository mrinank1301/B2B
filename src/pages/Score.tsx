import React, { useState } from 'react';
import Logo from '../components/Logo';
import ProgressIndicator from '../components/ProgressIndicator';
import InterviewQuestion from '../components/InterviewQuestion';
import CandidateProfile from '../components/CandidateProfile';
import InterviewActions from '../components/InterviewActions';
import ScoreDisplay from '../components/ScoreDisplay';

const Score = () => {
  const [currentRound, setCurrentRound] = useState('behavioral');
  const [showScore, setShowScore] = useState(true);

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with logo, progress indicator, and timer */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <Logo/>
          <div className="flex-grow px-8 max-w-md mx-auto md:mx-0">
            <ProgressIndicator currentRound={currentRound} />
          </div>
          <div className="text-right mt-4 md:mt-0">
            <div className="text-sm text-gray-600">Total interview time : </div>
            <div className="flex items-center justify-end">
              <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-2">
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              </div>
              <span className="font-medium">02:20</span>
            </div>
          </div>
        </div>

        {/* Main content - Interview area or Score */}
        {showScore ? (
            <div>
          <ScoreDisplay score={80} maxScore={100} />
          <p className='text-center text-gray-500'>Your interview has been ended you can now close the link</p>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left side - Candidate video & question */}
            <div className="w-full lg:w-3/5">
              <div className="bg-gray-100 rounded-lg overflow-hidden mb-6">
                <img 
                  src="/lovable-uploads/7208f8b0-27ec-4c85-8497-320915b6db31.png" 
                  alt="Interview Video" 
                  className="w-full object-cover"
                  style={{ height: "300px", objectPosition: "top" }}
                />
              </div>
              <InterviewQuestion />
            </div>

            {/* Right side - Profile & actions */}
            <div className="w-full lg:w-2/5 flex flex-col h-full">
              <CandidateProfile />
              <div className="mt-4 flex-grow flex flex-col">
                <InterviewActions />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Score;
