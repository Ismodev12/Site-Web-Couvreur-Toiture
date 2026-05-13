/**
 * Logo premium — Couvreur Andernos
 * Style : badge carré arrondi avec gradient brand + toit architectural minimal + accent terracotta
 */
export default function Logo({ variant = 'dark', size = 40 }) {
  const isLight = variant === 'light'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Couvreur Andernos logo"
    >
      <defs>
        <linearGradient id="bg-grad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isLight ? 'rgba(255,255,255,0.18)' : '#0e4f9b'} />
          <stop offset="100%" stopColor={isLight ? 'rgba(255,255,255,0.06)' : '#1a7fe0'} />
        </linearGradient>
        <linearGradient id="roof-grad" x1="8" y1="24" x2="36" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
          <stop offset="100%" stopColor="rgba(255,255,255,1)" />
        </linearGradient>
      </defs>

      {/* Badge background */}
      <rect width="44" height="44" rx="11" fill="url(#bg-grad)" />
      {/* Border */}
      <rect
        width="43" height="43" x="0.5" y="0.5"
        rx="10.5"
        stroke={isLight ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'}
        strokeWidth="1"
        fill="none"
      />

      {/* Toit — versant gauche */}
      <path
        d="M9 26.5 L22 11 L22 26.5 Z"
        fill={isLight ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.95)'}
      />
      {/* Toit — versant droit */}
      <path
        d="M22 11 L35 26.5 L22 26.5 Z"
        fill={isLight ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.45)'}
      />

      {/* Accent terracotta — gouttière */}
      <rect
        x="8" y="27.5"
        width="28" height="3"
        rx="1.5"
        fill={isLight ? 'rgba(255,255,255,0.5)' : '#c1703f'}
      />

      {/* Faîtage — point de sommet */}
      <circle
        cx="22" cy="11"
        r="1.8"
        fill={isLight ? 'rgba(255,255,255,0.9)' : '#c1703f'}
      />
    </svg>
  )
}
