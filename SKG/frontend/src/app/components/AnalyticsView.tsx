import { Card } from "./Card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

interface SkillResult {
  id: string;
  skillName: string;
  score: number;
  riskPercentage: number;
  riskLevel: "Low" | "Medium" | "High";
  recommendation: string;
}

interface AnalyticsViewProps {
  skillResults: SkillResult[];
}

export function AnalyticsView({ skillResults }: AnalyticsViewProps) {
  // Prepare data for bar chart
  const barChartData = skillResults.map((skill) => ({
    name: skill.skillName,
    score: skill.score,
  }));

  // Prepare data for pie chart
  const lowRisk = skillResults.filter((s) => s.riskLevel === "Low").length;
  const mediumRisk = skillResults.filter((s) => s.riskLevel === "Medium").length;
  const highRisk = skillResults.filter((s) => s.riskLevel === "High").length;

  const pieChartData = [
    { name: "Low Risk", value: lowRisk, color: "hsl(var(--success))" },
    { name: "Medium Risk", value: mediumRisk, color: "hsl(var(--warning))" },
    { name: "High Risk", value: highRisk, color: "hsl(var(--destructive))" },
  ].filter((item) => item.value > 0);
  const getTrend = (skills: any[]) => {
  const map: any = {};

  // group by skill name
  skills.forEach((s) => {
    if (!map[s.skillName]) {
      map[s.skillName] = [];
    }
    map[s.skillName].push(s.score);
  });

  // calculate trend
  const trends = Object.keys(map).map((skill) => {
    const scores = map[skill];

    if (scores.length < 2) {
      return { skill, trend: "New" };
    }

    const last = scores[scores.length - 1];
    const prev = scores[scores.length - 2];

    if (last > prev) return { skill, trend: "Improving 📈" };
    if (last < prev) return { skill, trend: "Declining 📉" };
    return { skill, trend: "Stable ➖" };
  });

  return trends;
 };
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="mb-2">Analytics Dashboard</h2>
        <p className="text-muted-foreground">Visual insights into your skill development</p>
      </div>

      {skillResults.length === 0 ? (
        <Card>
          <div className="py-12 text-center">
            <p className="text-muted-foreground">
              No data available yet. Add some skills to see analytics!
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart - Skill Scores */}
          <Card>
            <h3 className="mb-4">Skill Scores</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  stroke="hsl(var(--border))"
                />
                <YAxis
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  stroke="hsl(var(--border))"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Pie Chart - Risk Distribution */}
          <Card>
            <h3 className="mb-4">Risk Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Stats Summary */}
          <Card className="lg:col-span-2">
            <h3 className="mb-4">Performance Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Average Score</p>
                <p className="text-2xl font-bold text-primary">
                  {(skillResults.reduce((acc, s) => acc + s.score, 0) / skillResults.length).toFixed(1)}
                </p>
              </div>
              <div className="p-4 bg-success/5 rounded-lg border border-success/20">
                <p className="text-sm text-muted-foreground mb-1">Low Risk</p>
                <p className="text-2xl font-bold text-success">{lowRisk} skills</p>
              </div>
              <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
                <p className="text-sm text-muted-foreground mb-1">Medium Risk</p>
                <p className="text-2xl font-bold text-warning">{mediumRisk} skills</p>
              </div>
              <div className="p-4 bg-destructive/5 rounded-lg border border-destructive/20">
                <p className="text-sm text-muted-foreground mb-1">High Risk</p>
                <p className="text-2xl font-bold text-destructive">{highRisk} skills</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
