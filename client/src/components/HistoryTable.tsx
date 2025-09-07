import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import type { ResumeAnalysis } from "@shared/schema";

interface HistoryTableProps {
  analyses: ResumeAnalysis[];
  onViewDetails: (analysis: ResumeAnalysis) => void;
}

export default function HistoryTable({ analyses, onViewDetails }: HistoryTableProps) {
  const formatDate = (date: Date | string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 8) return 'text-success';
    if (rating >= 6) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <Card data-testid="history-table">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Analysis History</CardTitle>
          <div className="text-sm text-muted-foreground" data-testid="history-count">
            Showing {analyses.length} of {analyses.length} analyses
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {analyses.length === 0 ? (
          <div className="p-8 text-center" data-testid="empty-state">
            <div className="text-muted-foreground">
              <Star className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No Analyses Yet</h3>
              <p className="text-sm">Upload and analyze your first resume to see the history here.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Email</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">File Name</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Rating</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Date</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {analyses.map((analysis) => {
                  const personalInfo = analysis.personalInfo as any;
                  const rating = parseFloat(analysis.overallRating);
                  
                  return (
                    <tr 
                      key={analysis.id} 
                      className="hover:bg-accent/50 transition-colors"
                      data-testid={`row-analysis-${analysis.id}`}
                    >
                      <td className="py-4 px-6">
                        <div className="font-medium text-sm" data-testid={`name-${analysis.id}`}>
                          {personalInfo?.name || 'Unknown'}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-muted-foreground" data-testid={`email-${analysis.id}`}>
                          {personalInfo?.email || 'Not provided'}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm" data-testid={`filename-${analysis.id}`}>
                          {analysis.fileName}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-medium ${getRatingColor(rating)}`} data-testid={`rating-${analysis.id}`}>
                            {rating}
                          </span>
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-muted-foreground" data-testid={`date-${analysis.id}`}>
                          {analysis.createdAt ? formatDate(analysis.createdAt) : 'Unknown'}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => onViewDetails(analysis)}
                          data-testid={`button-details-${analysis.id}`}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
