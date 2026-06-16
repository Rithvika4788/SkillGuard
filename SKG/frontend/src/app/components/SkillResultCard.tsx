import { Card } from "./Card";

interface SkillResult {
  id: string;
  skillName: string;
  score: number;
  riskPercentage: number;
  riskLevel: "Low" | "Medium" | "High";
  recommendation: string;
}

interface SkillResultCardProps {
  skill: SkillResult;
}

export function SkillResultCard({ skill }: SkillResultCardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case "Low":
        return "text-success bg-success/10 border-success/30";
      case "Medium":
        return "text-warning bg-warning/10 border-warning/30";
      case "High":
        return "text-destructive bg-destructive/10 border-destructive/30";
      default:
        return "text-muted bg-muted/10 border-muted/30";
    }
  };

  return (
    <Card>
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-lg">{skill.skillName}</h4>
        <div
          className={`px-3 py-1 rounded-full text-sm border ${getRiskColor(skill.riskLevel)}`}
        >
          {skill.riskLevel} Risk
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{skill.score}</div>
          <div className="text-xs text-muted-foreground">Score</div>
        </div>

        <div className="w-px h-10 bg-border"></div>

        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{skill.riskPercentage}%</div>
          <div className="text-xs text-muted-foreground">Risk</div>
        </div>
      </div>

      <div className="pt-3 border-t border-border">
        <p className="text-sm text-muted-foreground">{skill.recommendation}</p>
      </div>
    </Card>
  );
}
