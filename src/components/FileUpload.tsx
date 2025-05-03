
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface FileUploadProps {
  onFileSelected: (file: File) => void;
}

const FileUpload = ({ onFileSelected }: FileUploadProps) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        if (file.type !== "application/pdf") {
          toast.error("Please upload a PDF file");
          return;
        }
        
        setFileName(file.name);
        onFileSelected(file);
        toast.success("File uploaded successfully");
      }
    },
    [onFileSelected]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1,
  });

  const handleClearFile = () => {
    setFileName(null);
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer transition-colors ${
          isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-2">
          <Upload className="h-10 w-10 text-blue-500" />
          <p className="text-gray-700 font-medium">
            Drag & drop or click to upload
          </p>
          <p className="text-sm text-gray-500">
            Upload job requirement PDF (e.g., Java Developer)
          </p>
        </div>
      </div>
      
      {fileName && (
        <div className="mt-4 p-3 bg-blue-50 rounded-md flex items-center justify-between">
          <span className="text-sm text-blue-700">{fileName}</span>
          <Button variant="ghost" size="sm" onClick={handleClearFile}>
            Remove
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
