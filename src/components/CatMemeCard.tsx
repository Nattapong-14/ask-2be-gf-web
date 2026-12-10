import {useState} from 'react';
import {CatMemeItem} from '../config/storyConfig';

function ScubaCatArt() {
  return (
    <svg viewBox="0 0 220 180" className="w-full h-full" role="img" aria-label="Cute scuba cat meme illustration">
      <defs>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7EFF5" />
          <stop offset="100%" stopColor="#B8E0EC" />
        </linearGradient>
      </defs>
      <rect width="220" height="180" rx="14" fill="url(#waterGrad)" />
      {/* Floating underwater bubbles & heart bubbles */}
      <circle cx="38" cy="48" r="7" fill="#FFFFFF" fillOpacity="0.65" />
      <circle cx="48" cy="30" r="4" fill="#FFFFFF" fillOpacity="0.7" />
      <circle cx="182" cy="54" r="6" fill="#FFFFFF" fillOpacity="0.65" />
      <circle cx="172" cy="34" r="9" fill="#FFFFFF" fillOpacity="0.55" />
      <path
        d="M174 78c-2-3-7-2.5-7 1.5 0 3.5 7 7.5 7 7.5s7-4 7-7.5c0-4-5-4.5-7-1.5Z"
        fill="#E56B8B"
      />
      {/* Snorkel tube */}
      <path
        d="M156 122 L166 122 Q174 122 174 112 L174 44"
        fill="none"
        stroke="#F4B44E"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <rect x="167" y="34" width="14" height="10" rx="4" fill="#A11B3F" />
      {/* Cat body */}
      <ellipse cx="110" cy="156" rx="48" ry="30" fill="#FFFDFB" stroke="#E5D5D8" strokeWidth="2" />
      {/* Cat ears */}
      <polygon points="62,72 52,32 88,52" fill="#FFFDFB" stroke="#E5D5D8" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="64,64 58,41 80,53" fill="#F6B8C6" />
      <polygon points="158,72 168,32 132,52" fill="#FFFDFB" stroke="#E5D5D8" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="156,64 162,41 140,53" fill="#F6B8C6" />
      {/* Cat head */}
      <ellipse cx="110" cy="96" rx="54" ry="46" fill="#FFFDFB" stroke="#E5D5D8" strokeWidth="2" />
      {/* Scuba mask strap */}
      <rect x="52" y="80" width="116" height="12" rx="6" fill="#A11B3F" />
      {/* Scuba goggles frame */}
      <rect x="64" y="68" width="92" height="38" rx="16" fill="#3D7C8F" stroke="#285866" strokeWidth="3" />
      <rect x="70" y="73" width="80" height="28" rx="12" fill="#EBF9FC" />
      {/* Cute wide eyes inside goggles */}
      <circle cx="92" cy="87" r="7" fill="#3A1522" />
      <circle cx="90" cy="85" r="2.2" fill="#FFFFFF" />
      <circle cx="128" cy="87" r="7" fill="#3A1522" />
      <circle cx="126" cy="85" r="2.2" fill="#FFFFFF" />
      {/* Nose & blush & happy mouth */}
      <ellipse cx="75" cy="108" rx="7" ry="4" fill="#F4AEBF" fillOpacity="0.8" />
      <ellipse cx="145" cy="108" rx="7" ry="4" fill="#F4AEBF" fillOpacity="0.8" />
      <polygon points="110,104 105,99 115,99" fill="#E57A95" />
      <path d="M101 112 Q106 117 110 111 Q114 117 119 112" fill="none" stroke="#3A1522" strokeWidth="2.4" strokeLinecap="round" />
      {/* Little paws */}
      <ellipse cx="78" cy="148" rx="13" ry="9" fill="#FFFDFB" stroke="#E5D5D8" strokeWidth="2" />
      <ellipse cx="142" cy="148" rx="13" ry="9" fill="#FFFDFB" stroke="#E5D5D8" strokeWidth="2" />
    </svg>
  );
}

function HeartEyesCatArt() {
  return (
    <svg viewBox="0 0 220 180" className="w-full h-full" role="img" aria-label="Cute heart-eyes cat meme illustration">
      <rect width="220" height="180" rx="14" fill="#FCE8EE" />
      {/* Floating mini hearts */}
      <path d="M36 44c-3-4.5-10-3.5-10 2 0 5 10 10.5 10 10.5s10-5.5 10-10.5c0-5.5-7-6.5-10-2Z" fill="#D95377" />
      <path d="M184 40c-2.5-3.8-8-3-8 1.6 0 4 8 8.5 8 8.5s8-4.5 8-8.5c0-4.6-5.5-5.4-8-1.6Z" fill="#A11B3F" />
      {/* Cat ears */}
      <polygon points="62,74 52,32 88,54" fill="#FFFDFB" stroke="#E8CDD4" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="65,66 59,41 81,55" fill="#F4ACBF" />
      <polygon points="158,74 168,32 132,54" fill="#FFFDFB" stroke="#E8CDD4" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="155,66 161,41 139,55" fill="#F4ACBF" />
      {/* Body & Head */}
      <ellipse cx="110" cy="158" rx="46" ry="28" fill="#FFFDFB" stroke="#E8CDD4" strokeWidth="2" />
      <ellipse cx="110" cy="98" rx="55" ry="47" fill="#FFFDFB" stroke="#E8CDD4" strokeWidth="2" />
      {/* Heart eyes */}
      <path d="M89 82c-3.5-5.5-11-4.5-11 2 0 6 11 12.5 11 12.5s11-6.5 11-12.5c0-6.5-7.5-7.5-11-2Z" fill="#A11B3F" />
      <path d="M131 82c-3.5-5.5-11-4.5-11 2 0 6 11 12.5 11 12.5s11-6.5 11-12.5c0-6.5-7.5-7.5-11-2Z" fill="#A11B3F" />
      {/* Blush & big smile */}
      <ellipse cx="70" cy="108" rx="8" ry="4.5" fill="#F5A6BA" />
      <ellipse cx="150" cy="108" rx="8" ry="4.5" fill="#F5A6BA" />
      <polygon points="110,104 105,99 115,99" fill="#E57A95" />
      <path d="M98 112 Q104 120 110 112 Q116 120 122 112" fill="none" stroke="#3A1522" strokeWidth="2.5" strokeLinecap="round" />
      {/* Happy paws */}
      <ellipse cx="82" cy="142" rx="12" ry="9" fill="#FFFDFB" stroke="#E8CDD4" strokeWidth="2" />
      <ellipse cx="138" cy="142" rx="12" ry="9" fill="#FFFDFB" stroke="#E8CDD4" strokeWidth="2" />
    </svg>
  );
}

function PartyCatArt() {
  return (
    <svg viewBox="0 0 220 180" className="w-full h-full" role="img" aria-label="Cute celebration party cat illustration">
      <rect width="220" height="180" rx="14" fill="#F9EFE3" />
      {/* Confetti flecks */}
      <rect x="30" y="34" width="9" height="5" rx="2" transform="rotate(-25 30 34)" fill="#A11B3F" />
      <rect x="178" y="42" width="9" height="5" rx="2" transform="rotate(20 178 42)" fill="#E2728F" />
      <circle cx="44" cy="76" r="4" fill="#E2728F" />
      <circle cx="176" cy="86" r="4" fill="#A11B3F" />
      {/* Party Hat */}
      <polygon points="110,16 88,58 132,58" fill="#A11B3F" />
      <line x1="98" y1="38" x2="122" y2="38" stroke="#F8E6E9" strokeWidth="3" />
      <circle cx="110" cy="15" r="6" fill="#F4B44E" />
      {/* Cat ears */}
      <polygon points="62,76 52,38 88,56" fill="#FFFDFB" stroke="#E5D5C8" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="158,76 168,38 132,56" fill="#FFFDFB" stroke="#E5D5C8" strokeWidth="2" strokeLinejoin="round" />
      {/* Body & Head */}
      <ellipse cx="110" cy="160" rx="46" ry="26" fill="#FFFDFB" stroke="#E5D5C8" strokeWidth="2" />
      <ellipse cx="110" cy="100" rx="54" ry="44" fill="#FFFDFB" stroke="#E5D5C8" strokeWidth="2" />
      {/* Happy curved eyes ^ ^ */}
      <path d="M80 92 Q89 82 98 92" fill="none" stroke="#3A1522" strokeWidth="3" strokeLinecap="round" />
      <path d="M122 92 Q131 82 140 92" fill="none" stroke="#3A1522" strokeWidth="3" strokeLinecap="round" />
      {/* Blush & cheerful open smile */}
      <ellipse cx="72" cy="106" rx="7.5" ry="4" fill="#F4A8BC" />
      <ellipse cx="148" cy="106" rx="7.5" ry="4" fill="#F4A8BC" />
      <polygon points="110,102 105,97 115,97" fill="#E57A95" />
      <path d="M100 109 Q110 124 120 109 Z" fill="#E06D8C" stroke="#3A1522" strokeWidth="2" />
      {/* Cheering raised paws */}
      <ellipse cx="56" cy="134" rx="11" ry="15" transform="rotate(-24 56 134)" fill="#FFFDFB" stroke="#E5D5C8" strokeWidth="2" />
      <ellipse cx="164" cy="134" rx="11" ry="15" transform="rotate(24 164 134)" fill="#FFFDFB" stroke="#E5D5C8" strokeWidth="2" />
    </svg>
  );
}

export function PeekingCatBadge() {
  return (
    <svg viewBox="0 0 96 64" className="w-16 h-11" aria-hidden="true">
      <polygon points="22,36 16,10 40,24" fill="#FFFDFB" stroke="#DFB8C2" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="23,31 20,16 34,24" fill="#F4B2C3" />
      <polygon points="74,36 80,10 56,24" fill="#FFFDFB" stroke="#DFB8C2" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="73,31 76,16 62,24" fill="#F4B2C3" />
      <ellipse cx="48" cy="40" rx="30" ry="22" fill="#FFFDFB" stroke="#DFB8C2" strokeWidth="2" />
      <circle cx="37" cy="37" r="3.4" fill="#3A1522" />
      <circle cx="59" cy="37" r="3.4" fill="#3A1522" />
      <ellipse cx="28" cy="43" rx="4.5" ry="2.5" fill="#F4A8BC" />
      <ellipse cx="68" cy="43" rx="4.5" ry="2.5" fill="#F4A8BC" />
      <polygon points="48,43 45,40 51,40" fill="#E57A95" />
      <path d="M43 47 Q45.5 50 48 47 Q50.5 50 53 47" fill="none" stroke="#3A1522" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CatMemeCard({item}: {item: CatMemeItem}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="rounded-2xl bg-[#FFFDFB] border border-rose-border p-3.5 shadow-sm flex flex-col">
      <div className="w-full aspect-[11/9] rounded-xl overflow-hidden bg-blush/40 mb-3">
        {item.imageUrl && !imgError ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : item.variant === 'scuba' ? (
          <ScubaCatArt />
        ) : item.variant === 'heartEyes' ? (
          <HeartEyesCatArt />
        ) : (
          <PartyCatArt />
        )}
      </div>

      <p className="font-serif text-base font-semibold text-ink">{item.title}</p>
      <p className="text-xs leading-relaxed text-ink-muted mt-0.5">{item.caption}</p>
    </div>
  );
}
