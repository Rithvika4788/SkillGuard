import React from "react";

interface TopBarProps {
  readinessScore: number;
  skillsCount: number;
  weakSkillsCount: number;
  isDark: boolean;
  onThemeToggle: () => void;
  user?: any; // ✅ added
}

export function TopBar({
  readinessScore,
  skillsCount,
  weakSkillsCount,
  isDark,
  onThemeToggle,
  user,
}: TopBarProps) {

  // ✅ Safe name extraction
  const displayName = user?.name
    ? user.name.charAt(0).toUpperCase() + user.name.slice(1)
    : "User";

  return (
    <div className="w-full px-6 py-4 border-b border-border flex items-center justify-between">

      {/* 🔥 LEFT SIDE */}
      <div className="flex flex-col">

        {/* ✅ Greeting */}
        <div className="text-sm text-muted-foreground">
          Howdy {displayName} 👋
        </div>

        {/* Existing Title / Heading */}
        <h2 className="text-lg font-semibold">
          SkillGuard Dashboard
        </h2>

      </div>

      {/* 🔥 CENTER (STATS) */}
      <div className="flex items-center gap-6">

        <div className="text-center">
          <div className="text-xl font-bold text-primary">
            {readinessScore}
          </div>
          <div className="text-xs text-muted-foreground">
            Readiness
          </div>
        </div>

        <div className="text-center">
          <div className="text-xl font-bold">
            {skillsCount}
          </div>
          <div className="text-xs text-muted-foreground">
            Skills
          </div>
        </div>

        <div className="text-center">
          <div className="text-xl font-bold text-destructive">
            {weakSkillsCount}
          </div>
          <div className="text-xs text-muted-foreground">
            Weak
          </div>
        </div>

      </div>

      {/* 🔥 RIGHT SIDE */}
      <div className="flex items-center gap-3">

        <button
          onClick={onThemeToggle}
          className="px-3 py-1 rounded-lg border"
        >
          {isDark ? "Light" : "Dark"}
        </button>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.reload();
          }}
          className="text-sm text-muted-foreground"
        >
          Logout
        </button>

      </div>
    </div>
  );
}