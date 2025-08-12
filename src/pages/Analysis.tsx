import { ArrowLeft } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";

const Analysis = () => {
    const Navigate=useNavigate()
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button className="mr-4" onClick={()=>Navigate('/users')}>
            <ArrowLeft className="h-6 w-6 " />
          </button>
          <h1 className="text-2xl font-bold ">Candidate Analysis Dashboard</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-gray-700 font-bold mb-4">Basic Information</h2>
              <h3 className="text-xl font-semibold mb-1">Ankit Rao</h3>
              <p className="text-gray-500 text-sm mb-4">ankit.rao@example.com / +91-XXXXXXXXXX</p>
              
              <div className="flex justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">Experience:</p>
                  <p className="font-medium">2.5 years</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Role Applied:</p>
                  <p className="font-medium">Java Developer</p>
                </div>
              </div>
              
              <button className="flex items-center justify-center w-full border border-blue-500 text-blue-500 py-2 rounded-md hover:bg-blue-50 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </button>
            </div>

            {/* Interview Details */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-gray-700 font-bold mb-4">Interview Details</h2>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-5 h-5 mr-3 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span>02 May 2025</span>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-5 h-5 mr-3 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span>Status:</span>
                  <span className="text-green-600 ml-1 font-medium">Passed</span>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-5 h-5 mr-3 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span>Duration: 05:00 minutes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle column - Video Player */}
          <div className="lg:col-span-2">
            <div className="relative bg-black rounded-lg shadow-sm overflow-hidden aspect-video">
              <img
                src="/avatar.svg"
                alt="Interview Video"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <button className="w-16 h-16 bg-white bg-opacity-70 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600 ml-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-center text-white">
                05:00 minutes
              </div>
              <div className="absolute bottom-0 right-0 p-2">
                <div className="bg-white rounded-md shadow-md overflow-hidden h-20 w-20">
                  <img
                    src="/video.svg"
                    alt="Candidate"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {/* Overall AI Score */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-gray-700 font-bold mb-6">Overall AI Score Summary</h2>
            <div className="flex justify-center mb-6">
              <div className="relative w-32 h-32">
                <div className="absolute inset-0 rounded-full border-8 border-blue-100"></div>
                <div className="absolute inset-0 rounded-full border-8 border-blue-600 border-t-transparent  rotate-45"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-blue-600">82%</span>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              The candidate demonstrated strong domain understanding and clear communication with minor usage of filler words.
            </p>
          </div>

          {/* Domain Knowledge */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-gray-700 font-bold mb-6">Domain Knowledge</h2>
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Java OOPs</span>
                  <span className="font-medium">28/30</span>
                </div>
                <Progress value={93} className="h-2 bg-gray-200" indicatorClassName="bg-blue-600" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">DS and Algo</span>
                  <span className="font-medium">25/30</span>
                </div>
                <Progress value={83} className="h-2 bg-gray-200" indicatorClassName="bg-blue-600" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">System Design</span>
                  <span className="font-medium">29/30</span>
                </div>
                <Progress value={97} className="h-2 bg-gray-200" indicatorClassName="bg-blue-600" />
              </div>
            </div>
          </div>

          {/* Communication Metrics */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-gray-700 font-bold mb-6">Communication Metrics</h2>
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Clarity</span>
                  <span className="font-medium">28/30</span>
                </div>
                <Progress value={93} className="h-2 bg-gray-200" indicatorClassName="bg-blue-600" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Eye contact</span>
                  <span className="font-medium">25/30</span>
                </div>
                <Progress value={83} className="h-2 bg-gray-200"  indicatorClassName="bg-blue-600" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Flow</span>
                  <span className="font-medium">29/30</span>
                </div>
                <Progress value={97} className="h-2 bg-gray-200" indicatorClassName="bg-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Behaviour Metrics */}
        <div className="mt-6">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-gray-700 font-bold mb-6">Behaviour metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-500 text-white p-4 rounded-lg">
                <div className="text-2xl font-bold mb-1">12%</div>
                <div className="text-sm mb-1">Repetition</div>
                <div className="text-sm opacity-80">Moderate</div>
              </div>
              <div className="bg-blue-500 text-white p-4 rounded-lg">
                <div className="text-2xl font-bold mb-1">8%</div>
                <div className="text-sm mb-1">Filler words</div>
                <div className="text-sm opacity-80">Low</div>
              </div>
              <div className="bg-blue-500 text-white p-4 rounded-lg">
                <div className="text-2xl font-bold mb-1">10%</div>
                <div className="text-sm mb-1">Weak words</div>
                <div className="text-sm opacity-80">Minimal</div>
              </div>
              <div className="bg-blue-500 text-white p-4 rounded-lg">
                <div className="text-2xl font-bold mb-1">88%</div>
                <div className="text-sm mb-1">Confidence</div>
                <div className="text-sm opacity-80">High</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
