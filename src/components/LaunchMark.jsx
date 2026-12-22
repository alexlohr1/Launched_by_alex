import { useEffect, useRef } from "react";

// Paths follow the two shapes of the studio's A. The front and back halves
// of the light trails are painted separately so the mark can sit inside them.
const tracks = [
  [388, 124, -29, 25, 0.82],
  [332, 155, -42, 17, 0.55],
  [456, 108, -19, 33, 0.36],
  [286, 202, -58, 21, 0.29],
];
function Trails({ front = false }) {
  return tracks.map(([rx, ry, angle, speed, opacity], i) => {
    const d =
      "M" + (front ? rx : -rx) + " 0a" + rx + " " + ry + " 0 0 1 " + (front ? -2 : 2) * rx + " 0";
    const motion = {
      animationDuration: speed + "s",
      animationDelay: -speed * ([0.16, 0.56, 0.88, 0.26][i] + (front ? 0.5 : 0)) + "s",
    };
    return (
      <g key={i} transform={"translate(425 377) rotate(" + angle + ")"} opacity={opacity}>
        <path
          d={d}
          stroke={i === 1 ? "#ffd0b0" : "#ff8344"}
          strokeWidth={i === 0 ? 1.25 : 0.9}
          opacity={front ? 0.67 : 0.37}
        />
        <path
          d={d}
          stroke="url(#sweep)"
          strokeWidth="2.1"
          pathLength="100"
          className="sweep"
          style={motion}
          strokeDasharray="16 184"
          strokeLinecap="round"
        />
        <path
          d={d}
          stroke={i === 1 ? "#fff" : "#ff671b"}
          strokeWidth="9"
          pathLength="100"
          className="sweep hot"
          style={motion}
          strokeDasharray=".08 199.92"
          strokeLinecap="round"
        />
        <path
          d={d}
          stroke="#fff4e4"
          strokeWidth="4"
          pathLength="100"
          className="sweep"
          style={motion}
          strokeDasharray=".08 199.92"
          strokeLinecap="round"
        />
      </g>
    );
  });
}
export default function LaunchMark() {
  const art = useRef(null);
  useEffect(() => {
    const node = art.current;
    const section = node.closest("section");
    const fine = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    function tilt(event) {
      if (!fine.matches) return;
      const rect = section.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty("--rx", -12 * y + "deg");
      node.style.setProperty("--ry", 16 * x + "deg");
    }
    const reset = () => {
      node.style.removeProperty("--rx");
      node.style.removeProperty("--ry");
    };
    section.addEventListener("pointermove", tilt);
    section.addEventListener("pointerleave", reset);
    return () => {
      section.removeEventListener("pointermove", tilt);
      section.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <div className="launch-mark" aria-hidden="true" ref={art}>
      <svg fill="none" viewBox="0 0 840 760" focusable="false">
        <defs>
          <linearGradient id="sweep">
            <stop stopColor="#ff5212" />
            <stop offset=".5" stopColor="#ffa366" />
            <stop offset="1" stopColor="#ff4918" />
          </linearGradient>
          <linearGradient id="wing" x1=".1" y1="0" x2=".65" y2="1">
            <stop stopColor="#cccac8" />
            <stop offset=".31" stopColor="#fff" />
            <stop offset=".74" stopColor="#dad6d2" />
            <stop offset="1" stopColor="#ffeee6" />
          </linearGradient>
          <linearGradient id="fin" x1="0" y1="0" x2=".68" y2="1">
            <stop stopColor="white" />
            <stop offset=".4" stopColor="#c9c8c9" />
            <stop offset=".8" stopColor="#8c8783" />
            <stop offset="1" stopColor="#f1c3a3" />
          </linearGradient>
          <linearGradient id="edge" x2="1" y2=".44">
            <stop stopColor="#fee4d7" />
            <stop offset=".27" stopColor="#88452c" />
            <stop offset=".49" stopColor="#242326" />
            <stop offset=".75" stopColor="#fb7842" />
            <stop offset="1" stopColor="#777171" />
          </linearGradient>
          <linearGradient id="flame" x1=".5" y1="0" x2=".5" y2="1">
            <stop stopColor="#ff4d09" />
            <stop offset=".4" stopColor="#ff661a" />
            <stop offset=".65" stopColor="#ff4813" />
            <stop offset="1" stopColor="#ff6115" stopOpacity=".65" />
          </linearGradient>
          <radialGradient id="shine">
            <stop stopColor="#ff843d" stopOpacity=".46" />
            <stop offset=".41" stopColor="#ff530e" stopOpacity=".12" />
            <stop offset="1" stopColor="#ef4000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="425" cy="397" rx="372" ry="329" fill="url(#shine)" />
        {Array.from({ length: 100 }, (_, i) => {
          const x = (i * 349 + 62) % 807,
            y = (i * i * 193 + 41) % 727;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 9 === 0 ? 1.6 : i % 4 === 0 ? 1 : 0.65}
              fill={i % 3 ? "#ecc5a6" : "#ff5d14"}
              opacity={0.2 + (i % 11) * 0.043}
            />
          );
        })}
        <g transform="translate(425 377) rotate(-29)" stroke="#feb890">
          {Array.from({ length: 25 }, (_, i) => (
            <ellipse
              key={i}
              rx={385 + i * 2.2}
              ry={119 - i * 0.95}
              strokeWidth=".72"
              opacity={0.17 - i * 0.0058}
              transform={"rotate(" + i * 0.37 + ")"}
            />
          ))}
          <ellipse rx="346" ry="143" strokeDasharray="1 8" strokeWidth="1.7" opacity=".44" />
        </g>
        <Trails />
        <g className="flying">
          <g transform="translate(425 376) rotate(12)">
            <path d="M-165 60 0-248 165 60 165 71 79 21 0-82 -76 21 -165 71Z" fill="#171619" />
            <path
              d="M-165 60 -78 11 0-137 77 11 165 60 165 71 73 22 0-113 -73 22 -165 71Z"
              fill="url(#edge)"
            />
            <path d="M0-248 -165 60 -78 11 0-137Z" fill="url(#wing)" stroke="#fff" strokeWidth="1.6" />
            <path d="M0-248 165 60 77 11 0-137Z" fill="url(#fin)" stroke="#e7ddd6" strokeWidth="1.6" />
            <path d="M0-248 0-137" stroke="#fff" strokeWidth="2" />
            <path
              className="spark"
              d="M0-78 C10 21 11 26 94 45 C11 63 10 64 0 242 C-11 64 -11 63 -94 45 C-11 26 -10 21 0-78Z"
              fill="url(#flame)"
            />
            <path d="M0-73 C10 21 11 26 94 45 C11 63 10 67 0 242Z" fill="#ff4611" opacity=".65" />
            <ellipse cy="47" rx="170" ry="127" fill="url(#shine)" />
          </g>
        </g>
        <Trails front />
        <g stroke="#ffe9d9" strokeWidth="1.4" opacity=".7">
          <path d="M596 101h14m-7-7v14m-480 430h16m-8-8v16m517-77h10m-5-5v10" />
        </g>
      </svg>
    </div>
  );
}
