import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, Loader2 } from "lucide-react";
import type { ResumeAnalysis } from "@shared/schema";

interface FileUploadProps {
  onAnalysisComplete: (analysis: ResumeAnalysis) => void;
}

export default function FileUpload({ onAnalysisComplete }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const validateFile = (file: File): string | null => {
    if (file.type !== 'application/pdf') {
      return 'Please upload a PDF file only.';
    }
    if (file.size > 5 * 1024 * 1024) {
      return 'File size must be less than 5MB.';
    }
    return null;
  };

  const handleFileSelect = (file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }
    
    setError(null);
    setSelectedFile(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const uploadAndAnalyze = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('resume', selectedFile);

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      setIsAnalyzing(true);
      
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Upload failed');
      }

      const result = await response.json();
      
      if (result.success) {
        onAnalysisComplete(result.analysis);
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        toast({
          title: "Analysis Complete",
          description: "Your resume has been successfully analyzed.",
        });
      } else {
        throw new Error('Analysis failed');
      }

    } catch (error) {
      console.error('Upload error:', error);
      setError(error instanceof Error ? error.message : 'Upload failed');
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : 'An error occurred during upload.',
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      setIsAnalyzing(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      <div 
        className="border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors cursor-pointer hover:bg-accent"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
        data-testid="upload-zone"
      >
        <div className="flex flex-col items-center">
          <Upload className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-sm font-medium mb-2">Drop your resume here</h3>
          <p className="text-xs text-muted-foreground mb-4">or click to browse files</p>
          <p className="text-xs text-muted-foreground">PDF files only, max 5MB</p>
        </div>
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden" 
          accept=".pdf" 
          onChange={handleFileInputChange}
          data-testid="file-input"
        />
      </div>

      {/* Selected File */}
      {selectedFile && (
        <div className="flex items-center justify-between p-3 bg-accent rounded-lg" data-testid="selected-file">
          <div className="flex items-center space-x-3">
            <FileText className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm font-medium" data-testid="file-name">{selectedFile.name}</p>
              <p className="text-xs text-muted-foreground">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <Button 
            onClick={uploadAndAnalyze}
            disabled={isUploading || isAnalyzing}
            data-testid="button-analyze"
          >
            {(isUploading || isAnalyzing) ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {isAnalyzing ? 'Analyzing...' : 'Uploading...'}
              </>
            ) : (
              'Analyze Resume'
            )}
          </Button>
        </div>
      )}

      {/* Upload Progress */}
      {isUploading && (
        <div className="space-y-2" data-testid="upload-progress">
          <div className="flex justify-between text-sm">
            <span>Upload Progress</span>
            <span>{uploadProgress}%</span>
          </div>
          <Progress value={uploadProgress} />
        </div>
      )}

      {/* Analysis Status */}
      {isAnalyzing && (
        <Alert data-testid="analysis-status">
          <Loader2 className="w-4 h-4 animate-spin" />
          <AlertDescription>
            Analyzing resume with AI... This may take a few moments.
          </AlertDescription>
        </Alert>
      )}

      {/* Error Display */}
      {error && (
        <Alert variant="destructive" data-testid="error-message">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
