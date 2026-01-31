export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] opacity-30 animate-bg-drift-1"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(196, 181, 253, 0.3) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(167, 243, 208, 0.25) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(253, 186, 166, 0.2) 0%, transparent 50%)",
        }}
      />
      <div
        className="absolute -top-1/4 -right-1/4 w-[150%] h-[150%] opacity-20 animate-bg-drift-2"
        style={{
          background:
            "radial-gradient(ellipse at 60% 40%, rgba(167, 243, 208, 0.3) 0%, transparent 50%), radial-gradient(ellipse at 30% 70%, rgba(196, 181, 253, 0.2) 0%, transparent 50%)",
        }}
      />
    </div>
  );
}
