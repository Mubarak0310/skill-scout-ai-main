import { useEffect, useState } from "react";

interface MatchScoreRingProps {
  score: number;
  label?: string;
}

const MatchScoreRing = ({ score, label = "Match" }: MatchScoreRingProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const getColor = (s: number) => {
    if (s >= 70) return { stroke: "#34d399", glow: "rgba(52, 211, 153, 0.15)" }; // emerald
    if (s >= 40) return { stroke: "#a78bfa", glow: "rgba(167, 139, 250, 0.15)" }; // violet
    return { stroke: "#f87171", glow: "rgba(248, 113, 113, 0.15)" }; // red
  };

  const color = getColor(animatedScore);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          {/* Glow filter */}
          <defs>
            <filter id={`glow-${label}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Background ring */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="8"
          />
          {/* Score ring */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke={color.stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
            filter={`url(#glow-${label})`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-white">{animatedScore}%</span>
          <span className="text-xs text-white/30 font-medium">{label}</span>
        </div>
      </div>
    </div>
  );
};

export default MatchScoreRing;
