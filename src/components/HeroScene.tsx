// Pure CSS/SVG animated hero background — calisthenics pose silhouettes.
// Thick round-capped strokes + a head read as clean muscular silhouettes in the
// accent color. No renderer / no Three.js conflicts.

type Seg = [number, number, number, number];
interface Pose {
  head: [number, number, number]; // cx, cy, r
  segs: Seg[];
  props?: Seg[]; // thin structural elements (bar / pole)
}

// All poses drawn in a 120×120 coordinate space.
const POSES: Record<string, Pose> = {
  // Hanging pull-up on a bar
  pullup: {
    head: [60, 33, 8],
    props: [[28, 16, 92, 16]],
    segs: [
      [50, 45, 70, 45], // shoulders
      [60, 45, 60, 80], // spine
      [50, 45, 45, 18], // left arm up
      [70, 45, 75, 18], // right arm up
      [60, 80, 51, 104], // left leg
      [60, 80, 67, 102], // right leg
    ],
  },
  // Human flag off a vertical pole
  flag: {
    head: [54, 50, 8],
    props: [[22, 8, 22, 112]],
    segs: [
      [22, 40, 44, 50], // top arm to shoulder
      [22, 60, 44, 52], // bottom arm to shoulder
      [44, 51, 80, 51], // horizontal spine
      [80, 51, 102, 42], // upper leg
      [80, 51, 104, 58], // lower leg
    ],
  },
  // Handstand
  handstand: {
    head: [60, 92, 8],
    segs: [
      [50, 80, 70, 80], // shoulders
      [60, 80, 60, 46], // spine
      [50, 80, 46, 106], // left arm to ground
      [70, 80, 74, 106], // right arm to ground
      [60, 46, 53, 18], // left leg up
      [60, 46, 67, 20], // right leg up
    ],
  },
  // L-sit
  lsit: {
    head: [42, 30, 8],
    props: [[24, 92, 108, 92]],
    segs: [
      [42, 42, 46, 68], // spine
      [36, 46, 33, 92], // support arm to ground
      [46, 66, 100, 60], // legs straight out
    ],
  },
  // Parallel-bar dip
  dip: {
    head: [60, 30, 8],
    props: [
      [40, 60, 88, 52],
      [40, 78, 88, 70],
    ],
    segs: [
      [60, 42, 60, 74], // spine
      [56, 44, 50, 60], // left arm to bar
      [64, 44, 74, 56], // right arm to bar
      [60, 74, 72, 92], // upper leg
      [60, 74, 76, 84], // lower leg
    ],
  },
  // Planche (horizontal hold on the ground)
  planche: {
    head: [40, 52, 8],
    props: [[22, 84, 110, 84]],
    segs: [
      [48, 54, 80, 54], // horizontal spine
      [50, 56, 46, 84], // support arm to ground
      [80, 54, 104, 48], // upper leg
      [80, 54, 106, 54], // lower leg
    ],
  },
};

interface Placement {
  pose: keyof typeof POSES;
  left: string;
  top: string;
  size: number;
  delay: string;
  dur: string;
  flip?: boolean;
}

const FIGURES: Placement[] = [
  { pose: "pullup", left: "6%", top: "16%", size: 130, delay: "0s", dur: "13s" },
  { pose: "flag", left: "70%", top: "14%", size: 165, delay: "1.4s", dur: "16s" },
  { pose: "handstand", left: "40%", top: "50%", size: 140, delay: "0.6s", dur: "14s" },
  { pose: "lsit", left: "18%", top: "64%", size: 120, delay: "2.2s", dur: "12s" },
  { pose: "dip", left: "84%", top: "58%", size: 125, delay: "1s", dur: "15s", flip: true },
  { pose: "planche", left: "50%", top: "4%", size: 115, delay: "0.3s", dur: "11s" },
];

function Figure({ pose, flip }: { pose: keyof typeof POSES; flip?: boolean }) {
  const p = POSES[pose];
  return (
    <svg
      viewBox="0 0 120 120"
      width="100%"
      height="100%"
      fill="none"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {p.props?.map((s, i) => (
        <line
          key={`p${i}`}
          x1={s[0]}
          y1={s[1]}
          x2={s[2]}
          y2={s[3]}
          stroke="#e8ff00"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.55}
        />
      ))}
      {p.segs.map((s, i) => (
        <line
          key={`s${i}`}
          x1={s[0]}
          y1={s[1]}
          x2={s[2]}
          y2={s[3]}
          stroke="#e8ff00"
          strokeWidth={9}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      <circle cx={p.head[0]} cy={p.head[1]} r={p.head[2]} fill="#e8ff00" />
    </svg>
  );
}

export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .hero-figure { animation: heroDrift ease-in-out infinite alternate; }
        }
        @keyframes heroDrift {
          0%   { transform: translateY(0) rotate(-1deg); }
          100% { transform: translateY(-14px) rotate(1deg); }
        }
      `}</style>

      {FIGURES.map((f, i) => (
        <div
          key={i}
          className="hero-figure"
          style={{
            position: "absolute",
            left: f.left,
            top: f.top,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: 0.16,
            animationDuration: f.dur,
            animationDelay: f.delay,
          }}
        >
          <Figure pose={f.pose} flip={f.flip} />
        </div>
      ))}
    </div>
  );
}
