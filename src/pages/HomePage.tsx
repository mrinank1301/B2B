
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import FileUpload from "@/components/FileUpload";
import LinkGenerator from "@/components/LinkGenerator";

const HomePage = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [aiInstructions, setAiInstructions] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const userName = "Ganesh"; // This would come from authentication context

  const handleFileSelected = (file: File) => {
    setSelectedFile(file);
    // In a real application, you would upload this file to your server
    console.log("File selected:", file.name);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome {userName}!</h1>
        <h2 className="text-xl text-gray-600 mt-1">Generate Interview Link</h2>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-3">Upload file</h3>
          <FileUpload onFileSelected={handleFileSelected} />
        </div>

        <div>
          <h3 className="text-lg font-medium mb-3">Description</h3>
          <Input
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Looking for a 2+ years experienced Java backend developer"
            className="w-full"
          />
        </div>

        <div>
          <h3 className="text-lg font-medium mb-3">Instructions to AI</h3>
          <Textarea
            value={aiInstructions}
            onChange={(e) => setAiInstructions(e.target.value)}
            placeholder="Ask strictly based on Java OOPs, Don't reveal right answers, Focus on DS & Algo"
            className="min-h-32 w-full"
          />
        </div>

        <div>
          <LinkGenerator
            jobDescription={jobDescription}
            aiInstructions={aiInstructions}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
