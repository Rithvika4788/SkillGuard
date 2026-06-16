import { useState } from "react";
import { SkillInputCard, SkillFormData } from "./SkillInputCard";
import { SkillResultCard } from "./SkillResultCard";
import { QuizView } from "./QuizView";

interface SkillResult {
  id: string;
  skillName: string;
  score: number;
  riskPercentage: number;
  riskLevel: "Low" | "Medium" | "High";
  recommendation: string;
}

interface SkillsViewProps {
  skillResults: SkillResult[];
  onAnalyze: (skillData: any) => void;
  onAddSkill: (skillData: SkillFormData) => void;
  loading?: boolean;
  error?: string | null;
}

export function SkillsView({
  skillResults,
  onAnalyze,
  onAddSkill,
}: SkillsViewProps) {
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [formData, setFormData] = useState<SkillFormData | null>(null);

  // 🔥 START QUIZ
  const handleStartQuiz = async (data: SkillFormData) => {
    try {
      console.log("START QUIZ WITH:", data);

      const res = await fetch("http://127.0.0.1:5000/api/v1/generate-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ skill_name: data.skillName }),
      });

      const result = await res.json();

      if (!result.success) {
        alert("Quiz generation failed");
        return;
      }

      // ✅ IMPORTANT: set form BEFORE quiz
      setFormData(data);
      setQuizQuestions(result.questions);
    } catch (err) {
      console.error("QUIZ ERROR:", err);
      alert("Backend error");
    }
  };

  // 🔥 AFTER QUIZ
  const handleQuizSubmit = (rating: number) => {
    console.log("RECEIVED RATING:", rating);
    console.log("FORM DATA:", formData);

    if (!formData) {
      console.error("FORM DATA MISSING");
      return;
    }

    // ✅ FORCE EXECUTION SAFELY
    const payload = {
      ...formData,
      rating,
    };

    console.log("SENDING TO ANALYZE:", payload);

    // 🔥 CRITICAL: slight delay to avoid React state batching issue
    setTimeout(() => {
      onAnalyze(payload);
    }, 0);

    // reset UI
    setQuizQuestions([]);
    setFormData(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="mb-2">Skills Management</h2>
        <p className="text-muted-foreground">
          Add, analyze, and track your technical skills
        </p>
      </div>

      {quizQuestions.length > 0 ? (
        <QuizView
          questions={quizQuestions}
          onSubmit={handleQuizSubmit}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <SkillInputCard
              onStartQuiz={handleStartQuiz}
              onAddSkill={onAddSkill}
            />
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4">
              Your Skills ({skillResults.length})
            </h3>

            {skillResults.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-12 text-center">
                <p className="text-muted-foreground">
                  No skills added yet. Use the form to add and analyze your first skill!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skillResults.map((skill) => (
                  <SkillResultCard key={skill.id} skill={skill} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}