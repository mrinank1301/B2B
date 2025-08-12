import OnboardingForm from "@/components/OnboardingForm"

function InterviewPage() {
  return (
    <div className="flex flex-col lg:flex-row h-screen ">
      {/* Left sidebar with blue background and robot hand image */}
      <div className="w-full lg:w-1/2 bg-jobspring-blue flex flex-col justify-between relative ">
          <img 
            src="/formImg.svg" 
            alt="Robot hand" 
            className="w-full max-w-[1000px] object-contain"
          />
      </div>
      
      {/* Right side with the form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center pt-72">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Candidate Onboarding</h1>
          <p className="text-gray-600 mb-8">Please complete this form to begin your AI interview</p>
          
          <OnboardingForm />
        </div>
      </div>
    </div>
  )
}

export default InterviewPage