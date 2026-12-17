interface PurpleOrbProps {
  size?: 'lg' | 'sm';
  isSpinning?: boolean;
}

export function PurpleOrb({ size = 'lg', isSpinning = false }: PurpleOrbProps) {
  const dimensions = size === 'lg' ? 'w-[60px] h-[60px] sm:w-[74px] sm:h-[74px]' : 'w-9 h-9';
  const haloDimensions = size === 'lg' ? 'w-[80px] h-[80px] sm:w-[96px] sm:h-[96px]' : 'w-12 h-12';

  return (
    <div className="relative inline-flex items-center justify-center select-none" aria-hidden="true">
      {/* Ambient lavender glow behind the orb */}
      <div
        className={`absolute rounded-full bg-gradient-to-tr from-[#9333EA]/35 via-[#C084FC]/45 to-[#E879F9]/30 blur-xl animate-orb-pulse ${haloDimensions}`}
      />
      {/* 3D glossy violet sphere matching the reference hero orb */}
      <div
        className={`relative rounded-full animate-orb-float transition-transform duration-500 ${dimensions} ${
          isSpinning ? 'scale-105' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #F8E8FF 0%, #E0A3FF 22%, #B855F7 54%, #7E22CE 85%, #581C87 100%)',
          boxShadow:
            '0 14px 32px -6px rgba(147, 51, 234, 0.42), inset -6px -10px 18px rgba(88, 28, 135, 0.45), inset 5px 6px 14px rgba(255, 255, 255, 0.72)',
        }}
      >
        {/* Top-left specular highlight */}
        <div
          className="absolute top-[13%] left-[18%] w-[36%] h-[24%] rounded-full opacity-80 blur-[1px]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 100%)',
            transform: 'rotate(-22deg)',
          }}
        />
        {/* Soft lower rim bounce light */}
        <div
          className="absolute bottom-[10%] right-[16%] w-[44%] h-[22%] rounded-full opacity-45 blur-[2px]"
          style={{
            background: 'radial-gradient(circle, rgba(245, 208, 254, 0.9) 0%, rgba(245, 208, 254, 0) 75%)',
          }}
        />
      </div>
    </div>
  );
}
