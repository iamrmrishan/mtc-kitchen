/**
 * Illustrated scenes for the bus windows, drawn in the site's blues. They
 * move as if seen from a moving bus: clouds and waves slide past, a plane
 * crosses, a visa stamp lands. The motion lives in globals.css under
 * `prefers-reduced-motion: no-preference`; without it each scene is a still.
 *
 * Every scene uses a 400×300 canvas that slices to fill the window, so it
 * works in both the portrait phone windows and the landscape desktop ones.
 */

const SKY_DEEP = "#1d6f96";
const SKY_MID = "#6db3db";
const SKY_PALE = "#e2eff6";
const NAVY = "#17496b";
const INK = "#0c2233";

/** A puffy cloud: four overlapping circles on a flat base. */
function Cloud({
  x,
  y,
  s = 1,
  o = 1,
}: {
  x: number;
  y: number;
  s?: number;
  o?: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      fill="#ffffff"
      opacity={o}
    >
      <circle cx="0" cy="0" r="16" />
      <circle cx="18" cy="-8" r="20" />
      <circle cx="40" cy="-2" r="15" />
      <circle cx="56" cy="4" r="10" />
      <rect x="-14" y="0" width="80" height="14" rx="7" />
    </g>
  );
}

/** A strip of clouds drawn twice, 400 units apart, so it can loop seamlessly. */
function CloudStrip({
  clouds,
}: {
  clouds: { x: number; y: number; s?: number; o?: number }[];
}) {
  return (
    <>
      {[0, 400].map((dx) =>
        clouds.map((c, i) => <Cloud key={`${dx}-${i}`} {...c} x={c.x + dx} />),
      )}
    </>
  );
}

export function FlightScene() {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      role="img"
      aria-label="A plane crossing a blue sky above drifting clouds"
    >
      <defs>
        <linearGradient id="ws-flight-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SKY_DEEP} />
          <stop offset="0.6" stopColor={SKY_MID} />
          <stop offset="1" stopColor={SKY_PALE} />
        </linearGradient>
        <linearGradient id="ws-contrail" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ws-flight-sky)" />
      <circle cx="280" cy="66" r="56" fill="#ffffff" opacity="0.18" />
      <circle cx="280" cy="66" r="24" fill="#ffffff" opacity="0.9" />

      <g className="ws-drift-slow">
        <CloudStrip
          clouds={[
            { x: 30, y: 80, s: 0.6, o: 0.55 },
            { x: 230, y: 60, s: 0.5, o: 0.5 },
            { x: 330, y: 120, s: 0.45, o: 0.45 },
          ]}
        />
      </g>

      <g className="ws-plane" transform="translate(150 125) rotate(-12)">
        <rect
          x="-150"
          y="-2"
          width="150"
          height="4"
          rx="2"
          fill="url(#ws-contrail)"
        />
        <g fill={INK}>
          <path d="M0 -5 L62 -4 Q74 0 62 4 L0 5 Z" />
          <path d="M26 -3 L12 -28 L22 -28 L42 -3 Z" />
          <path d="M26 3 L12 28 L22 28 L42 3 Z" />
          <path d="M2 -3 L-6 -15 L2 -15 L10 -3 Z" />
        </g>
      </g>

      <g className="ws-drift-mid">
        <CloudStrip
          clouds={[
            { x: 0, y: 190, s: 1.1, o: 0.95 },
            { x: 150, y: 210, s: 0.9 },
            { x: 290, y: 185, s: 1.2, o: 0.9 },
          ]}
        />
      </g>
      <g className="ws-drift-fast">
        <CloudStrip
          clouds={[
            { x: -20, y: 268, s: 1.6 },
            { x: 110, y: 275, s: 1.4 },
            { x: 230, y: 262, s: 1.7 },
            { x: 340, y: 272, s: 1.5 },
          ]}
        />
      </g>
    </svg>
  );
}

export function VisaScene() {
  const stampFont = {
    fontFamily: "var(--font-bungee)",
    letterSpacing: "0.04em",
  } as const;
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      role="img"
      aria-label="An open passport receiving an approved visa stamp"
    >
      <defs>
        <linearGradient id="ws-desk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={SKY_DEEP} />
          <stop offset="1" stopColor={NAVY} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ws-desk)" />

      {/* Scaled toward the centre so the narrow phone windows keep the stamp in view. */}
      <g transform="translate(200 160) scale(0.8) translate(-200 -160)">
        {/* The open passport */}
        <g transform="rotate(-4 200 160)">
          <rect
            x="64"
            y="66"
            width="272"
            height="188"
            rx="12"
            fill={INK}
            opacity="0.35"
            transform="translate(6 8)"
          />
          <rect x="64" y="66" width="272" height="188" rx="12" fill={NAVY} />
          <rect x="70" y="70" width="128" height="180" rx="8" fill="#f4f9fc" />
          <rect x="202" y="70" width="128" height="180" rx="8" fill="#f4f9fc" />
          {/* Guilloché lines */}
          <g stroke={SKY_PALE} strokeWidth="1.5" fill="none">
            {[95, 125, 155, 185, 215].map((y) => (
              <path key={y} d={`M78 ${y} q15 -6 30 0 t30 0 t30 0 t30 0`} />
            ))}
          </g>

          {/* Earlier stamps on the left page */}
          <g opacity="0.55" style={stampFont}>
            <g transform="translate(104 118) rotate(-10)">
              <circle r="24" fill="none" stroke={SKY_DEEP} strokeWidth="2.5" />
              <circle r="18" fill="none" stroke={SKY_DEEP} strokeWidth="1" />
              <text textAnchor="middle" y="4" fontSize="11" fill={SKY_DEEP}>
                DXB
              </text>
            </g>
            <g transform="translate(160 200) rotate(8)">
              <rect
                x="-30"
                y="-16"
                width="60"
                height="32"
                rx="5"
                fill="none"
                stroke={NAVY}
                strokeWidth="2.5"
              />
              <text textAnchor="middle" y="5" fontSize="12" fill={NAVY}>
                LHR
              </text>
            </g>
          </g>

          {/* The new stamp's mark, which appears as the stamp lands */}
          <g
            className="ws-stamp-mark"
            transform="translate(266 160) rotate(-8)"
            style={stampFont}
          >
            <rect
              x="-48"
              y="-30"
              width="96"
              height="60"
              rx="8"
              fill="none"
              stroke={SKY_DEEP}
              strokeWidth="4"
            />
            <rect
              x="-41"
              y="-23"
              width="82"
              height="46"
              rx="4"
              fill="none"
              stroke={SKY_DEEP}
              strokeWidth="1.5"
            />
            <text textAnchor="middle" y="-2" fontSize="14" fill={SKY_DEEP}>
              APPROVED
            </text>
            <text textAnchor="middle" y="15" fontSize="10" fill={SKY_DEEP}>
              VISA
            </text>
          </g>
        </g>

        {/* The rubber stamp, which only appears when motion is allowed */}
        <g className="ws-stamp" transform="translate(266 160) rotate(-12)">
          <rect x="-52" y="-8" width="104" height="22" rx="5" fill={INK} />
          <rect
            x="-44"
            y="-30"
            width="88"
            height="24"
            rx="6"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="3"
          />
          <rect x="-10" y="-74" width="20" height="46" rx="6" fill={INK} />
          <circle
            cx="0"
            cy="-82"
            r="18"
            fill={SKY_MID}
            stroke={INK}
            strokeWidth="3"
          />
        </g>
      </g>
    </svg>
  );
}

export function HolidayScene() {
  // A sine-ish wave, 100 units per crest, drawn 800 wide so it can loop by 100.
  const wave = (y: number, amp: number) => {
    let d = `M0 ${y}`;
    for (let x = 0; x < 800; x += 100) d += ` q25 ${-amp} 50 0 t50 0`;
    return `${d} V300 H0 Z`;
  };

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      role="img"
      aria-label="A palm-tree island and a sailboat on a rolling sea"
    >
      <defs>
        <linearGradient id="ws-holiday-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SKY_MID} />
          <stop offset="1" stopColor={SKY_PALE} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ws-holiday-sky)" />
      <circle cx="262" cy="74" r="50" fill="#ffffff" opacity="0.25" />
      <circle cx="262" cy="74" r="22" fill="#fffbea" />

      <g className="ws-drift-slow">
        <CloudStrip
          clouds={[
            { x: 20, y: 60, s: 0.55, o: 0.8 },
            { x: 180, y: 40, s: 0.45, o: 0.7 },
          ]}
        />
      </g>

      {/* Horizon sea */}
      <rect y="196" width="400" height="104" fill={SKY_DEEP} />

      {/* Island with a palm */}
      <ellipse cx="110" cy="204" rx="86" ry="16" fill="#efe2c4" />
      <path
        d="M104 204 C 106 170, 116 140, 132 112"
        stroke="#6b4f2a"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
      <g className="ws-sway">
        <g fill="#1f6b4a">
          <path d="M132 112 C 110 96, 84 98, 68 112 C 90 104, 112 106, 132 112 Z" />
          <path d="M132 112 C 120 88, 100 78, 82 80 C 102 86, 118 96, 132 112 Z" />
          <path d="M132 112 C 146 88, 168 82, 186 88 C 166 92, 150 100, 132 112 Z" />
          <path d="M132 112 C 156 104, 178 110, 192 126 C 172 116, 152 114, 132 112 Z" />
          <path d="M132 112 C 132 90, 140 72, 154 64 C 144 80, 138 96, 132 112 Z" />
        </g>
        <circle cx="130" cy="116" r="5" fill="#6b4f2a" />
        <circle cx="137" cy="114" r="4.5" fill="#6b4f2a" />
      </g>

      {/* Sailboat */}
      <g className="ws-bob" transform="translate(286 214)">
        <path d="M-26 0 H26 L18 12 H-18 Z" fill={INK} />
        <path d="M0 -2 V-54" stroke={INK} strokeWidth="3" />
        <path d="M3 -52 L30 -6 H3 Z" fill="#ffffff" />
        <path d="M-3 -44 L-24 -6 H-3 Z" fill={SKY_PALE} />
      </g>

      <g className="ws-waves-back">
        <path d={wave(226, 6)} fill="#2a86b4" opacity="0.85" />
      </g>
      <g className="ws-waves-front">
        <path d={wave(252, 8)} fill={NAVY} />
      </g>
      <g className="ws-waves-back">
        <path d={wave(278, 6)} fill={INK} opacity="0.55" />
      </g>
    </svg>
  );
}
