export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background"></div>

      {/* Animated gradient blobs */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl opacity-30 animate-blob"
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl opacity-30 animate-blob"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute bottom-0 left-1/2 w-[500px] h-[500px] bg-gradient-to-br from-accent/15 to-primary/15 rounded-full blur-3xl opacity-30 animate-blob"
        style={{ animationDelay: "4s" }}
      ></div>
    </div>
  );
}
