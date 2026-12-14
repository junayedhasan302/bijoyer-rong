"use client";

import { BANGLADESH_MAP_PATH } from "@/components/ui/BangladeshArt";

export default function TemplateThumbnail({ template, className = "w-full h-full" }) {
  const { width, height, background, elements, id } = template;
  const gradId = `bg-grad-${id}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={template.title}
    >
      <defs>
        {background.type === "gradient" && (
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={background.color} />
            <stop offset="100%" stopColor={background.gradientTo || background.color} />
          </linearGradient>
        )}
      </defs>

      <rect
        width={width}
        height={height}
        fill={background.type === "gradient" ? `url(#${gradId})` : background.color}
      />

      {elements.map((el) => {
        if (el.type === "rect") {
          return (
            <rect
              key={el.id}
              x={el.x}
              y={el.y}
              width={el.width}
              height={el.height}
              rx={el.rx || 0}
              fill={el.fill || "transparent"}
              stroke={el.stroke || "none"}
              strokeWidth={el.strokeWidth || 0}
              opacity={el.opacity ?? 1}
            />
          );
        }

        if (el.type === "circle") {
          return (
            <circle
              key={el.id}
              cx={el.x}
              cy={el.y}
              r={el.radius}
              fill={el.fill || "transparent"}
              stroke={el.stroke || "none"}
              strokeWidth={el.strokeWidth || 0}
              opacity={el.opacity ?? 1}
            />
          );
        }

        if (el.type === "imagePlaceholder") {
          if (el.shape === "circle") {
            return (
              <g key={el.id}>
                <circle
                  cx={el.x}
                  cy={el.y}
                  r={el.radius}
                  fill={el.fill}
                  stroke={el.stroke}
                  strokeWidth={el.strokeWidth || 2}
                />
                <text
                  x={el.x}
                  y={el.y + 8}
                  textAnchor="middle"
                  fill="#D6AD60"
                  fontSize={Math.max(18, el.radius * 0.16)}
                  fontFamily="sans-serif"
                >
                  {el.label}
                </text>
              </g>
            );
          }
          return (
            <g key={el.id}>
              <rect
                x={el.x}
                y={el.y}
                width={el.width}
                height={el.height}
                rx={14}
                fill={el.fill}
                stroke={el.stroke}
                strokeWidth={el.strokeWidth || 2}
              />
              <text
                x={el.x + el.width / 2}
                y={el.y + el.height / 2 + 8}
                textAnchor="middle"
                fill="#D6AD60"
                fontSize={Math.max(20, Math.min(el.width, el.height) * 0.08)}
                fontFamily="sans-serif"
              >
                {el.label}
              </text>
            </g>
          );
        }

        if (el.type === "motif" && el.motifName === "bangladesh-map") {
          const s = el.scale || 1;
          return (
            <g
              key={el.id}
              transform={`translate(${el.x - 200 * s}, ${el.y - 235 * s}) scale(${s})`}
              opacity={el.opacity ?? 0.3}
            >
              <path d={BANGLADESH_MAP_PATH} fill={el.fill} />
            </g>
          );
        }

        if (el.type === "text") {
          const anchor =
            el.textAlign === "left"
              ? "start"
              : el.textAlign === "right"
              ? "end"
              : "middle";
          return (
            <text
              key={el.id}
              x={el.x}
              y={el.y + el.fontSize * 0.85}
              textAnchor={anchor}
              fill={el.fill}
              fontSize={el.fontSize}
              fontWeight={el.fontWeight || "600"}
              fontFamily="var(--font-hind-siliguri), sans-serif"
            >
              {el.text}
            </text>
          );
        }

        return null;
      })}
    </svg>
  );
}
