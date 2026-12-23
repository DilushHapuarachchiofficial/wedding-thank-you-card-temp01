import { memo } from 'react';

// Delicate, airy champagne-gold & warm-beige botanical line art framing the viewport.
// Designed to blend harmoniously into the ivory background without distracting from the card.
export const BackgroundArt = memo(function BackgroundArt() {
  return (
    <div className="bg-art-layer" aria-hidden="true">
      {/* Subtle arched fine-art hairline frame echoing luxury wedding stationery */}
      <svg
        className="bg-art-frame"
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="artFrameGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c9ab76" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#dfd0b2" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#b7945c" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <rect
          x="22"
          y="22"
          width="1156"
          height="856"
          rx="12"
          fill="none"
          stroke="url(#artFrameGold)"
          strokeWidth="1"
        />
        <rect
          x="32"
          y="32"
          width="1136"
          height="836"
          rx="8"
          fill="none"
          stroke="url(#artFrameGold)"
          strokeWidth="0.6"
          strokeOpacity="0.7"
        />
      </svg>

      {/* Top-Left Botanical Branch (soft blush-champagne wash + gold ink linework) */}
      <svg
        className="bg-art-corner bg-art-tl"
        viewBox="0 0 360 360"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="washTL" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#dfc598" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#e8d5b8" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#e8d5b8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="96" cy="96" r="145" fill="url(#washTL)" />

        {/* Graceful sweeping stems */}
        <g fill="none" stroke="#b89864" strokeLinecap="round" strokeLinejoin="round" opacity="0.46">
          <path d="M-8 18 C52 54, 118 92, 198 106" strokeWidth="1.25" />
          <path d="M22 -8 C46 58, 72 132, 92 224" strokeWidth="1.15" />
          <path d="M68 62 C110 46, 152 38, 196 42" strokeWidth="0.9" />
          <path d="M48 92 C82 128, 108 164, 126 206" strokeWidth="0.85" />
        </g>

        {/* Fine-line leaves */}
        <g fill="#e9dac0" fillOpacity="0.34" stroke="#b6945d" strokeWidth="0.9" strokeOpacity="0.5">
          <path d="M48 48 C62 24, 90 18, 98 30 C92 48, 66 54, 48 48 Z" />
          <path d="M92 70 C104 44, 134 36, 144 48 C136 66, 108 74, 92 70 Z" />
          <path d="M138 88 C154 66, 182 64, 190 76 C178 92, 154 96, 138 88 Z" />
          <path d="M110 92 C128 112, 140 134, 132 144 C116 138, 104 114, 110 92 Z" />
          <path d="M42 96 C22 114, 20 140, 32 148 C48 138, 52 112, 42 96 Z" />
          <path d="M66 138 C42 152, 38 178, 50 188 C68 180, 74 156, 66 138 Z" />
          <path d="M76 168 C98 182, 112 204, 102 216 C86 210, 74 188, 76 168 Z" />
        </g>

        {/* Delicate blossom accents */}
        <g transform="translate(86, 58)" stroke="#b6945d" strokeWidth="0.8" fill="#fbf6ec" fillOpacity="0.58" opacity="0.72">
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(72)" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(144)" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(216)" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(288)" />
          <circle cx="0" cy="0" r="2.8" fill="#c9a566" stroke="none" />
        </g>
        <g transform="translate(154, 42)" stroke="#b6945d" strokeWidth="0.7" fill="#fdfaf2" fillOpacity="0.52" opacity="0.62">
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(72)" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(144)" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(216)" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(288)" />
          <circle cx="0" cy="0" r="1.9" fill="#c9a566" stroke="none" />
        </g>
        <g transform="translate(52, 146)" stroke="#b6945d" strokeWidth="0.7" fill="#fdfaf2" fillOpacity="0.48" opacity="0.55">
          <ellipse cx="0" cy="-5.5" rx="3.5" ry="5" />
          <ellipse cx="0" cy="-5.5" rx="3.5" ry="5" transform="rotate(90)" />
          <ellipse cx="0" cy="-5.5" rx="3.5" ry="5" transform="rotate(180)" />
          <ellipse cx="0" cy="-5.5" rx="3.5" ry="5" transform="rotate(270)" />
          <circle cx="0" cy="0" r="1.8" fill="#c9a566" stroke="none" />
        </g>

        {/* Fine leaf center veins */}
        <g fill="none" stroke="#a8844c" strokeWidth="0.55" opacity="0.42">
          <path d="M52 46 Q74 36 94 31" />
          <path d="M96 68 Q118 56 140 49" />
          <path d="M142 87 Q164 79 186 76" />
          <path d="M41 100 Q34 122 33 144" />
        </g>
      </svg>

      {/* Bottom-Right Mirror Botanical Branch */}
      <svg
        className="bg-art-corner bg-art-br"
        viewBox="0 0 360 360"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="washBR" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#dfc598" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#e8d5b8" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#e8d5b8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="96" cy="96" r="145" fill="url(#washBR)" />
        <g fill="none" stroke="#b89864" strokeLinecap="round" strokeLinejoin="round" opacity="0.46">
          <path d="M-8 18 C52 54, 118 92, 198 106" strokeWidth="1.25" />
          <path d="M22 -8 C46 58, 72 132, 92 224" strokeWidth="1.15" />
          <path d="M68 62 C110 46, 152 38, 196 42" strokeWidth="0.9" />
          <path d="M48 92 C82 128, 108 164, 126 206" strokeWidth="0.85" />
        </g>
        <g fill="#e9dac0" fillOpacity="0.34" stroke="#b6945d" strokeWidth="0.9" strokeOpacity="0.5">
          <path d="M48 48 C62 24, 90 18, 98 30 C92 48, 66 54, 48 48 Z" />
          <path d="M92 70 C104 44, 134 36, 144 48 C136 66, 108 74, 92 70 Z" />
          <path d="M138 88 C154 66, 182 64, 190 76 C178 92, 154 96, 138 88 Z" />
          <path d="M110 92 C128 112, 140 134, 132 144 C116 138, 104 114, 110 92 Z" />
          <path d="M42 96 C22 114, 20 140, 32 148 C48 138, 52 112, 42 96 Z" />
          <path d="M66 138 C42 152, 38 178, 50 188 C68 180, 74 156, 66 138 Z" />
          <path d="M76 168 C98 182, 112 204, 102 216 C86 210, 74 188, 76 168 Z" />
        </g>
        <g transform="translate(86, 58)" stroke="#b6945d" strokeWidth="0.8" fill="#fbf6ec" fillOpacity="0.58" opacity="0.72">
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(72)" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(144)" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(216)" />
          <ellipse cx="0" cy="-9" rx="5.5" ry="8" transform="rotate(288)" />
          <circle cx="0" cy="0" r="2.8" fill="#c9a566" stroke="none" />
        </g>
        <g transform="translate(154, 42)" stroke="#b6945d" strokeWidth="0.7" fill="#fdfaf2" fillOpacity="0.52" opacity="0.62">
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(72)" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(144)" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(216)" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="5.5" transform="rotate(288)" />
          <circle cx="0" cy="0" r="1.9" fill="#c9a566" stroke="none" />
        </g>
        <g fill="none" stroke="#a8844c" strokeWidth="0.55" opacity="0.42">
          <path d="M52 46 Q74 36 94 31" />
          <path d="M96 68 Q118 56 140 49" />
          <path d="M142 87 Q164 79 186 76" />
        </g>
      </svg>

      {/* Lighter Companion Twigs (Top-Right & Bottom-Left) */}
      <svg
        className="bg-art-corner bg-art-tr"
        viewBox="0 0 260 260"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="none" stroke="#bea06c" strokeLinecap="round" opacity="0.34">
          <path d="M270 28 C210 56, 162 96, 118 148" strokeWidth="1.05" />
          <path d="M214 58 C186 44, 158 34, 132 32" strokeWidth="0.8" />
        </g>
        <g fill="#ebdcca" fillOpacity="0.28" stroke="#b6945d" strokeWidth="0.8" strokeOpacity="0.42">
          <path d="M206 60 C190 42, 166 42, 160 54 C170 68, 194 70, 206 60 Z" />
          <path d="M178 86 C158 76, 138 82, 136 96 C150 106, 170 102, 178 86 Z" />
          <path d="M214 70 C222 92, 214 114, 200 118 C192 104, 198 82, 214 70 Z" />
        </g>
        <g transform="translate(158, 48)" stroke="#b6945d" strokeWidth="0.65" fill="#fdfaf2" fillOpacity="0.48" opacity="0.52">
          <ellipse cx="0" cy="-5" rx="3.2" ry="4.8" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="4.8" transform="rotate(72)" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="4.8" transform="rotate(144)" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="4.8" transform="rotate(216)" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="4.8" transform="rotate(288)" />
          <circle cx="0" cy="0" r="1.6" fill="#c9a566" stroke="none" />
        </g>
      </svg>

      <svg
        className="bg-art-corner bg-art-bl"
        viewBox="0 0 260 260"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="none" stroke="#bea06c" strokeLinecap="round" opacity="0.34">
          <path d="M270 28 C210 56, 162 96, 118 148" strokeWidth="1.05" />
          <path d="M214 58 C186 44, 158 34, 132 32" strokeWidth="0.8" />
        </g>
        <g fill="#ebdcca" fillOpacity="0.28" stroke="#b6945d" strokeWidth="0.8" strokeOpacity="0.42">
          <path d="M206 60 C190 42, 166 42, 160 54 C170 68, 194 70, 206 60 Z" />
          <path d="M178 86 C158 76, 138 82, 136 96 C150 106, 170 102, 178 86 Z" />
          <path d="M214 70 C222 92, 214 114, 200 118 C192 104, 198 82, 214 70 Z" />
        </g>
      </svg>
    </div>
  );
});
