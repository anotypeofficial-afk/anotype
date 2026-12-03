import React from "react";

export function CrayonFilterDefs() {
  return (
    <svg
      className="nv-defs"
      width={0}
      height={0}
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute" }}
    >
      <defs>
        <filter id="nvCrayon" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".06"
            numOctaves={2}
            seed={7}
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale={2.4}
            xChannelSelector="R"
            yChannelSelector="G"
            result="w"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.15"
            numOctaves={1}
            seed={3}
            result="g"
          />
          <feColorMatrix
            in="g"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.25 1.58"
            result="gm"
          />
          <feComposite in="w" in2="gm" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

export function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function HeartSvg({ width, height }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20s-7-4.6-7-9.6C5 7.4 7 6 8.8 6c1.4 0 2.5.8 3.2 2 .7-1.2 1.8-2 3.2-2C17 6 19 7.4 19 10.4 19 15.4 12 20 12 20z"
        fill="currentColor"
      />
    </svg>
  );
}

export function AnotypeLogoMark({ size = 30 }: { size?: number }) {
  return (
    <img
      src="/assets/images/logo/favicon.svg"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        display: "block",
        borderRadius: Math.max(6, Math.round(size * 0.26)),
      }}
    />
  );
}

export function VibeyFaceSvg({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 96" aria-hidden="true">
      <g
        fill="none"
        stroke="#131b26"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x={14} y={22} width={92} height={62} rx={8} fill="#f6f5f2" />
        <path d="M16 26l44 32 44-32" />
        <path d="M16 82l32-26M104 82l-32-26" opacity=".35" />
      </g>
      <circle cx={48} cy={66} r={2.8} fill="#131b26" />
      <circle cx={72} cy={66} r={2.8} fill="#131b26" />
      <path
        d="M53 74c4 4 10 4 14 0"
        fill="none"
        stroke="#131b26"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <circle cx={42} cy={73} r={4} fill="#c8a545" opacity=".45" />
      <circle cx={78} cy={73} r={4} fill="#c8a545" opacity=".45" />
      <path
        d="M60 50c-3-5-11-3-9 3 1 3 9 8 9 8s8-5 9-8c2-6-6-8-9-3z"
        fill="#0f2038"
      />
    </svg>
  );
}

export function CrayonBlossom({
  className = "nv-dd is-blossom",
  variant = "pink",
  style,
}: {
  className?: string;
  variant?: "pink" | "lavender";
  style?: React.CSSProperties;
}) {
  const fill = variant === "lavender" ? "#E3DBF2" : "#F9D5DA";
  const stroke = variant === "lavender" ? "#B7A6DC" : "#EC9DAD";
  const inner = variant === "lavender" ? "#F3EFFA" : "#FDECEE";
  return (
    <svg className={className} viewBox="-32 -32 64 64" aria-hidden="true" style={style}>
      <g filter="url(#nvCrayon)">
        <g transform="translate(0 0) scale(1.25)">
          {[9, 81, 153, 225, 297].map((rot) => (
            <g key={rot} transform={`rotate(${rot})`}>
              <ellipse
                cx={0}
                cy={-10.5}
                rx={7}
                ry={8.6}
                fill={fill}
                stroke={stroke}
                strokeWidth={2.3}
              />
              <ellipse cx={-0.8} cy={-12} rx={3} ry={3.8} fill={inner} opacity=".85" />
            </g>
          ))}
          <circle r={5.2} fill="#F7E2A4" stroke="#DDB44F" strokeWidth={2} />
          <circle cx={-1.2} cy={-1.3} r={1.6} fill="#FCF3D2" />
        </g>
      </g>
    </svg>
  );
}

export function CrayonHeart({
  className = "nv-dd is-heart",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg className={className} viewBox="-32 -32 64 64" aria-hidden="true" style={style}>
      <g filter="url(#nvCrayon)">
        <g transform="scale(1.55) translate(0 2)">
          <path
            d="M0 9C-14-1-13-13-6-13C-2-13 0-10 0-7C0-10 2-13 6-13C13-13 14-1 0 9Z"
            fill="#F9D5DA"
            stroke="#EC9DAD"
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <ellipse
            cx={-5.4}
            cy={-7.6}
            rx={2.4}
            ry={1.7}
            fill="#FDECEE"
            transform="rotate(-28 -5.4 -7.6)"
          />
        </g>
      </g>
    </svg>
  );
}

export function CrayonClover({ className = "nv-dd is-clover" }: { className?: string }) {
  return (
    <svg className={className} viewBox="-32 -32 64 64" aria-hidden="true">
      <g filter="url(#nvCrayon)">
        <path
          d="M0 2C1 11 4 20-3 29"
          fill="none"
          stroke="#84B072"
          strokeWidth={3}
          strokeLinecap="round"
        />
        {[47, 133, 226, 314].map((rot) => (
          <g key={rot} transform={`rotate(${rot})`}>
            <path
              d="M0 0C-9-5-16-15-10-22C-6-27 0-24 0-19C0-24 6-27 10-22C16-15 9-5 0 0Z"
              fill="#CDE3B9"
              stroke="#84B072"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            <path
              d="M0 0C-9-5-16-15-10-22C-6-27 0-24 0-19C0-24 6-27 10-22C16-15 9-5 0 0Z"
              transform="translate(0 -5) scale(.5)"
              fill="#E7F3DB"
              opacity=".9"
            />
            <path
              d="M0-3V-13"
              stroke="#84B072"
              strokeWidth={1.3}
              strokeLinecap="round"
              opacity=".55"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function CrayonSparkle({
  className = "nv-dd is-sparkle",
  variant = "gold",
}: {
  className?: string;
  variant?: "gold" | "pink";
}) {
  const fill = variant === "pink" ? "#F9D5DA" : "#F7E2A4";
  const stroke = variant === "pink" ? "#EC9DAD" : "#DDB44F";
  return (
    <svg className={className} viewBox="-32 -32 64 64" aria-hidden="true">
      <g filter="url(#nvCrayon)">
        <path
          d="M0-22C2.6-7 7-2.6 22 0C7 2.6 2.6 7 0 22C-2.6 7-7 2.6-22 0C-7-2.6-2.6-7 0-22Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function CrayonSprig({
  className = "nv-dd is-sprig is-sway",
  withBlossom = false,
}: {
  className?: string;
  withBlossom?: boolean;
}) {
  const leaves = [
    { tr: "translate(0 19) scale(1 1) rotate(28)" },
    { tr: "translate(0 15) scale(-1 1) rotate(28)" },
    { tr: "translate(0.6 9) scale(1 1) rotate(24)" },
    { tr: "translate(0.6 5) scale(-1 1) rotate(24)" },
    { tr: "translate(1 -1) scale(1 1) rotate(20)" },
    { tr: "translate(1 -5) scale(-1 1) rotate(20)" },
  ];
  return (
    <svg className={className} viewBox="-32 -32 64 64" aria-hidden="true">
      <g filter="url(#nvCrayon)">
        <path
          d="M-1 30C-3 16 3 4 0-12"
          fill="none"
          stroke="#84B072"
          strokeWidth={2.6}
          strokeLinecap="round"
        />
        {leaves.map((l, idx) => (
          <g key={idx} transform={l.tr}>
            <path
              d="M0 0C7-2 12-8 10-15C3-14-1-8 0 0Z"
              fill="#CDE3B9"
              stroke="#84B072"
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <path
              d="M0 0C7-2 12-8 10-15C3-14-1-8 0 0Z"
              transform="translate(1.6 -3) scale(.45)"
              fill="#E7F3DB"
              opacity=".9"
            />
          </g>
        ))}
        {withBlossom ? (
          <g transform="translate(0 -17) scale(0.66)">
            {[9, 81, 153, 225, 297].map((rot) => (
              <g key={rot} transform={`rotate(${rot})`}>
                <ellipse
                  cx={0}
                  cy={-10.5}
                  rx={7}
                  ry={8.6}
                  fill="#F9D5DA"
                  stroke="#EC9DAD"
                  strokeWidth={2.3}
                />
                <ellipse cx={-0.8} cy={-12} rx={3} ry={3.8} fill="#FDECEE" opacity=".85" />
              </g>
            ))}
            <circle r={5.2} fill="#F7E2A4" stroke="#DDB44F" strokeWidth={2} />
            <circle cx={-1.2} cy={-1.3} r={1.6} fill="#FCF3D2" />
          </g>
        ) : (
          <g transform="translate(0 -13) rotate(-6)">
            <path
              d="M0 0C5-4 6-11 0-17C-6-11-5-4 0 0Z"
              fill="#CDE3B9"
              stroke="#84B072"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    </svg>
  );
}
