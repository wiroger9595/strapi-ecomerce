import type { ReactNode } from 'react';

// Shared palette for wireframes
const W = '#FFFFFF';
const L = '#E8E8F0';   // light line / divider
const M = '#C8C8D8';   // medium element
const D = '#9898B0';   // dark text-like block
const B = '#4945FF';   // brand accent

function Svg({ children, h = 80 }: { children: ReactNode; h?: number }) {
  return (
    <svg viewBox={`0 0 200 ${h}`} xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="200" height={h} fill="#F6F6F9" rx="2" />
      {children}
    </svg>
  );
}

// ── Navbar ──────────────────────────────────────────────────────────────────
export function NavbarPreview() {
  return (
    <Svg h={48}>
      <rect x="0" y="0" width="200" height="48" fill={W} />
      {/* logo */}
      <rect x="10" y="16" width="28" height="16" rx="3" fill={L} />
      {/* nav links */}
      <rect x="50" y="20" width="20" height="8" rx="2" fill={L} />
      <rect x="76" y="20" width="20" height="8" rx="2" fill={L} />
      <rect x="102" y="20" width="20" height="8" rx="2" fill={L} />
      {/* CTA */}
      <rect x="155" y="16" width="36" height="16" rx="4" fill={B} />
      {/* divider */}
      <line x1="0" y1="47" x2="200" y2="47" stroke={L} />
    </Svg>
  );
}

// ── Hero ────────────────────────────────────────────────────────────────────
export function HeroPreview() {
  return (
    <Svg h={80}>
      <rect x="0" y="0" width="200" height="80" fill="#F0F0FF" />
      {/* left: text */}
      <rect x="10" y="12" width="70" height="10" rx="2" fill={D} />
      <rect x="10" y="26" width="50" height="7" rx="2" fill={M} />
      <rect x="10" y="37" width="60" height="5" rx="2" fill={L} />
      <rect x="10" y="45" width="55" height="5" rx="2" fill={L} />
      {/* buttons */}
      <rect x="10" y="57" width="36" height="13" rx="3" fill={B} />
      <rect x="52" y="57" width="36" height="13" rx="3" fill={L} />
      {/* right: image placeholder */}
      <rect x="105" y="8" width="85" height="64" rx="4" fill={M} />
      <rect x="135" y="28" width="24" height="24" rx="12" fill={L} />
    </Svg>
  );
}

// ── Banner ──────────────────────────────────────────────────────────────────
export function BannerPreview() {
  return (
    <Svg h={56}>
      <rect x="0" y="0" width="200" height="56" fill="#E0E0EC" />
      {/* overlay text centered */}
      <rect x="60" y="10" width="80" height="10" rx="2" fill={W} />
      <rect x="70" y="24" width="60" height="7" rx="2" fill={L} />
      <rect x="80" y="38" width="40" height="12" rx="3" fill={B} />
    </Svg>
  );
}

// ── Features ────────────────────────────────────────────────────────────────
export function FeaturesPreview() {
  return (
    <Svg h={80}>
      {/* title */}
      <rect x="55" y="8" width="90" height="9" rx="2" fill={D} />
      <rect x="70" y="21" width="60" height="6" rx="2" fill={M} />
      {/* 4 feature cards */}
      {[0, 1, 2, 3].map(i => {
        const x = 10 + i * 46;
        return (
          <g key={i}>
            <rect x={x} y="34" width="38" height="38" rx="4" fill={W} stroke={L} strokeWidth="1" />
            <rect x={x + 12} y="40" width="14" height="14" rx="7" fill={B} opacity="0.3" />
            <rect x={x + 6} y="58" width="26" height="5" rx="2" fill={L} />
            <rect x={x + 10} y="66" width="18" height="4" rx="2" fill={L} />
          </g>
        );
      })}
    </Svg>
  );
}

// ── ProductGrid ──────────────────────────────────────────────────────────────
export function ProductGridPreview() {
  return (
    <Svg h={80}>
      <rect x="55" y="8" width="90" height="9" rx="2" fill={D} />
      {/* 4 product cards with image area */}
      {[0, 1, 2, 3].map(i => {
        const x = 10 + i * 46;
        return (
          <g key={i}>
            <rect x={x} y="24" width="38" height="48" rx="4" fill={W} stroke={L} strokeWidth="1" />
            <rect x={x} y="24" width="38" height="26" rx="4" fill={M} />
            <rect x={x + 6} y="54" width="26" height="5" rx="2" fill={D} />
            <rect x={x + 6} y="62" width="16" height="5" rx="2" fill={B} opacity="0.5" />
          </g>
        );
      })}
    </Svg>
  );
}

// ── Gallery ──────────────────────────────────────────────────────────────────
export function GalleryPreview() {
  return (
    <Svg h={80}>
      {/* title */}
      <rect x="55" y="6" width="90" height="9" rx="2" fill={D} />
      {/* photo grid: 3 + 2 */}
      {[0, 1, 2].map(i => (
        <rect key={i} x={10 + i * 62} y="22" width="55" height="36" rx="3" fill={M} />
      ))}
      {[0, 1].map(i => (
        <rect key={i} x={27 + i * 72} y="62" width="62" height="12" rx="3" fill={L} />
      ))}
    </Svg>
  );
}

// ── Testimonials ─────────────────────────────────────────────────────────────
export function TestimonialsPreview() {
  return (
    <Svg h={72}>
      <rect x="45" y="6" width="110" height="9" rx="2" fill={D} />
      {/* 3 stat cards */}
      {[0, 1, 2].map(i => (
        <g key={i}>
          <rect x={10 + i * 62} y="22" width="54" height="44" rx="4" fill={W} stroke={L} strokeWidth="1" />
          <rect x={22 + i * 62} y="30" width="30" height="14" rx="2" fill={B} opacity="0.25" />
          <rect x={18 + i * 62} y="48" width="38" height="6" rx="2" fill={L} />
          <rect x={24 + i * 62} y="57" width="26" height="4" rx="2" fill={L} />
        </g>
      ))}
    </Svg>
  );
}

// ── NumberStats ───────────────────────────────────────────────────────────────
export function NumberStatsPreview() {
  return (
    <Svg h={72}>
      <rect x="0" y="0" width="200" height="72" fill="#4945FF" rx="2" />
      <rect x="50" y="6" width="100" height="9" rx="2" fill={W} opacity="0.8" />
      <rect x="65" y="18" width="70" height="6" rx="2" fill={W} opacity="0.4" />
      {/* 3 number boxes */}
      {[0, 1, 2].map(i => (
        <g key={i}>
          <rect x={12 + i * 62} y="30" width="54" height="32" rx="4" fill={W} opacity="0.15" />
          <rect x={24 + i * 62} y="36" width="30" height="12" rx="2" fill={W} opacity="0.8" />
          <rect x={22 + i * 62} y="52" width="34" height="5" rx="2" fill={W} opacity="0.4" />
        </g>
      ))}
    </Svg>
  );
}

// ── LogoWall ──────────────────────────────────────────────────────────────────
export function LogoWallPreview() {
  return (
    <Svg h={64}>
      <rect x="55" y="6" width="90" height="8" rx="2" fill={D} />
      <rect x="70" y="17" width="60" height="5" rx="2" fill={M} />
      {/* 5 logo boxes */}
      {[0, 1, 2, 3, 4].map(i => (
        <rect key={i} x={8 + i * 38} y="28" width="32" height="28" rx="4" fill={W} stroke={L} strokeWidth="1" />
      ))}
    </Svg>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────
export function CTAPreview() {
  return (
    <Svg h={64}>
      <rect x="0" y="0" width="200" height="64" fill="#FFF3E0" rx="2" />
      <rect x="40" y="10" width="120" height="12" rx="2" fill={D} />
      <rect x="55" y="26" width="90" height="7" rx="2" fill={M} />
      <rect x="60" y="40" width="36" height="14" rx="3" fill={B} />
      <rect x="104" y="40" width="36" height="14" rx="3" fill={L} />
    </Svg>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
export function ContactPreview() {
  return (
    <Svg h={80}>
      {/* left: text */}
      <rect x="10" y="8" width="70" height="10" rx="2" fill={D} />
      <rect x="10" y="22" width="80" height="6" rx="2" fill={M} />
      <rect x="10" y="32" width="80" height="5" rx="2" fill={L} />
      {/* contact info rows */}
      {[44, 54, 64].map((y, i) => (
        <g key={i}>
          <rect x="10" y={y} width="10" height="10" rx="5" fill={B} opacity="0.3" />
          <rect x="26" y={y + 2} width="55" height="6" rx="2" fill={L} />
        </g>
      ))}
      {/* right: map placeholder */}
      <rect x="105" y="8" width="85" height="64" rx="4" fill={L} />
      <rect x="138" y="30" width="20" height="20" rx="10" fill={M} />
    </Svg>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
export function FooterPreview() {
  return (
    <Svg h={64}>
      <rect x="0" y="0" width="200" height="64" fill="#32324D" rx="2" />
      {/* logo */}
      <rect x="10" y="8" width="28" height="12" rx="2" fill={W} opacity="0.5" />
      {/* 3 link columns */}
      {[0, 1, 2].map(col => (
        <g key={col}>
          <rect x={60 + col * 48} y="8" width="36" height="6" rx="2" fill={W} opacity="0.7" />
          {[0, 1, 2].map(row => (
            <rect key={row} x={60 + col * 48} y={18 + row * 9} width="28" height="5" rx="2" fill={W} opacity="0.3" />
          ))}
        </g>
      ))}
      {/* divider + copyright */}
      <line x1="10" y1="54" x2="190" y2="54" stroke={W} strokeOpacity="0.2" />
      <rect x="55" y="57" width="90" height="4" rx="2" fill={W} opacity="0.2" />
    </Svg>
  );
}

// ── Registry map ──────────────────────────────────────────────────────────────
export const templatePreviews: Record<string, () => ReactNode> = {
  Navbar:       NavbarPreview,
  Hero:         HeroPreview,
  Banner:       BannerPreview,
  Features:     FeaturesPreview,
  ProductGrid:  ProductGridPreview,
  Gallery:      GalleryPreview,
  Testimonials: TestimonialsPreview,
  NumberStats:  NumberStatsPreview,
  LogoWall:     LogoWallPreview,
  CTA:          CTAPreview,
  Contact:      ContactPreview,
  Footer:       FooterPreview,
};
