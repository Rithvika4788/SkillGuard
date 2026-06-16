import { useState } from "react";

export function LoginView({ onLogin }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!name || !email) {
      alert("Please enter name and email");
      return;
    }

    const user = { name, email };

    localStorage.setItem("user", JSON.stringify(user));

    onLogin(user);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-background">
      <div className="bg-card p-8 rounded-xl w-full max-w-md space-y-4">
        <h2 className="text-center">SkillGuard Login</h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border"
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-primary text-white py-2 rounded-lg"
        >
          Continue
        </button>
      </div>
    </div>
  );
}