import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FileUpload from "@/components/FileUpload";
import AnalysisResults from "@/components/AnalysisResults";
import HistoryTable from "@/components/HistoryTable";
import DetailsModal from "@/components/DetailsModal";
import { useQuery } from "@tanstack/react-query";
import type { ResumeAnalysis } from "@shared/schema";

export default function Home() {
  const [currentAnalysis, setCurrentAnalysis] = useState<ResumeAnalysis | null>(null);
  const [selectedAnalysis, setSelectedAnalysis] = useState<ResumeAnalysis | null>(null);
  const [showModal, setShowModal] = useState(false);
  
  const { data: analyses, refetch: refetchAnalyses } = useQuery({
    queryKey: ['/api/analyses'],
  });

  const handleAnalysisComplete = (analysis: ResumeAnalysis) => {
    setCurrentAnalysis(analysis);
    refetchAnalyses();
  };

  const handleViewDetails = (analysis: ResumeAnalysis) => {
    setSelectedAnalysis(analysis);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center" data-testid="app-logo">
                <svg className="w-5 h-5 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-semibold" data-testid="app-title">Resume Analyzer</h1>
                <p className="text-sm text-muted-foreground">AI-Powered Resume Analysis Tool</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <Tabs defaultValue="analysis" className="w-full">
          <TabsList className="mb-8" data-testid="tab-navigation">
            <TabsTrigger value="analysis" data-testid="tab-analysis">Live Resume Analysis</TabsTrigger>
            <TabsTrigger value="history" data-testid="tab-history">Historical Viewer</TabsTrigger>
          </TabsList>

          <TabsContent value="analysis" className="space-y-6" data-testid="analysis-tab">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Upload Section */}
              <div className="lg:col-span-1">
                <Card className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Upload Resume</h2>
                  <FileUpload onAnalysisComplete={handleAnalysisComplete} />
                </Card>
              </div>

              {/* Results Section */}
              <div className="lg:col-span-2">
                {currentAnalysis ? (
                  <AnalysisResults analysis={currentAnalysis} />
                ) : (
                  <Card className="p-8 text-center">
                    <div className="text-muted-foreground">
                      <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                      </svg>
                      <h3 className="text-lg font-medium mb-2">No Analysis Yet</h3>
                      <p className="text-sm">Upload a resume to see the AI-powered analysis results here.</p>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" data-testid="history-tab">
            <HistoryTable 
              analyses={analyses || []} 
              onViewDetails={handleViewDetails}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Details Modal */}
      <DetailsModal 
        analysis={selectedAnalysis}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}
