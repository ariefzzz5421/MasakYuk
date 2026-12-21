import { Clock3, UsersRound, ListChecks } from "lucide-react";
import type { CSSProperties } from "react";
export function Finish({
  title,
  time,
  serves,
  steps,
}: {
  title: string;
  time: string;
  serves: number;
  steps: number;
}) {
  return (
    <div className="victory" role="status">
      <div className="medal" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i
            key={i}
            style={
              {
                "--angle": i * 15 + "deg",
                "--reach": 81 + ((i * 29) % 20) + "px",
                "--delay": (i % 4) * 65 + "ms",
              } as CSSProperties
            }
          />
        ))}
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="56" fill="#e1efdb" />
          <circle cx="60" cy="60" r="44" fill="#31784d" />
          <path
            d="M38 60l15 15 30-32"
            fill="none"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
          />
        </svg>
      </div>
      <h1>Selesai!</h1>
      <p>{title} siap disajikan.</p>
      <div className="summaryStats">
        <span>
          <ListChecks />
          {steps} langkah
        </span>
        <span>
          <Clock3 />
          {time}
        </span>
        <span>
          <UsersRound />
          {serves} porsi
        </span>
      </div>
    </div>
  );
}
