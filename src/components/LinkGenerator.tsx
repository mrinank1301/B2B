
import { useState, useEffect } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface LinkGeneratorProps {
  jobDescription: string;
  aiInstructions: string;
}

const LinkGenerator = ({ jobDescription, aiInstructions }: LinkGeneratorProps) => {
  const [generatedLink, setGeneratedLink] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Reset link when inputs change
    setGeneratedLink("");
  }, [jobDescription, aiInstructions]);

  const handleGenerateLink = () => {
    if (!jobDescription.trim() || !aiInstructions.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsGenerating(true);

    // Simulate API call for link generation
    setTimeout(() => {
      const randomString = Math.random().toString(36).substring(2, 10);
      setGeneratedLink(`https://jobspringhiringxyz.org/interview/${randomString}`);
      setIsGenerating(false);
      toast.success("Interview link generated successfully");
    }, 1500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    toast.success("Link copied to clipboard");
  };

  return (
    <div className="w-full">
      <Button
        className="w-full md:w-auto bg-blue-700 hover:bg-blue-800"
        onClick={handleGenerateLink}
        disabled={isGenerating || !jobDescription || !aiInstructions}
      >
        {isGenerating ? "Generating..." : "Generate Link"}
      </Button>

      {generatedLink && (
        <div className="mt-4 flex items-center gap-2">
          <Input
            value={generatedLink}
            readOnly
            className="font-mono text-sm"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={copyToClipboard}
            className="flex-shrink-0"
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default LinkGenerator;
