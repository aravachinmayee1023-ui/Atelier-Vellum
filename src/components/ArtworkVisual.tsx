import { useState } from 'react';
import type { Product } from '../types/store';

interface ArtworkVisualProps {
  title: string;
  category: string;
  imageUrl?: string;
  svgMotif?: Product['svgMotif'];
  imageAlt: string;
  className?: string;
  zoomScale?: number;
  zoomOrigin?: { x: number; y: number };
}

function EditorialSvgPlate({
  motif,
  title,
  category,
}: {
  motif?: Product['svgMotif'];
  title: string;
  category: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF8F4] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.14em] uppercase text-[#57534E]">
        <span className="whitespace-nowrap">Atelier Vellum</span>
        <span className="whitespace-nowrap">Archive Plate</span>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center py-2">
        {motif === 'solstice-lines' && (
          <svg
            viewBox="0 0 220 260"
            className="h-full max-h-44 w-auto text-[#191817]"
            aria-hidden="true"
          >
            <rect
              x="16"
              y="14"
              width="188"
              height="232"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeOpacity="0.28"
            />
            <line x1="110" y1="24" x2="110" y2="236" stroke="currentColor" strokeWidth="0.8" />
            <line x1="30" y1="158" x2="190" y2="158" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="110" cy="108" r="34" fill="currentColor" />
            <circle
              cx="110"
              cy="108"
              r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="3 4"
            />
            <path
              d="M 46 202 Q 110 174 174 202"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </svg>
        )}

        {motif === 'botanical-plate' && (
          <svg
            viewBox="0 0 240 180"
            className="h-full max-h-40 w-auto text-[#191817]"
            aria-hidden="true"
          >
            <rect
              x="14"
              y="14"
              width="212"
              height="152"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.3"
            />
            <rect
              x="22"
              y="22"
              width="196"
              height="136"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
            <path
              d="M 120 138 C 120 100, 120 72, 120 42"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M 120 106 C 96 102, 84 86, 78 68 C 98 72, 112 86, 120 106 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M 120 88 C 144 82, 158 66, 162 48 C 142 54, 128 68, 120 88 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="120" cy="40" r="3.5" fill="currentColor" />
          </svg>
        )}

        {motif === 'grid-ledger' && (
          <svg
            viewBox="0 0 240 180"
            className="h-full max-h-40 w-auto text-[#191817]"
            aria-hidden="true"
          >
            <rect
              x="16"
              y="16"
              width="208"
              height="148"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <line x1="16" y1="42" x2="224" y2="42" stroke="currentColor" strokeWidth="0.9" />
            <line x1="88" y1="42" x2="88" y2="164" stroke="currentColor" strokeWidth="0.8" />
            {[58, 74, 90, 106, 122, 138, 152].map((y) => (
              <line
                key={y}
                x1="24"
                y1={y}
                x2="216"
                y2={y}
                stroke="currentColor"
                strokeWidth="0.4"
                strokeOpacity="0.35"
              />
            ))}
            {[104, 120, 136, 152, 168, 184, 200].map((x) => (
              <line
                key={x}
                x1={x}
                y1="48"
                x2={x}
                y2="156"
                stroke="currentColor"
                strokeWidth="0.4"
                strokeOpacity="0.25"
              />
            ))}
            <rect x="26" y="24" width="44" height="8" fill="currentColor" fillOpacity="0.85" />
          </svg>
        )}

        {motif === 'lunar-folio' && (
          <svg
            viewBox="0 0 240 180"
            className="h-full max-h-40 w-auto text-[#191817]"
            aria-hidden="true"
          >
            <line x1="28" y1="34" x2="212" y2="34" stroke="currentColor" strokeWidth="0.8" />
            <line x1="28" y1="146" x2="212" y2="146" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="60" cy="90" r="14" fill="currentColor" />
            <circle cx="100" cy="90" r="14" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M 100 76 A 14 14 0 0 1 100 104 Z" fill="currentColor" />
            <circle cx="140" cy="90" r="14" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="180" cy="90" r="14" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          </svg>
        )}

        {!motif && (
          <div className="text-center">
            <p className="font-serif text-xl font-medium text-[#191817]">{title}</p>
            <p className="mt-1 text-xs text-[#57534E]">{category}</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[#DED8CE] pt-2 font-mono text-[9px] text-[#57534E]">
        <span className="truncate">{title}</span>
        <span className="shrink-0 whitespace-nowrap">{category}</span>
      </div>
    </div>
  );
}

export function ArtworkVisual({
  title,
  category,
  imageUrl,
  svgMotif,
  imageAlt,
  className = '',
  zoomScale = 1,
  zoomOrigin = { x: 50, y: 50 },
}: ArtworkVisualProps) {
  const [hasError, setHasError] = useState(false);

  const transformStyle = {
    transform: `scale(${zoomScale})`,
    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
  };

  if (!imageUrl || hasError) {
    return (
      <div className={`overflow-hidden bg-[#EFECE4] ${className}`}>
        <div
          className="h-full w-full transition-transform duration-200 ease-out"
          style={transformStyle}
        >
          <EditorialSvgPlate motif={svgMotif} title={title} category={category} />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFECE4] ${className}`}>
      <img
        src={imageUrl}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={transformStyle}
        className="h-full w-full object-cover transition-transform duration-200 ease-out"
      />
    </div>
  );
}
