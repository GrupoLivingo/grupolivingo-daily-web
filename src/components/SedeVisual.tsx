import type { Sede } from "@/lib/data";

// Ilustración abstracta de la sede (placeholder hasta tener fotografía real).
export function SedeVisual({ sede, tall = false }: { sede: Sede; tall?: boolean }) {
  return (
    <div className={`visual visual-${sede.tono}${tall ? " visual-tall" : ""}`} role="img" aria-label={`Ilustración de ${sede.nombre}`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect className="v-wall" width="400" height="300" />
        <path className="v-window" d="M40 230 V110 a50 50 0 0 1 100 0 V230 Z" />
        <path className="v-window" d="M160 230 V110 a50 50 0 0 1 100 0 V230 Z" />
        <line className="v-frame" x1="90" y1="60" x2="90" y2="230" />
        <line className="v-frame" x1="210" y1="60" x2="210" y2="230" />
        <line className="v-frame" x1="40" y1="150" x2="140" y2="150" />
        <line className="v-frame" x1="160" y1="150" x2="260" y2="150" />
        <rect className="v-floor" y="230" width="400" height="70" />
        <rect className="v-desk" x="60" y="205" width="230" height="10" rx="3" />
        <rect className="v-desk" x="80" y="215" width="6" height="40" />
        <rect className="v-desk" x="264" y="215" width="6" height="40" />
        <circle className="v-sun" cx="330" cy="80" r="26" />
        <path className="v-plant" d="M330 230 c-30-30-30-70 0-90 c30 20 30 60 0 90Z" />
        <rect className="v-pot" x="315" y="222" width="30" height="34" rx="4" />
        <rect className="v-lamp" x="150" y="170" width="4" height="35" />
        <path className="v-lamp" d="M136 172 h32 l-8-16 h-16 Z" />
      </svg>
    </div>
  );
}
