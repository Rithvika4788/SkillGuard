import { Card } from "./Card";
import { Target, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

interface DashboardViewProps {
  readinessScore: number;
  skillsCount: number;
  weakSkillsCount: number;
}

export function DashboardView({
  readinessScore,
  skillsCount,
  weakSkillsCount,
}: DashboardViewProps) {
  const strongSkillsCount = skillsCount - weakSkillsCount;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="mb-2">Dashboard Overview</h2>
        <p className="text-muted-foreground">Monitor your skill development and readiness status</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Readiness Score Card */}
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Overall Readiness</p>
              <div className="text-4xl font-bold text-primary mb-1">{readinessScore}%</div>
              <p className="text-xs text-muted-foreground">Average across all skills</p>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg">
              <Target className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        {/* Total Skills Card */}
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Total Skills</p>
              <div className="text-4xl font-bold text-foreground mb-1">{skillsCount}</div>
              <p className="text-xs text-muted-foreground">Skills being tracked</p>
            </div>
            <div className="p-3 bg-accent/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </Card>

        {/* Weak Skills Card */}
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">High Risk Skills</p>
              <div className="text-4xl font-bold text-destructive mb-1">{weakSkillsCount}</div>
              <p className="text-xs text-muted-foreground">Need immediate attention</p>
            </div>
            <div className="p-3 bg-destructive/10 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
          </div>
        </Card>

        {/* Strong Skills Card */}
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Strong Skills</p>
              <div className="text-4xl font-bold text-success mb-1">{strongSkillsCount}</div>
              <p className="text-xs text-muted-foreground">Low risk, well maintained</p>
            </div>
            <div className="p-3 bg-success/10 rounded-lg">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
          </div>
        </Card>
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="mb-4">Quick Insights</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-success/5 rounded-lg border border-success/20">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
              <p className="text-sm">
                {strongSkillsCount} skills are performing well and maintained regularly
              </p>
            </div>
            {weakSkillsCount > 0 && (
              <div className="flex items-center gap-3 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0" />
                <p className="text-sm">
                  {weakSkillsCount} skills require immediate practice to reduce risk
                </p>
              </div>
            )}
            <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
              <Target className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-sm">
                Your overall readiness score is {readinessScore}% - {readinessScore >= 80 ? "Excellent!" : readinessScore >= 60 ? "Good, keep improving" : "Focus on practice"}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4">Recommendations</h3>
          <div className="space-y-3">
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm font-medium mb-1">Daily Practice</p>
              <p className="text-xs text-muted-foreground">
                Spend at least 30 minutes daily on your weakest skills
              </p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm font-medium mb-1">Project-Based Learning</p>
              <p className="text-xs text-muted-foreground">
                Build real projects to strengthen your practical experience
              </p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm font-medium mb-1">Regular Review</p>
              <p className="text-xs text-muted-foreground">
                Review and update your skills weekly to track progress
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
