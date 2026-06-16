import { useState } from "react";
import { Card } from "./Card";
import { Input } from "./Input";
import { Button } from "./Button";

export interface SkillFormData {
  skillName: string;
  practiceHours: number;
  projects: number;
  lastActiveDays: number;
  rating?: number;
}

interface SkillInputCardProps {
  onStartQuiz: (data: SkillFormData) => void;
  onAddSkill: (skill: SkillFormData) => void;
}

export function SkillInputCard({ onStartQuiz, onAddSkill }: SkillInputCardProps) {
  const [skillName, setSkillName] = useState("");
  const [practiceHours, setPracticeHours] = useState("");
  const [projects, setProjects] = useState("");
  const [lastActiveDays, setLastActiveDays] = useState("");

  const getFormData = (): SkillFormData => ({
    skillName,
    practiceHours: parseInt(practiceHours) || 0,
    projects: parseInt(projects) || 0,
    lastActiveDays: parseInt(lastActiveDays) || 0,
  });

  const handleQuiz = () => {
    if (!skillName) return alert("Enter skill name");
    onStartQuiz(getFormData());
  };

  const handleAddSkill = () => {
    if (!skillName) return;

    onAddSkill(getFormData());

    setSkillName("");
    setPracticeHours("");
    setProjects("");
    setLastActiveDays("");
  };

  return (
    <Card>
      <h3 className="mb-4">Add New Skill</h3>

      <div className="flex flex-col gap-4">
        <Input
          label="Skill Name"
          value={skillName}
          onChange={setSkillName}
          placeholder="e.g., React, Python, SQL"
        />

        <Input
          label="Practice Hours"
          type="number"
          value={practiceHours}
          onChange={setPracticeHours}
          placeholder="0"
        />

        <Input
          label="Projects"
          type="number"
          value={projects}
          onChange={setProjects}
          placeholder="0"
        />

        <Input
          label="Last Active (Days Ago)"
          type="number"
          value={lastActiveDays}
          onChange={setLastActiveDays}
          placeholder="0"
        />

        <div className="flex gap-3 mt-2">
          <Button variant="secondary" onClick={handleAddSkill} className="flex-1">
            Add Skill
          </Button>

          <Button variant="primary" onClick={handleQuiz} className="flex-1">
            Take Quiz & Analyze
          </Button>
        </div>
      </div>
    </Card>
  );
}