const STARS = [
  { top: "8%", left: "14%", size: 2, delay: "0s" },
  { top: "16%", left: "78%", size: 3, delay: "1.2s" },
  { top: "28%", left: "34%", size: 2, delay: "2.4s" },
  { top: "42%", left: "88%", size: 2, delay: "0.7s" },
  { top: "55%", left: "12%", size: 3, delay: "1.8s" },
  { top: "67%", left: "64%", size: 2, delay: "3.1s" },
  { top: "79%", left: "24%", size: 2, delay: "0.4s" },
  { top: "86%", left: "82%", size: 3, delay: "2.1s" },
  { top: "12%", left: "52%", size: 2, delay: "1.5s" },
  { top: "48%", left: "48%", size: 2, delay: "2.8s" },
];

export function SpaceBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      <div
        className="absolute -top-48 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
        }}
      />
      <div
        className="animate-orbit-slow absolute left-1/2 top-1/3 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary storm-glow-box" />
      </div>
      <div
        className="animate-orbit-reverse absolute left-1/2 top-1/3 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
      >
        <span className="absolute bottom-8 right-16 h-2 w-2 rounded-full bg-emerald-glow" />
      </div>
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="animate-star-pulse absolute rounded-full bg-primary/70"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}