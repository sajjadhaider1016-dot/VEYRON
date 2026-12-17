import type { ArticleCategory } from "@/content/articles/types";

/** Generative cover art per research category: abstract, on-brand and image-free. */
export function ArticleCover({ category, className = "" }: { category: ArticleCategory; className?: string }) {
  return (
    <div className={`relative overflow-hidden border hairline bg-ink-2 ${className}`} aria-hidden>
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_70%_40%,rgba(57,123,255,0.22),transparent_70%)]" />
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="relative h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]">
        {category === "Automation" && (
          <g fill="none">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M -10 ${70 + i * 28} C 120 ${70 + i * 28}, 160 125, 260 125 S 360 ${60 + i * 32}, 420 ${60 + i * 32}`} stroke={i === 2 ? "#53D7F2" : "rgba(201,206,216,0.3)"} strokeWidth={i === 2 ? 1.5 : 1} />
            ))}
            {[90, 170, 260, 330].map((x) => (
              <rect key={x} x={x - 9} y={116} width="18" height="18" fill="#050608" stroke="#C9CED8" strokeOpacity="0.6" />
            ))}
            <circle cx="260" cy="125" r="4" fill="#53D7F2" />
          </g>
        )}
        {category === "Agents" && (
          <g fill="none">
            {[40, 70, 100].map((r) => (
              <ellipse key={r} cx="250" cy="125" rx={r * 1.6} ry={r * 0.7} stroke="rgba(201,206,216,0.28)" transform={`rotate(${r / 3 - 20} 250 125)`} />
            ))}
            <circle cx="250" cy="125" r="18" fill="#050608" stroke="#397BFF" />
            <circle cx="250" cy="125" r="4" fill="#53D7F2" />
            {[[150, 90], [330, 80], [180, 175], [350, 165], [120, 140]].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <line x1="250" y1="125" x2={x} y2={y} stroke="rgba(57,123,255,0.45)" />
                <rect x={x - 6} y={y - 6} width="12" height="12" fill="#050608" stroke="#C9CED8" strokeOpacity="0.7" />
              </g>
            ))}
          </g>
        )}
        {category === "Document Intelligence" && (
          <g>
            <rect x="80" y="40" width="130" height="170" fill="#050608" stroke="rgba(201,206,216,0.35)" />
            {Array.from({ length: 10 }, (_, i) => (
              <rect key={i} x="96" y={60 + i * 14} width={[90, 70, 96, 60, 84, 98, 50, 88, 76, 64][i]} height="4" fill={[2, 5, 7].includes(i) ? "#53D7F2" : "rgba(161,167,179,0.3)"} />
            ))}
            {[2, 5, 7].map((i, j) => (
              <g key={i}>
                <path d={`M ${96 + [96, 98, 88][j]} ${62 + i * 14} C 250 ${62 + i * 14}, 250 ${80 + j * 40}, 280 ${80 + j * 40}`} fill="none" stroke="#53D7F2" strokeOpacity="0.5" strokeDasharray="3 4" />
                <rect x="280" y={68 + j * 40} width="90" height="24" fill="#050608" stroke="rgba(201,206,216,0.35)" />
                <rect x="290" y={78 + j * 40} width={[50, 64, 40][j]} height="4" fill="#F3F4F6" fillOpacity="0.8" />
              </g>
            ))}
          </g>
        )}
        {category === "Custom AI" && (
          <g fill="none">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={150 + c * 70}
                  y={38 + r * 46}
                  width="56"
                  height="30"
                  fill="#050608"
                  stroke={r === 2 ? "#53D7F2" : "rgba(201,206,216,0.35)"}
                  strokeOpacity={r === 2 ? 0.8 : 1}
                />
              )),
            )}
            {[0, 1, 2].map((r) => (
              <path key={r} d={`M 178 ${68 + r * 46} V ${84 + r * 46} M 248 ${68 + r * 46} V ${84 + r * 46} M 318 ${68 + r * 46} V ${84 + r * 46}`} stroke="rgba(201,206,216,0.25)" strokeDasharray="2 3" />
            ))}
            <path d="M 378 145 C 396 145, 396 53, 378 53" stroke="#53D7F2" strokeOpacity="0.6" strokeDasharray="3 4" />
            <circle cx="378" cy="53" r="3" fill="#53D7F2" />
          </g>
        )}
      </svg>
    </div>
  );
}
