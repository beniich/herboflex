import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  withText?: boolean;
  withSubtitle?: boolean;
  theme?: "green" | "emerald" | "glow";
}

export default function BrandLogo({
  className = "",
  size = "md",
  withText = true,
  withSubtitle = true,
  theme = "emerald"
}: BrandLogoProps) {
  // Sizing mapping for the visual icon container
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-16 h-16"
  };

  // Sizing mapping for typography text sizes
  const titleSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
    xl: "text-2xl"
  };

  const subtitleSizes = {
    sm: "text-[8px]",
    md: "text-[9px]",
    lg: "text-[10px]",
    xl: "text-xs"
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="herboferme-brand-header-logo">
      {/* High-quality SVG logo representation representing leafy green organic agriculture & cyber-protection defense lines */}
      <div 
        className={`${iconSizes[size]} flex items-center justify-center shrink-0 rounded-xl bg-slate-950/60 border border-emerald-500/20 backdrop-blur-md shadow-lg shadow-emerald-500/10 transition hover:border-emerald-500/40 relative group`}
        id="herboferme-svg-symbol-wrapper"
      >
        {/* Subtle decorative glowing background ring */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-emerald-500-10 to-teal-500-10 opacity-70 group-hover:opacity-100 transition blur-xs" />
        
        {/* Crisp vector path */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full p-1.5"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Emerald Cyber Gradient */}
            <linearGradient id="cyberGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            {/* Glowing Center Core */}
            <linearGradient id="glowingCoreGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>

            {/* Dynamic Drop-shadow element */}
            <filter id="svgLightGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer Layer: Cybersecurity Protective Shield Silhouette */}
          <path 
            d="M50 8 C72 13 86 19 86 38 C86 64 68 83 50 92 C32 83 14 64 14 38 C14 19 28 13 50 8 Z" 
            stroke="url(#cyberGreenGrad)" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="#011b0b"
            fillOpacity="0.8"
          />

          {/* Inside Layer: Inner Core Shield Defense line */}
          <path 
            d="M50 15 C66 19 77 24 77 38 C77 58 63 73 50 81 C37 73 23 58 23 38 C23 24 34 19 50 15 Z" 
            stroke="#047857" 
            strokeWidth="1.5" 
            strokeDasharray="3 3.5"
            strokeLinecap="round"
          />

          {/* Cyber Nodes IoT Connectivity Vectors */}
          <line x1="50" y1="36" x2="32" y2="48" stroke="#059669" strokeWidth="1.2" opacity="0.6" />
          <line x1="50" y1="50" x2="68" y2="38" stroke="#059669" strokeWidth="1.2" opacity="0.6" />
          <line x1="50" y1="64" x2="34" y2="68" stroke="#059669" strokeWidth="1.2" opacity="0.6" />

          {/* Organic Core: Premium intersecting leafy tree branches (Herboferme Leaf Emblem) */}
          <path 
            d="M50 25 C50 25 32 45 42 66 C48 76 50 79 50 79 C50 79 52 76 58 66 C68 45 50 25 50 25 Z" 
            fill="url(#glowingCoreGrad)" 
            filter="url(#svgLightGlow)"
            opacity="0.95"
          />

          {/* Leaf central spine line pointing up */}
          <path 
            d="M50 79 V32" 
            stroke="#022c22" 
            strokeWidth="2.2" 
            strokeLinecap="round"
          />

          {/* High-fidelity glowing technological IoT Nodes (Small circles) */}
          <circle cx="32" cy="48" r="3" fill="#6ee7b7" stroke="#047857" strokeWidth="1" />
          <circle cx="68" cy="38" r="3" fill="#6ee7b7" stroke="#047857" strokeWidth="1" />
          <circle cx="34" cy="68" r="3" fill="#34d399" stroke="#047857" strokeWidth="1" />
          <circle cx="50" cy="32" r="2.5" fill="#ffffff" />
        </svg>
      </div>

      {withText && (
        <div className="flex flex-col select-none" id="herboferme-brand-text-block">
          <h1 className={`font-black text-white uppercase tracking-tight font-sans leading-none ${titleSizes[size]}`}>
            Herboferme
          </h1>
          {withSubtitle && (
            <span className={`font-mono text-emerald-400 tracking-wider uppercase block mt-1 font-extrabold leading-none ${subtitleSizes[size]}`}>
              Certifié ISO-27001
            </span>
          )}
        </div>
      )}
    </div>
  );
}
