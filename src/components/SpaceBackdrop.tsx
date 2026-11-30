
import earthImage from "@/assets/earth.jpg";

const STARS = [
  { top: "8%", left: "14%" },
  { top: "16%", left: "78%" },
  { top: "28%", left: "34%" },
  { top: "42%", left: "88%" },
  { top: "55%", left: "12%" },
  { top: "67%", left: "64%" },
  { top: "79%", left: "24%" },
  { top: "86%", left: "82%" },
  { top: "12%", left: "52%" },
  { top: "48%", left: "48%" },
];

export function SpaceBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
        style={{
          backgroundImage: `url(${earthImage})`,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black/90" />

      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute h-0.5 w-0.5 rounded-full bg-white/70"
          style={{
            top: star.top,
            left: star.left,
          }}
        />
      ))}
    </div>
  );
}
