import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, TrendingUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ResumeAnalysis } from "@shared/schema";

interface DetailsModalProps {
  analysis: ResumeAnalysis | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function DetailsModal({ analysis, isOpen, onClose }: DetailsModalProps) {
  if (!analysis) return null;

  const personalInfo = analysis.personalInfo as any;
  const skills = analysis.skills as any;
  const feedback = analysis.feedback as any;
  const upskillingSkills = analysis.upskillingSkills as any[];
  const rating = parseFloat(analysis.overallRating);
  
  const circleCircumference = 2 * Math.PI * 40;
  const strokeDashoffset = circleCircumference - (rating / 10) * circleCircumference;

  const formatDate = (date: Date | string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-destructive text-destructive-foreground';
      case 'Medium': return 'bg-warning text-white';
      case 'Low': return 'bg-muted text-muted-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-4xl max-h-[90vh] overflow-hidden"
        data-testid="details-modal"
      >
        <DialogHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle data-testid="modal-title">
                {personalInfo?.name || 'Unknown'} - Resume Analysis
              </DialogTitle>
              <p className="text-sm text-muted-foreground" data-testid="modal-timestamp">
                {analysis.createdAt ? formatDate(analysis.createdAt) : 'Unknown date'}
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onClose}
              data-testid="button-close-modal"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-6">
            {/* Rating Overview (Compact Version) */}
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="8"/>
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      fill="none" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth="8"
                      strokeDasharray={circleCircumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold" data-testid="modal-rating">{rating}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Overall Rating</p>
              </div>
              <div className="grid grid-cols-4 gap-4 flex-1">
                <div className="text-center">
                  <div className="text-sm font-semibold text-primary">
                    {(analysis.workExperience as any[])?.length || 0} Jobs
                  </div>
                  <div className="text-xs text-muted-foreground">Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-primary">
                    {(skills?.technical?.length || 0) + (skills?.soft?.length || 0)} Skills
                  </div>
                  <div className="text-xs text-muted-foreground">Identified</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-primary">
                    {(analysis.projects as any[])?.length || 0} Projects
                  </div>
                  <div className="text-xs text-muted-foreground">Listed</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-primary">
                    {(analysis.certifications as string[])?.length || 0} Certs
                  </div>
                  <div className="text-xs text-muted-foreground">Certifications</div>
                </div>
              </div>
            </div>

            {/* Personal Information (Compact) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-accent rounded-lg">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Name</label>
                <p className="text-sm" data-testid="modal-personal-name">{personalInfo?.name || 'Not provided'}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Email</label>
                <p className="text-sm" data-testid="modal-personal-email">{personalInfo?.email || 'Not provided'}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Phone</label>
                <p className="text-sm" data-testid="modal-personal-phone">{personalInfo?.phone || 'Not provided'}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">LinkedIn</label>
                <p className="text-sm" data-testid="modal-personal-linkedin">{personalInfo?.linkedin || 'Not provided'}</p>
              </div>
            </div>

            {/* Skills (Compact) */}
            <div>
              <h4 className="text-sm font-semibold mb-3">Skills Overview</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-primary mb-2 block">Technical Skills</label>
                  <div className="flex flex-wrap gap-1" data-testid="modal-technical-skills">
                    {skills?.technical?.map((skill: string, index: number) => (
                      <Badge key={index} variant="secondary" className="bg-primary/10 text-primary text-xs">
                        {skill}
                      </Badge>
                    )) || <p className="text-sm text-muted-foreground">No technical skills identified</p>}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-success mb-2 block">Soft Skills</label>
                  <div className="flex flex-wrap gap-1" data-testid="modal-soft-skills">
                    {skills?.soft?.map((skill: string, index: number) => (
                      <Badge key={index} variant="secondary" className="bg-success/10 text-success text-xs">
                        {skill}
                      </Badge>
                    )) || <p className="text-sm text-muted-foreground">No soft skills identified</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Feedback Summary */}
            <div>
              <h4 className="text-sm font-semibold mb-3">AI Feedback Summary</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-warning mb-2 block flex items-center">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Key Improvements
                  </label>
                  <ul className="text-xs space-y-1 text-muted-foreground" data-testid="modal-improvements">
                    {feedback?.improvementAreas?.map((area: any, index: number) => (
                      <li key={index}>• {area.title}</li>
                    )) || <li>No improvement areas identified</li>}
                  </ul>
                </div>
                <div>
                  <label className="text-xs font-medium text-primary mb-2 block flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Recommended Skills
                  </label>
                  <div className="flex flex-wrap gap-1" data-testid="modal-recommended-skills">
                    {upskillingSkills?.slice(0, 6).map((skill: any, index: number) => (
                      <Badge key={index} variant="secondary" className="bg-primary/10 text-primary text-xs">
                        {skill.name}
                      </Badge>
                    )) || <p className="text-xs text-muted-foreground">No recommendations</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
