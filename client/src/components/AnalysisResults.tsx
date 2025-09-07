import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Star, TrendingUp } from "lucide-react";
import type { ResumeAnalysis } from "@shared/schema";

interface AnalysisResultsProps {
  analysis: ResumeAnalysis;
}

export default function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const personalInfo = analysis.personalInfo as any;
  const skills = analysis.skills as any;
  const workExperience = analysis.workExperience as any[];
  const feedback = analysis.feedback as any;
  const upskillingSkills = analysis.upskillingSkills as any[];
  const rating = parseFloat(analysis.overallRating);
  
  // Calculate rating circle stroke
  const circleCircumference = 2 * Math.PI * 45;
  const strokeDashoffset = circleCircumference - (rating / 10) * circleCircumference;

  const formatDate = (date: Date) => {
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
    <div className="space-y-6" data-testid="analysis-results">
      {/* Rating Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Resume Analysis</CardTitle>
            <div className="text-xs text-muted-foreground" data-testid="analysis-timestamp">
              {analysis.createdAt ? formatDate(analysis.createdAt) : ''}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Overall Rating */}
            <div className="text-center">
              <div className="relative w-20 h-20 mx-auto mb-3">
                <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(var(--muted))" strokeWidth="6"/>
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="45" 
                    fill="none" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth="6"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold" data-testid="overall-rating">{rating}</span>
                </div>
              </div>
              <h3 className="text-sm font-medium">Overall Rating</h3>
              <p className="text-xs text-muted-foreground">out of 10</p>
            </div>

            {/* Quick Stats */}
            <div className="md:col-span-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-accent rounded-lg">
                  <div className="text-lg font-semibold text-primary" data-testid="stat-experience">
                    {workExperience?.length || 0} Jobs
                  </div>
                  <div className="text-xs text-muted-foreground">Experience</div>
                </div>
                <div className="text-center p-3 bg-accent rounded-lg">
                  <div className="text-lg font-semibold text-primary" data-testid="stat-skills">
                    {(skills?.technical?.length || 0) + (skills?.soft?.length || 0)} Skills
                  </div>
                  <div className="text-xs text-muted-foreground">Identified</div>
                </div>
                <div className="text-center p-3 bg-accent rounded-lg">
                  <div className="text-lg font-semibold text-primary" data-testid="stat-projects">
                    {(analysis.projects as any[])?.length || 0} Projects
                  </div>
                  <div className="text-xs text-muted-foreground">Listed</div>
                </div>
                <div className="text-center p-3 bg-accent rounded-lg">
                  <div className="text-lg font-semibold text-primary" data-testid="stat-certifications">
                    {(analysis.certifications as string[])?.length || 0} Certs
                  </div>
                  <div className="text-xs text-muted-foreground">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Full Name</label>
              <p className="text-sm mt-1" data-testid="personal-name">{personalInfo?.name || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <p className="text-sm mt-1" data-testid="personal-email">{personalInfo?.email || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Phone</label>
              <p className="text-sm mt-1" data-testid="personal-phone">{personalInfo?.phone || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">LinkedIn</label>
              <p className="text-sm mt-1" data-testid="personal-linkedin">{personalInfo?.linkedin || 'Not provided'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Skills Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Technical Skills */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-primary">Technical Skills</h4>
              <div className="flex flex-wrap gap-2" data-testid="technical-skills">
                {skills?.technical?.map((skill: string, index: number) => (
                  <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                    {skill}
                  </Badge>
                )) || <p className="text-sm text-muted-foreground">No technical skills identified</p>}
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-success">Soft Skills</h4>
              <div className="flex flex-wrap gap-2" data-testid="soft-skills">
                {skills?.soft?.map((skill: string, index: number) => (
                  <Badge key={index} variant="secondary" className="bg-success/10 text-success">
                    {skill}
                  </Badge>
                )) || <p className="text-sm text-muted-foreground">No soft skills identified</p>}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Feedback */}
      <Card>
        <CardHeader>
          <CardTitle>AI-Generated Feedback</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Improvement Areas */}
          <div>
            <h4 className="text-sm font-medium mb-3 flex items-center text-warning">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Areas for Improvement
            </h4>
            <div className="space-y-2" data-testid="improvement-areas">
              {feedback?.improvementAreas?.map((area: any, index: number) => (
                <Alert key={index} className="border-warning/20 bg-warning/5">
                  <AlertDescription>
                    <p className="font-medium text-sm">{area.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{area.description}</p>
                  </AlertDescription>
                </Alert>
              )) || <p className="text-sm text-muted-foreground">No improvement areas identified</p>}
            </div>
          </div>

          {/* Upskilling Suggestions */}
          <div>
            <h4 className="text-sm font-medium mb-3 flex items-center text-primary">
              <TrendingUp className="w-4 h-4 mr-2" />
              Recommended Skills to Learn
            </h4>
            <div className="grid md:grid-cols-2 gap-3" data-testid="upskilling-skills">
              {upskillingSkills?.map((skill: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div>
                    <p className="text-sm font-medium">{skill.name}</p>
                    <p className="text-xs text-muted-foreground">{skill.category}</p>
                    {skill.description && (
                      <p className="text-xs text-muted-foreground mt-1">{skill.description}</p>
                    )}
                  </div>
                  <Badge className={getPriorityColor(skill.priority)}>
                    {skill.priority} Priority
                  </Badge>
                </div>
              )) || <p className="text-sm text-muted-foreground">No upskilling recommendations</p>}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Work Experience */}
      <Card>
        <CardHeader>
          <CardTitle>Work Experience</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4" data-testid="work-experience">
            {workExperience?.map((job: any, index: number) => (
              <div key={index} className="border-l-2 border-primary pl-4 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h4 className="text-sm font-semibold">{job.jobTitle}</h4>
                  <span className="text-xs text-muted-foreground">{job.duration}</span>
                </div>
                <p className="text-sm text-primary mb-2">{job.company}</p>
                <p className="text-xs text-muted-foreground">{job.description}</p>
              </div>
            )) || <p className="text-sm text-muted-foreground">No work experience found</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
