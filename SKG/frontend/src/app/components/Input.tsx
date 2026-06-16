interface InputProps {
  label: string;
  type?: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function Input({ label, type = "text", value, onChange, placeholder }: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-foreground text-sm">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-input-background border border-border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-ring transition-all"
      />
    </div>
  );
}
