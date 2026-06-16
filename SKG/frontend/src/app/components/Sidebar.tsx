import { LayoutDashboard, Target, MessageSquare, BarChart3 } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "skills", label: "Skills", icon: Target },
    { id: "chat", label: "Chat", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="w-[220px] bg-card border-r border-border flex flex-col p-4">
      {/* Logo */}
      <div className="mb-8 p-2">
        <h2 className="text-primary">SkillGuard</h2>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 hover:shadow-md ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-transparent text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
