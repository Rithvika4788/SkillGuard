import { useState, useEffect } from "react";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { DashboardView } from "./components/DashboardView";
import { SkillsView } from "./components/SkillsView";
import { ChatView } from "./components/ChatView";
import { AnalyticsView } from "./components/AnalyticsView";
import { LoginView } from "./components/LoginView";
import { SkillFormData } from "./components/SkillInputCard";

interface SkillResult {
  id: string;
  skillName: string;
  score: number;
  riskPercentage: number;
  riskLevel: "Low" | "Medium" | "High";
  recommendation: string;
}

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [skillResults, setSkillResults] = useState<SkillResult[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔥 Load user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // 🔥 Load user-specific skills (FIXED)
  useEffect(() => {
    if (!user?.email) return;

    const loadSkills = async () => {
      try {
        const res = await fetch(
          `http://127.0.0.1:5000/api/v1/user-skills?email=${user.email}`
        );

        const data = await res.json();

        if (data.success && data.data) {
          const formatted = data.data.map((s: any) => ({
            id: s._id || Math.random().toString(),
            skillName: s.skill_name,
            score: s.score,
            riskPercentage: s.risk,
            riskLevel: s.level.includes("High")
              ? "High"
              : s.level.includes("Medium")
              ? "Medium"
              : "Low",
            recommendation: s.recommendation,
          }));

          setSkillResults(formatted);
        }
      } catch (err) {
        console.error("Failed to load user skills", err);
      }
    };

    loadSkills();
  }, [user]);

  // 🌙 Theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const handleThemeToggle = () => setIsDark(!isDark);

  // 🔥 ANALYZE (FINAL FIXED)
  const handleAnalyze = async (skillData: any) => {
    try {
      setLoading(true);
      setError(null);

      const payload = [
        {
          skill_name: skillData.skillName,
          rating: Number(skillData.rating ?? 1),
          practice_hours: Number(skillData.practiceHours),
          projects: Number(skillData.projects),
          last_active_days: Number(skillData.lastActiveDays),
          user_email: user?.email,
          user_name: user?.name,
        },
      ];

      const res = await fetch("http://127.0.0.1:5000/api/v1/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.details || "Something went wrong");
        return;
      }

      setSessionId(data.session_id);

      // ✅ CRITICAL FIX: ALWAYS MAP CORRECTLY
      const newData = data.data.map((s: any) => ({
        id: s._id || Math.random().toString(),
        skillName: s.skill_name || s.skill, // fallback safe
        score: s.score,
        riskPercentage: s.risk,
        riskLevel: s.level.includes("High")
          ? "High"
          : s.level.includes("Medium")
          ? "Medium"
          : "Low",
        recommendation: s.recommendation,
      }));

      // ✅ Prevent weird overwrite issues
      setSkillResults((prev) => [...newData, ...prev]);

    } catch (err) {
      console.error(err);
      setError("Backend not reachable");
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = (skill: SkillFormData) => {
    handleAnalyze(skill);
  };

  // 📊 Stats
  const readinessScore =
    skillResults.length > 0
      ? Math.round(
          skillResults.reduce((a, b) => a + b.score, 0) /
            skillResults.length
        )
      : 0;

  const weakSkillsCount = skillResults.filter(
    (s) => s.riskPercentage > 70
  ).length;

  const renderView = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardView
            readinessScore={readinessScore}
            skillsCount={skillResults.length}
            weakSkillsCount={weakSkillsCount}
          />
        );

      case "skills":
        return (
          <SkillsView
            skillResults={skillResults}
            onAnalyze={handleAnalyze}
            onAddSkill={handleAddSkill}
            loading={loading}
            error={error}
          />
        );

      case "chat":
        return <ChatView sessionId={sessionId} />;

      case "analytics":
        return <AnalyticsView skillResults={skillResults} />;

      default:
        return null;
    }
  };

  // 🔥 LOGIN GATE
  if (!user) {
    return <LoginView onLogin={setUser} />;
  }

  return (
    <div className="size-full flex bg-background relative overflow-hidden">
      <AnimatedBackground />

      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          readinessScore={readinessScore}
          skillsCount={skillResults.length}
          weakSkillsCount={weakSkillsCount}
          isDark={isDark}
          onThemeToggle={handleThemeToggle}
          user={user}
        />

        <div className="flex-1 overflow-auto">{renderView()}</div>
      </div>
    </div>
  );
}