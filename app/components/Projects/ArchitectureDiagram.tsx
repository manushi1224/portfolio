import React from "react";

export type DiagramVariant = "floorplan" | "shopping" | "news" | "rag";

interface ArchitectureDiagramProps {
  variant: DiagramVariant;
  compact?: boolean;
}

const NODE_STYLE =
  "fill-white stroke-[#cfcabe] stroke-[1.25]";
const ACCENT_NODE_STYLE =
  "fill-[#fff7f4] stroke-[#c84312] stroke-[1.5]";
const INK_NODE_STYLE =
  "fill-[#0e1116] stroke-[#0e1116] stroke-[1.25]";

export function ArchitectureDiagram({ variant, compact = false }: ArchitectureDiagramProps) {
  const heightClass = compact ? "h-40" : "h-56 sm:h-60";

  return (
    <div
      className={`relative w-full ${heightClass} bg-paper border-b border-paper-border flex items-center justify-center p-4 overflow-hidden`}
    >
      {variant === "floorplan" && (
        <svg
          viewBox="0 0 480 180"
          className="w-full h-full max-w-[460px]"
          role="img"
          aria-label="Architecture diagram: DWG/DXF drawings processed by FastAPI AI detection, edited in React and Konva.js canvas, and persisted to Supabase PostgreSQL feedback loop"
        >
          {/* Flow arrows */}
          <line x1="108" y1="74" x2="146" y2="74" stroke="#c84312" strokeWidth="1.75" className="animate-signal" />
          <polygon points="146,70 154,74 146,78" fill="#c84312" />

          <line x1="256" y1="74" x2="294" y2="74" stroke="#c84312" strokeWidth="1.75" className="animate-signal" />
          <polygon points="294,70 302,74 294,78" fill="#c84312" />

          {/* Feedback loop back to FastAPI */}
          <path
            d="M 380 104 L 380 144 L 204 144 L 204 112"
            fill="none"
            stroke="#0f3d5e"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <polygon points="200,114 204,106 208,114" fill="#0f3d5e" />

          {/* Node 1: CAD Input */}
          <rect x="12" y="44" width="96" height="60" rx="8" className={NODE_STYLE} />
          <text x="60" y="68" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            DWG / DXF
          </text>
          <text x="60" y="85" textAnchor="middle" className="fill-[#524e46] text-[9px] font-mono">
            Floorplans
          </text>

          {/* Node 2: FastAPI AI */}
          <rect x="156" y="44" width="100" height="60" rx="8" className={INK_NODE_STYLE} />
          <text x="206" y="68" textAnchor="middle" className="fill-white text-[11px] font-bold font-sans">
            FastAPI AI
          </text>
          <text x="206" y="85" textAnchor="middle" className="fill-[#cfcabe] text-[9px] font-mono">
            Unit Detection
          </text>

          {/* Node 3: Konva Canvas */}
          <rect x="304" y="44" width="160" height="60" rx="8" className={ACCENT_NODE_STYLE} />
          <text x="384" y="67" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            React + Konva.js Editor
          </text>
          <text x="384" y="85" textAnchor="middle" className="fill-[#c84312] text-[9px] font-mono">
            Zustand · TanStack Query
          </text>

          {/* Feedback Label */}
          <rect x="234" y="131" width="128" height="24" rx="12" className="fill-white stroke-[#0f3d5e] stroke-[1]" />
          <text x="298" y="146" textAnchor="middle" className="fill-[#0f3d5e] text-[9px] font-mono font-bold">
            Supabase Feedback DB
          </text>
        </svg>
      )}

      {variant === "shopping" && (
        <svg
          viewBox="0 0 480 180"
          className="w-full h-full max-w-[460px]"
          role="img"
          aria-label="Architecture diagram: 30 retailers ingested via Go workers into MySQL storing 500,000 product records, powering Semantic Search and React/Laravel REST APIs"
        >
          {/* Parallel input lanes */}
          <path d="M 106 54 L 146 82" stroke="#6e695f" strokeWidth="1.5" fill="none" />
          <path d="M 106 90 L 146 90" stroke="#c84312" strokeWidth="1.75" className="animate-signal" fill="none" />
          <path d="M 106 126 L 146 98" stroke="#6e695f" strokeWidth="1.5" fill="none" />

          <line x1="256" y1="90" x2="294" y2="90" stroke="#c84312" strokeWidth="1.75" className="animate-signal" />
          <polygon points="294,86 302,90 294,94" fill="#c84312" />

          {/* Split to MySQL & Semantic Search */}
          <path d="M 358 64 L 358 46" stroke="#0f3d5e" strokeWidth="1.5" fill="none" />

          {/* Left: 30 Retailers */}
          <rect x="12" y="34" width="94" height="34" rx="6" className={NODE_STYLE} />
          <text x="59" y="55" textAnchor="middle" className="fill-[#383530] text-[10px] font-mono">
            Retailer Feeds
          </text>

          <rect x="12" y="73" width="94" height="34" rx="6" className={ACCENT_NODE_STYLE} />
          <text x="59" y="94" textAnchor="middle" className="fill-[#c84312] text-[10px] font-mono font-bold">
            30 Retailers
          </text>

          <rect x="12" y="112" width="94" height="34" rx="6" className={NODE_STYLE} />
          <text x="59" y="133" textAnchor="middle" className="fill-[#383530] text-[10px] font-mono">
            Onboarding API
          </text>

          {/* Center: Go Workers */}
          <rect x="150" y="56" width="106" height="68" rx="8" className={INK_NODE_STYLE} />
          <text x="203" y="84" textAnchor="middle" className="fill-white text-[11px] font-bold font-sans">
            Go Ingestion
          </text>
          <text x="203" y="102" textAnchor="middle" className="fill-[#cfcabe] text-[9px] font-mono">
            ~500k Records
          </text>

          {/* Right: MySQL + Discovery */}
          <rect x="304" y="22" width="160" height="44" rx="8" className={NODE_STYLE} />
          <text x="384" y="41" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            MySQL Structured Store
          </text>
          <text x="384" y="56" textAnchor="middle" className="fill-[#524e46] text-[9px] font-mono">
            Indexed Queries
          </text>

          <rect x="304" y="84" width="160" height="68" rx="8" className={ACCENT_NODE_STYLE} />
          <text x="384" y="110" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            Semantic Discovery
          </text>
          <text x="384" y="128" textAnchor="middle" className="fill-[#c84312] text-[9px] font-mono">
            Go · React · Laravel APIs
          </text>
        </svg>
      )}

      {variant === "news" && (
        <svg
          viewBox="0 0 480 180"
          className="w-full h-full max-w-[460px]"
          role="img"
          aria-label="Architecture diagram: Configurable external RSS feeds ingested by Go Gin and GORM into MySQL with Goose migrations, served to a React 19 TypeScript admin portal"
        >
          <line x1="112" y1="88" x2="152" y2="88" stroke="#c84312" strokeWidth="1.75" className="animate-signal" />
          <polygon points="152,84 160,88 152,92" fill="#c84312" />

          <line x1="274" y1="88" x2="312" y2="88" stroke="#c84312" strokeWidth="1.75" className="animate-signal" />
          <polygon points="312,84 320,88 312,92" fill="#c84312" />

          <line x1="217" y1="122" x2="217" y2="140" stroke="#0f3d5e" strokeWidth="1.5" />

          {/* RSS Sources */}
          <rect x="12" y="54" width="100" height="68" rx="8" className={NODE_STYLE} />
          <text x="62" y="82" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            RSS Sources
          </text>
          <text x="62" y="100" textAnchor="middle" className="fill-[#524e46] text-[9px] font-mono">
            Multi-Client
          </text>

          {/* Go Gin GORM */}
          <rect x="162" y="54" width="112" height="68" rx="8" className={INK_NODE_STYLE} />
          <text x="218" y="82" textAnchor="middle" className="fill-white text-[11px] font-bold font-sans">
            Go · Gin · GORM
          </text>
          <text x="218" y="100" textAnchor="middle" className="fill-[#cfcabe] text-[9px] font-mono">
            JWT · RBAC · bcrypt
          </text>

          {/* MySQL + Goose */}
          <rect x="148" y="140" width="140" height="28" rx="14" className="fill-white stroke-[#0f3d5e] stroke-[1]" />
          <text x="218" y="158" textAnchor="middle" className="fill-[#0f3d5e] text-[9px] font-mono font-bold">
            MySQL + Goose Migrations
          </text>

          {/* React 19 Admin */}
          <rect x="322" y="54" width="146" height="68" rx="8" className={ACCENT_NODE_STYLE} />
          <text x="395" y="82" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            React 19 Admin UI
          </text>
          <text x="395" y="100" textAnchor="middle" className="fill-[#c84312] text-[9px] font-mono">
            Redux Toolkit · Cookies
          </text>
        </svg>
      )}

      {variant === "rag" && (
        <svg
          viewBox="0 0 480 180"
          className="w-full h-full max-w-[460px]"
          role="img"
          aria-label="Architecture diagram: User queries embedded and matched against vector context store, routed through AI APIs and optimized SQL services to deliver RAG responses"
        >
          <line x1="112" y1="88" x2="152" y2="88" stroke="#c84312" strokeWidth="1.75" className="animate-signal" />
          <polygon points="152,84 160,88 152,92" fill="#c84312" />

          <line x1="286" y1="88" x2="324" y2="88" stroke="#c84312" strokeWidth="1.75" className="animate-signal" />
          <polygon points="324,84 332,88 324,92" fill="#c84312" />

          {/* User Query */}
          <rect x="12" y="56" width="100" height="64" rx="8" className={NODE_STYLE} />
          <text x="62" y="82" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            User Query
          </text>
          <text x="62" y="100" textAnchor="middle" className="fill-[#524e46] text-[9px] font-mono">
            Web Chat UI
          </text>

          {/* Retrieval Engine */}
          <rect x="162" y="42" width="124" height="92" rx="8" className={INK_NODE_STYLE} />
          <text x="224" y="72" textAnchor="middle" className="fill-white text-[11px] font-bold font-sans">
            RAG Retrieval
          </text>
          <text x="224" y="92" textAnchor="middle" className="fill-[#cfcabe] text-[9px] font-mono">
            Vector Embeddings
          </text>
          <text x="224" y="110" textAnchor="middle" className="fill-[#cfcabe] text-[9px] font-mono">
            + Tuned SQL Logic
          </text>

          {/* Grounded Response */}
          <rect x="334" y="56" width="134" height="64" rx="8" className={ACCENT_NODE_STYLE} />
          <text x="401" y="82" textAnchor="middle" className="fill-[#0e1116] text-[11px] font-bold font-sans">
            AI Response
          </text>
          <text x="401" y="100" textAnchor="middle" className="fill-[#c84312] text-[9px] font-mono">
            Contextual · Grounded
          </text>
        </svg>
      )}
    </div>
  );
}
