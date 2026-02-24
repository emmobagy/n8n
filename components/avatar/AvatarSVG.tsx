// ============================================
// AVATAR SVG ILLUSTRATIONS
// Avatar stilizzati per ogni background culturale
// ============================================

interface AvatarSVGProps {
  avatarId: string;
  size?: number;
  className?: string;
}

// Colori per ogni avatar
const AVATAR_COLORS: Record<string, {
  skin: string; skinShadow: string;
  hair: string; outfit: string;
  background: string; bgAccent: string;
}> = {
  euro_m:    { skin: '#FDBCB4', skinShadow: '#E8967A', hair: '#6B4226', outfit: '#2563EB', background: '#DBEAFE', bgAccent: '#93C5FD' },
  euro_f:    { skin: '#FCE4D6', skinShadow: '#F0B89A', hair: '#D4A843', outfit: '#EC4899', background: '#FCE7F3', bgAccent: '#F9A8D4' },
  africa_m:  { skin: '#8B5E3C', skinShadow: '#6B4226', hair: '#1A1008', outfit: '#F97316', background: '#FEF3C7', bgAccent: '#FCD34D' },
  africa_f:  { skin: '#5C3317', skinShadow: '#3D2010', hair: '#0D0703', outfit: '#7C3AED', background: '#EDE9FE', bgAccent: '#C4B5FD' },
  asia_m:    { skin: '#F5D5B5', skinShadow: '#DDB88A', hair: '#1C1C1C', outfit: '#0F766E', background: '#CCFBF1', bgAccent: '#5EEAD4' },
  asia_f:    { skin: '#F0C89C', skinShadow: '#D4A06A', hair: '#1C1007', outfit: '#DB2777', background: '#FCE7F3', bgAccent: '#F9A8D4' },
  me_m:      { skin: '#D4956A', skinShadow: '#B07040', hair: '#2D1B00', outfit: '#B45309', background: '#FEF3C7', bgAccent: '#FDE68A' },
  me_f:      { skin: '#C8845A', skinShadow: '#A06030', hair: '#3D1A00', outfit: '#9333EA', background: '#F3E8FF', bgAccent: '#D8B4FE' },
  latam_m:   { skin: '#C17F5A', skinShadow: '#96573A', hair: '#1A0A00', outfit: '#DC2626', background: '#FEE2E2', bgAccent: '#FCA5A5' },
  latam_f:   { skin: '#B87752', skinShadow: '#8B5530', hair: '#4A2000', outfit: '#16A34A', background: '#DCFCE7', bgAccent: '#86EFAC' },
};

// SVG Avatar maschile generico con varianti
function MaleAvatarSVG({ colors, avatarId }: { colors: typeof AVATAR_COLORS['euro_m'], avatarId: string }) {
  const hasGlasses = avatarId === 'me_m';
  const hasBraids = false;

  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="100" cy="100" r="100" fill={colors.background} />
      <circle cx="100" cy="100" r="85" fill={colors.bgAccent} opacity="0.4" />

      {/* Outfit / Body */}
      <ellipse cx="100" cy="175" rx="55" ry="35" fill={colors.outfit} />
      <rect x="55" y="145" width="90" height="40" rx="15" fill={colors.outfit} />

      {/* Neck */}
      <rect x="88" y="125" width="24" height="25" rx="5" fill={colors.skin} />

      {/* Head */}
      <ellipse cx="100" cy="100" rx="42" ry="48" fill={colors.skin} />
      {/* Chin shadow */}
      <ellipse cx="100" cy="140" rx="30" ry="10" fill={colors.skinShadow} opacity="0.3" />

      {/* Hair */}
      {avatarId === 'euro_m' && (
        <>
          <ellipse cx="100" cy="62" rx="42" ry="20" fill={colors.hair} />
          <rect x="58" y="62" width="84" height="20" fill={colors.hair} />
        </>
      )}
      {avatarId === 'africa_m' && (
        <ellipse cx="100" cy="63" rx="42" ry="18" fill={colors.hair} />
      )}
      {avatarId === 'asia_m' && (
        <>
          <ellipse cx="100" cy="62" rx="42" ry="18" fill={colors.hair} />
          <rect x="58" y="62" width="84" height="15" fill={colors.hair} />
        </>
      )}
      {avatarId === 'me_m' && (
        <>
          <ellipse cx="100" cy="62" rx="42" ry="18" fill={colors.hair} />
          <rect x="58" y="62" width="84" height="15" fill={colors.hair} />
          {/* Beard */}
          <ellipse cx="100" cy="138" rx="20" ry="8" fill={colors.hair} opacity="0.7" />
        </>
      )}
      {avatarId === 'latam_m' && (
        <>
          <ellipse cx="100" cy="63" rx="42" ry="18" fill={colors.hair} />
          <rect x="58" y="63" width="84" height="15" fill={colors.hair} />
        </>
      )}

      {/* Eyes */}
      <ellipse cx="83" cy="105" rx="7" ry="8" fill="white" />
      <ellipse cx="117" cy="105" rx="7" ry="8" fill="white" />
      <circle cx="85" cy="106" r="4" fill="#2D1B00" />
      <circle cx="119" cy="106" r="4" fill="#2D1B00" />
      {/* Eye shine */}
      <circle cx="87" cy="104" r="1.5" fill="white" />
      <circle cx="121" cy="104" r="1.5" fill="white" />

      {/* Glasses for me_m */}
      {hasGlasses && (
        <>
          <rect x="72" y="98" width="22" height="16" rx="4" fill="none" stroke={colors.hair} strokeWidth="2.5" />
          <rect x="106" y="98" width="22" height="16" rx="4" fill="none" stroke={colors.hair} strokeWidth="2.5" />
          <line x1="94" y1="106" x2="106" y2="106" stroke={colors.hair} strokeWidth="2.5" />
          <line x1="72" y1="106" x2="60" y2="103" stroke={colors.hair} strokeWidth="2" />
          <line x1="128" y1="106" x2="140" y2="103" stroke={colors.hair} strokeWidth="2" />
        </>
      )}

      {/* Nose */}
      <ellipse cx="100" cy="120" rx="5" ry="4" fill={colors.skinShadow} opacity="0.4" />

      {/* Smile */}
      <path d="M 86 130 Q 100 142 114 130" stroke={colors.skinShadow} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Ears */}
      <ellipse cx="58" cy="108" rx="8" ry="10" fill={colors.skin} />
      <ellipse cx="142" cy="108" rx="8" ry="10" fill={colors.skin} />
      <ellipse cx="58" cy="108" rx="5" ry="7" fill={colors.skinShadow} opacity="0.3" />
      <ellipse cx="142" cy="108" rx="5" ry="7" fill={colors.skinShadow} opacity="0.3" />

      {/* Eyebrows */}
      <path d="M 74 97 Q 83 93 92 97" stroke={colors.hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 108 97 Q 117 93 126 97" stroke={colors.hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// SVG Avatar femminile generico con varianti
function FemaleAvatarSVG({ colors, avatarId }: { colors: typeof AVATAR_COLORS['euro_f'], avatarId: string }) {
  const hasEarring = avatarId === 'me_f' || avatarId === 'africa_f' || avatarId === 'latam_f';

  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="100" cy="100" r="100" fill={colors.background} />
      <circle cx="100" cy="100" r="85" fill={colors.bgAccent} opacity="0.4" />

      {/* Body / Outfit */}
      <ellipse cx="100" cy="175" rx="55" ry="35" fill={colors.outfit} />
      <rect x="55" y="145" width="90" height="40" rx="15" fill={colors.outfit} />

      {/* Neck */}
      <rect x="88" y="125" width="24" height="25" rx="5" fill={colors.skin} />

      {/* Head */}
      <ellipse cx="100" cy="100" rx="40" ry="46" fill={colors.skin} />

      {/* Hair per avatar */}
      {(avatarId === 'euro_f' || avatarId === 'asia_f') && (
        <>
          {/* Long straight hair */}
          <ellipse cx="100" cy="65" rx="42" ry="20" fill={colors.hair} />
          <rect x="58" y="65" width="10" height="80" rx="5" fill={colors.hair} />
          <rect x="132" y="65" width="10" height="80" rx="5" fill={colors.hair} />
          <rect x="58" y="65" width="84" height="20" fill={colors.hair} />
        </>
      )}
      {avatarId === 'africa_f' && (
        <>
          {/* Natural braids */}
          <ellipse cx="100" cy="65" rx="44" ry="22" fill={colors.hair} />
          {/* Braids down */}
          <rect x="56" y="75" width="12" height="90" rx="6" fill={colors.hair} />
          <rect x="132" y="75" width="12" height="90" rx="6" fill={colors.hair} />
          {/* Braid lines */}
          {[80, 90, 100, 110, 120, 130, 140, 150].map((y) => (
            <line key={y} x1="56" y1={y} x2="68" y2={y + 5} stroke={colors.bgAccent} strokeWidth="1" opacity="0.5" />
          ))}
        </>
      )}
      {avatarId === 'me_f' && (
        <>
          {/* Wavy hair */}
          <ellipse cx="100" cy="65" rx="42" ry="20" fill={colors.hair} />
          <path d="M 58 75 Q 64 100 58 120 Q 52 140 58 155" stroke={colors.hair} strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M 142 75 Q 136 100 142 120 Q 148 140 142 155" stroke={colors.hair} strokeWidth="12" fill="none" strokeLinecap="round" />
          <rect x="58" y="65" width="84" height="20" fill={colors.hair} />
        </>
      )}
      {avatarId === 'latam_f' && (
        <>
          {/* Wavy brown hair */}
          <ellipse cx="100" cy="65" rx="42" ry="20" fill={colors.hair} />
          <path d="M 58 75 Q 63 95 58 115 Q 53 135 60 155" stroke={colors.hair} strokeWidth="11" fill="none" strokeLinecap="round" />
          <path d="M 142 75 Q 137 95 142 115 Q 147 135 140 155" stroke={colors.hair} strokeWidth="11" fill="none" strokeLinecap="round" />
          <rect x="58" y="65" width="84" height="20" fill={colors.hair} />
        </>
      )}

      {/* Earrings */}
      {hasEarring && (
        <>
          <circle cx="60" cy="115" r="4" fill="#FFD700" />
          <circle cx="60" cy="120" r="3" fill="#FFD700" />
          <circle cx="140" cy="115" r="4" fill="#FFD700" />
          <circle cx="140" cy="120" r="3" fill="#FFD700" />
        </>
      )}

      {/* Ears */}
      <ellipse cx="60" cy="108" rx="7" ry="9" fill={colors.skin} />
      <ellipse cx="140" cy="108" rx="7" ry="9" fill={colors.skin} />

      {/* Eyes - more rounded for female */}
      <ellipse cx="83" cy="103" rx="8" ry="9" fill="white" />
      <ellipse cx="117" cy="103" rx="8" ry="9" fill="white" />
      <circle cx="85" cy="104" r="5" fill="#1A0A00" />
      <circle cx="119" cy="104" r="5" fill="#1A0A00" />
      {/* Eye shine */}
      <circle cx="87" cy="102" r="2" fill="white" />
      <circle cx="121" cy="102" r="2" fill="white" />

      {/* Eyelashes */}
      <path d="M 75 97 Q 83 91 91 96" stroke={colors.hair} strokeWidth="2" fill="none" />
      <path d="M 109 96 Q 117 91 125 97" stroke={colors.hair} strokeWidth="2" fill="none" />

      {/* Eyebrows - arched */}
      <path d="M 74 94 Q 83 89 92 93" stroke={colors.hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 108 93 Q 117 89 126 94" stroke={colors.hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <ellipse cx="100" cy="117" rx="4" ry="3.5" fill={colors.skinShadow} opacity="0.35" />

      {/* Lips */}
      <path d="M 88 128 Q 100 136 112 128" fill={colors.outfit} opacity="0.8" />
      <path d="M 88 128 Q 100 132 112 128" stroke={colors.skinShadow} strokeWidth="1" fill="none" />

      {/* Cheeks */}
      <circle cx="72" cy="118" r="8" fill="#FF9999" opacity="0.25" />
      <circle cx="128" cy="118" r="8" fill="#FF9999" opacity="0.25" />
    </svg>
  );
}

export function AvatarSVG({ avatarId, size = 200, className }: AvatarSVGProps) {
  const colors = AVATAR_COLORS[avatarId] || AVATAR_COLORS['euro_m'];

  const isFemale = avatarId.endsWith('_f');

  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full overflow-hidden ${className || ''}`}
    >
      {isFemale ? (
        <FemaleAvatarSVG colors={colors} avatarId={avatarId} />
      ) : (
        <MaleAvatarSVG colors={colors} avatarId={avatarId} />
      )}
    </div>
  );
}

// Avatar circolare con immagine generata o SVG fallback
export function AvatarDisplay({
  avatarId,
  customizedUrl,
  size = 80,
  className,
}: {
  avatarId?: string;
  customizedUrl?: string;
  size?: number;
  className?: string;
}) {
  if (customizedUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-full overflow-hidden ring-2 ring-white shadow-md ${className || ''}`}
      >
        <img
          src={customizedUrl}
          alt="Avatar personalizzato"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  }

  if (avatarId) {
    return (
      <div className={`ring-2 ring-white shadow-md ${className || ''}`}
        style={{ borderRadius: '50%', overflow: 'hidden', width: size, height: size }}
      >
        <AvatarSVG avatarId={avatarId} size={size} />
      </div>
    );
  }

  // Default avatar
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full bg-gradient-to-br from-primary-400 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-md ${className || ''}`}
    >
      👤
    </div>
  );
}
