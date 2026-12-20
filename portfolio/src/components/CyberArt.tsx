import React from 'react';

export type CyberArtVariant = 'hacker-dossier' | 'netwatch' | 'cipher' | 'kernel';

interface CyberArtProps {
  variant: CyberArtVariant;
  className?: string;
}

export const CyberArt: React.FC<CyberArtProps> = ({ variant, className = '' }) => {
  if (variant === 'hacker-dossier') {
    return (
      <svg
        viewBox="0 0 420 420"
        className={className}
        role="img"
        aria-label="Monochrome halftone masked hacker portrait with concentric target rings"
        style={{ width: '100%', height: '100%', display: 'block', background: '#050505' }}
      >
        <defs>
          <pattern id="halftone-dots" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#FFFFFF" opacity="0.24" />
            <circle cx="6" cy="6" r="1.1" fill="#00E5FF" opacity="0.18" />
          </pattern>
        </defs>

        {/* Halftone background */}
        <rect width="420" height="420" fill="#050505" />
        <rect width="420" height="420" fill="url(#halftone-dots)" />

        {/* Concentric hypnotic target rings (Ref 00:04 / 00:06 / 00:17) */}
        <circle cx="210" cy="210" r="185" fill="none" stroke="#FFFFFF" strokeWidth="14" opacity="0.9" />
        <circle cx="210" cy="210" r="145" fill="none" stroke="#00E5FF" strokeWidth="10" opacity="0.7" />
        <circle cx="210" cy="210" r="105" fill="none" stroke="#FFFFFF" strokeWidth="12" opacity="0.85" />
        <circle cx="210" cy="210" r="65" fill="none" stroke="#6515FF" strokeWidth="8" opacity="0.9" />

        {/* Glitch horizontal slice bands */}
        <rect x="0" y="92" width="420" height="12" fill="#050505" />
        <rect x="18" y="95" width="240" height="6" fill="#FF00A8" opacity="0.85" />
        <rect x="0" y="295" width="420" height="10" fill="#050505" />
        <rect x="140" y="297" width="260" height="5" fill="#00E5FF" opacity="0.85" />

        {/* Monochrome Hacker Silhouette + Cap + Bandana */}
        <g transform="translate(85, 68)">
          {/* Shoulders / Jacket */}
          <path
            d="M25 310 L55 215 L125 200 L195 215 L225 310 Z"
            fill="#121216"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          {/* Jacket strap */}
          <path d="M58 216 L185 305" stroke="#B5FF00" strokeWidth="7" opacity="0.9" />
          <circle cx="112" cy="252" r="9" fill="#FF00A8" stroke="#FFFFFF" strokeWidth="2" />

          {/* Head / Neck */}
          <rect x="92" y="165" width="66" height="45" fill="#FFFFFF" />

          {/* Cap */}
          <path d="M68 95 C68 45, 182 45, 182 95 Z" fill="#050505" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M56 96 L198 92 L185 108 L64 108 Z" fill="#FFFFFF" />
          <text
            x="125"
            y="80"
            textAnchor="middle"
            fill="#00E5FF"
            fontFamily="monospace"
            fontWeight="700"
            fontSize="14"
          >
            0xARYA
          </text>

          {/* Sunglasses */}
          <rect x="76" y="112" width="42" height="22" fill="#050505" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="132" y="112" width="42" height="22" fill="#050505" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="118" y1="120" x2="132" y2="120" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="82" y1="117" x2="96" y2="129" stroke="#00E5FF" strokeWidth="2" />

          {/* X-Mask Bandana */}
          <path
            d="M72 138 L178 138 L168 205 L125 224 L82 205 Z"
            fill="#050505"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <line x1="104" y1="156" x2="146" y2="196" stroke="#FFFFFF" strokeWidth="6" />
          <line x1="146" y1="156" x2="104" y2="196" stroke="#FFFFFF" strokeWidth="6" />
        </g>

        {/* Jagged Electric Violet Torn-Tape Ribbon (Ref 00:06) */}
        <polygon
          points="20,42 395,28 408,68 388,78 402,94 16,84 28,62"
          fill="#6515FF"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="210"
          y="69"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Anton, Impact, sans-serif"
          fontSize="26"
          letterSpacing="5"
        >
          OVERRIDE // SUBJECT_404
        </text>

        {/* Pixel Cursors (Ref 00:06) */}
        <g fill="#00E5FF" stroke="#050505" strokeWidth="1.5">
          <polygon points="328,150 328,174 335,168 342,180 347,177 340,165 349,165" />
          <polygon points="62,250 62,274 69,268 76,280 81,277 74,265 83,265" />
        </g>
      </svg>
    );
  }

  if (variant === 'netwatch') {
    return (
      <svg
        viewBox="0 0 640 360"
        className={className}
        role="img"
        aria-label="Hyper-saturated violet, magenta, and acid-green cyberpunk cityscape"
        style={{ width: '100%', height: '100%', display: 'block', background: '#050505' }}
      >
        <defs>
          <linearGradient id="nw-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6515FF" />
            <stop offset="55%" stopColor="#FF00A8" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>
          <pattern id="nw-grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#050505" strokeWidth="1.5" opacity="0.45" />
          </pattern>
        </defs>

        <rect width="640" height="360" fill="url(#nw-sky)" />
        {/* Skyline silhouettes */}
        <g fill="#050505">
          <rect x="18" y="130" width="64" height="230" />
          <rect x="92" y="85" width="78" height="275" />
          <rect x="182" y="155" width="54" height="205" />
          <rect x="248" y="54" width="96" height="306" />
          <rect x="358" y="110" width="72" height="250" />
          <rect x="442" y="72" width="88" height="288" />
          <rect x="542" y="140" width="80" height="220" />
        </g>

        {/* Acid-green & cyan lit skyscraper windows (Ref 00:02 / 00:12) */}
        <g fill="#B5FF00">
          <rect x="108" y="104" width="44" height="6" />
          <rect x="108" y="118" width="28" height="6" />
          <rect x="266" y="74" width="60" height="8" />
          <rect x="266" y="92" width="40" height="8" />
          <rect x="266" y="110" width="60" height="8" />
          <rect x="460" y="96" width="52" height="7" />
          <rect x="460" y="116" width="32" height="7" />
          <rect x="558" y="160" width="46" height="6" />
        </g>

        {/* Magenta & Cyan packet-flow arcs */}
        <path d="M 40 240 Q 290 120 590 210" fill="none" stroke="#00E5FF" strokeWidth="3" strokeDasharray="8 6" />
        <path d="M 70 280 Q 320 175 560 270" fill="none" stroke="#FF00A8" strokeWidth="2.5" />

        {/* Vertical pixel-sort data bleed streaks (Ref 00:14) */}
        <g opacity="0.85">
          <rect x="284" y="20" width="4" height="115" fill="#B5FF00" />
          <rect x="292" y="10" width="3" height="145" fill="#FFFFFF" />
          <rect x="488" y="26" width="5" height="98" fill="#00E5FF" />
          <rect x="132" y="34" width="3" height="88" fill="#FF00A8" />
        </g>

        <rect width="640" height="360" fill="url(#nw-grid)" />
      </svg>
    );
  }

  if (variant === 'cipher') {
    return (
      <svg
        viewBox="0 0 640 360"
        className={className}
        role="img"
        aria-label="1-bit pixelated cyber skull and terminal glitch artwork"
        style={{ width: '100%', height: '100%', display: 'block', background: '#050505' }}
      >
        <rect width="640" height="360" fill="#050505" />

        {/* Diagonal 1-bit pixel wipe (Ref 00:01) */}
        <polygon points="0,300 420,0 640,0 640,120 220,360 0,360" fill="#172CFF" opacity="0.28" />

        {/* Chromatic Ghost Skull Layers */}
        <g transform="translate(210, 42)">
          {/* Cyan offset */}
          <g transform="translate(-8, -3)" fill="#00E5FF" opacity="0.75">
            <rect x="40" y="16" width="140" height="24" />
            <rect x="24" y="40" width="172" height="100" />
            <rect x="48" y="140" width="124" height="44" />
          </g>
          {/* Magenta offset */}
          <g transform="translate(8, 3)" fill="#FF00A8" opacity="0.75">
            <rect x="40" y="16" width="140" height="24" />
            <rect x="24" y="40" width="172" height="100" />
            <rect x="48" y="140" width="124" height="44" />
          </g>
          {/* Crisp 1-bit White Skull */}
          <g fill="#FFFFFF">
            <rect x="40" y="16" width="140" height="24" />
            <rect x="24" y="40" width="172" height="100" />
            <rect x="48" y="140" width="124" height="44" />
            {/* Eye sockets */}
            <rect x="48" y="68" width="42" height="38" fill="#050505" />
            <rect x="130" y="68" width="42" height="38" fill="#050505" />
            {/* Nose */}
            <rect x="102" y="110" width="16" height="22" fill="#050505" />
            {/* Teeth */}
            <rect x="64" y="160" width="12" height="24" fill="#050505" />
            <rect x="88" y="160" width="12" height="24" fill="#050505" />
            <rect x="112" y="160" width="12" height="24" fill="#050505" />
            <rect x="136" y="160" width="12" height="24" fill="#050505" />
          </g>
        </g>

        {/* Retro Terminal Window Tag (Ref 00:07) */}
        <g transform="translate(36, 215)">
          <rect width="270" height="102" fill="#050505" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect width="270" height="24" fill="#FF00A8" />
          <text x="10" y="16" fill="#FFFFFF" fontFamily="monospace" fontSize="11" fontWeight="700">
            C:\OVERRIDE\CIPHER_SHELL.exe
          </text>
          <text x="12" y="50" fill="#B5FF00" fontFamily="monospace" fontSize="12">
            &gt; X25519 HANDSHAKE: OK
          </text>
          <text x="12" y="70" fill="#00E5FF" fontFamily="monospace" fontSize="12">
            &gt; CHACHA20_POLY1305: LOCKED
          </text>
          <text x="12" y="90" fill="#FFFFFF" fontFamily="monospace" fontSize="12">
            &gt; ZERO_TRUST_PTY // 14ms
          </text>
        </g>
      </svg>
    );
  }

  // variant === 'kernel'
  return (
    <svg
      viewBox="0 0 640 360"
      className={className}
      role="img"
      aria-label="Acid-green and cyan eBPF syscall ring-buffer visualization"
      style={{ width: '100%', height: '100%', display: 'block', background: '#050505' }}
    >
      <rect width="640" height="360" fill="#050505" />
      <g stroke="#B5FF00" fill="none" opacity="0.85">
        <circle cx="320" cy="180" r="130" strokeWidth="2" strokeDasharray="10 6" />
        <circle cx="320" cy="180" r="95" stroke="#00E5FF" strokeWidth="3" />
        <circle cx="320" cy="180" r="56" stroke="#FF00A8" strokeWidth="2" strokeDasharray="4 4" />
      </g>
      <g fill="#B5FF00" fontFamily="monospace" fontSize="12">
        <text x="24" y="42">SYS_READ [fd=3] -&gt; ALLOW</text>
        <text x="24" y="64" fill="#00E5FF">SYS_MMAP [PROT_READ] -&gt; ALLOW</text>
        <text x="24" y="86" fill="#FF00A8">SYS_PTRACE [BLOCKED] -&gt; SECCOMP_RET_KILL</text>
        <text x="410" y="308">RINGBUF_CPU_00: 1.4% LOAD</text>
        <text x="410" y="328" fill="#FFFFFF">POLICY_SYNTH: -74% SURFACE</text>
      </g>
      <rect x="292" y="152" width="56" height="56" fill="#B5FF00" />
      <text
        x="320"
        y="186"
        textAnchor="middle"
        fill="#050505"
        fontFamily="Anton, Impact, sans-serif"
        fontSize="24"
      >
        BPF
      </text>
    </svg>
  );
};
