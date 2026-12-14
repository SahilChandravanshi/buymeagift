import { useId } from 'react'
import { AvatarConfig, AVATAR_BG_COLORS, CLOTHING_COLORS, HAIR_COLORS, SKIN_TONES } from '@/lib/config'

interface CustomAvatarProps {
  avatar: AvatarConfig
  size?: number
  className?: string
}

function darkenHex(hex: string, amount = 22): string {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return '#000000'
  const num = parseInt(clean, 16)
  const r = Math.max(0, Math.min(255, ((num >> 16) & 255) - amount))
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) - amount))
  const b = Math.max(0, Math.min(255, (num & 255) - amount))
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

export function CustomAvatar({ avatar, size = 56, className = '' }: CustomAvatarProps) {
  const clipId = useId()
  const skin = SKIN_TONES.find((s) => s.id === avatar.skinTone)?.hex ?? '#e2b28d'
  const skinShadow = darkenHex(skin, 20)
  const hair = HAIR_COLORS.find((h) => h.id === avatar.hairColor)?.hex ?? '#1e1b18'
  const hairHighlight = darkenHex(hair, -20)
  const cloth = CLOTHING_COLORS.find((c) => c.id === avatar.clothingColor)?.hex ?? '#27272a'
  const clothDark = darkenHex(cloth, 26)
  const clothLight = darkenHex(cloth, -22)
  const bgObj = AVATAR_BG_COLORS.find((b) => b.id === avatar.bgColor)
  const bgFill = bgObj?.hex || 'var(--bg-muted)'
  const isFemale = avatar.gender === 'female'

  const faceRx =
    avatar.faceShape === 'round'
      ? 42
      : avatar.faceShape === 'square'
        ? 39
        : avatar.faceShape === 'long'
          ? 34
          : 37
  const faceRy =
    avatar.faceShape === 'round'
      ? 42
      : avatar.faceShape === 'long'
        ? 49
        : 45

  const earXLeft = 100 - faceRx + 2
  const earXRight = 100 + faceRx - 2

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Custom Avatar"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="100" cy="100" r="100" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Background */}
        <rect width="200" height="200" fill={bgFill} />

        {/* Back Hair Layer */}
        {avatar.hairStyle === 'longStraight' && (
          <path
            d="M52 84 C49 124 45 162 54 196 L146 196 C155 162 151 124 148 84 C145 45 126 30 100 30 C74 30 55 45 52 84 Z"
            fill={hair}
          />
        )}
        {avatar.hairStyle === 'longWavy' && (
          <path
            d="M50 84 C44 108 54 128 46 154 C42 172 48 188 56 198 L144 198 C152 188 158 172 154 154 C146 128 156 108 150 84 C146 44 126 30 100 30 C74 30 54 44 50 84 Z"
            fill={hair}
          />
        )}
        {avatar.hairStyle === 'bob' && (
          <path
            d="M53 84 C50 112 52 134 62 146 L138 146 C148 134 150 112 147 84 C144 46 126 30 100 30 C74 30 56 46 53 84 Z"
            fill={hair}
          />
        )}
        {avatar.hairStyle === 'bun' && (
          <g>
            <circle cx="100" cy="28" r="20" fill={hair} />
            <ellipse cx="100" cy="39" rx="18" ry="5" fill={cloth} opacity="0.9" />
          </g>
        )}
        {avatar.hairStyle === 'ponytail' && (
          <g>
            <path d="M134 64 C158 70 166 108 156 146 C148 134 144 114 136 96 Z" fill={hair} />
            <circle cx="136" cy="68" r="6" fill={cloth} />
          </g>
        )}
        {avatar.hairStyle === 'pigtails' && (
          <g>
            <path d="M62 76 C38 84 32 122 44 152 C52 140 56 120 62 104 Z" fill={hair} />
            <path d="M138 76 C162 84 168 122 156 152 C148 140 144 120 138 104 Z" fill={hair} />
            <circle cx="62" cy="80" r="5" fill={cloth} />
            <circle cx="138" cy="80" r="5" fill={cloth} />
          </g>
        )}
        {avatar.hairStyle === 'afro' && <circle cx="100" cy="76" r="56" fill={hair} />}

        {/* Headphones Band (behind head/hair if headwear none, over top) */}
        {avatar.headphones && (
          <path
            d="M56 94 C54 44 74 30 100 30 C126 30 146 44 144 94"
            stroke="#27272a"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Upper Clothing Layer */}
        <g>
          {/* Base Shoulders */}
          <path
            d="M24 205 C28 162 56 144 100 144 C144 144 172 162 176 205 Z"
            fill={cloth}
          />

          {/* T-Shirt */}
          {avatar.clothingStyle === 'tshirt' && (
            <path
              d="M78 146 Q100 166 122 146"
              stroke={clothDark}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Hoodie */}
          {avatar.clothingStyle === 'hoodie' && (
            <g>
              <path
                d="M66 148 Q100 176 134 148 L128 142 Q100 164 72 142 Z"
                fill={clothDark}
              />
              <line x1="88" y1="162" x2="86" y2="190" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
              <line x1="112" y1="162" x2="114" y2="190" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
            </g>
          )}

          {/* Jacket over White Tee */}
          {avatar.clothingStyle === 'jacket' && (
            <g>
              <rect x="83" y="146" width="34" height="58" fill="#f8fafc" />
              <path d="M83 145 L83 204" stroke={clothDark} strokeWidth="5" />
              <path d="M117 145 L117 204" stroke={clothDark} strokeWidth="5" />
              <polygon points="83,146 68,164 83,174" fill={clothLight} />
              <polygon points="117,146 132,164 117,174" fill={clothLight} />
            </g>
          )}

          {/* Polo Shirt */}
          {avatar.clothingStyle === 'polo' && (
            <g>
              <polygon points="82,143 100,165 72,163" fill={clothDark} />
              <polygon points="118,143 100,165 128,163" fill={clothDark} />
              <line x1="100" y1="165" x2="100" y2="198" stroke={clothDark} strokeWidth="2.5" />
              <circle cx="100" cy="175" r="2.2" fill="#ffffff" opacity="0.85" />
              <circle cx="100" cy="186" r="2.2" fill="#ffffff" opacity="0.85" />
            </g>
          )}

          {/* Formal Shirt & Tie */}
          {avatar.clothingStyle === 'shirt' && (
            <g>
              <polygon points="82,143 100,164 73,161" fill="#ffffff" stroke={clothDark} strokeWidth="1.5" />
              <polygon points="118,143 100,164 127,161" fill="#ffffff" stroke={clothDark} strokeWidth="1.5" />
              <polygon points="96,162 104,162 107,202 100,206 93,202" fill={clothDark} />
              <polygon points="95,158 105,158 102,165 98,165" fill={clothDark} />
            </g>
          )}

          {/* Suit & Blazer */}
          {avatar.clothingStyle === 'suit' && (
            <g>
              <polygon points="78,144 100,196 122,144" fill="#f8fafc" />
              <polygon points="96,160 104,160 106,192 100,196 94,192" fill={clothLight} />
              <polygon points="78,144 100,196 66,176" fill={clothDark} />
              <polygon points="122,144 100,196 134,176" fill={clothDark} />
            </g>
          )}

          {/* Turtleneck */}
          {avatar.clothingStyle === 'turtleneck' && (
            <rect x="82" y="132" width="36" height="24" rx="8" fill={clothDark} />
          )}

          {/* V-Neck Sweater */}
          {avatar.clothingStyle === 'sweater' && (
            <g>
              <polygon points="81,144 100,174 119,144" fill="#f8fafc" />
              <path d="M80 145 L100 176 L120 145" stroke={clothDark} strokeWidth="4.5" strokeLinejoin="round" fill="none" />
            </g>
          )}

          {/* Casual Top (Scoop Neck) */}
          {avatar.clothingStyle === 'top' && (
            <path d="M72 145 Q100 178 128 145 L122 143 Q100 168 78 143 Z" fill={skin} />
          )}

          {/* Frock / Dress (Square Neck + Straps) */}
          {avatar.clothingStyle === 'frock' && (
            <g>
              <path d="M62 146 L138 146 L132 164 L68 164 Z" fill={skin} />
              <rect x="66" y="144" width="10" height="24" fill={cloth} />
              <rect x="124" y="144" width="10" height="24" fill={cloth} />
              <path d="M64 166 Q100 172 136 166" stroke={clothLight} strokeWidth="3" fill="none" />
              <circle cx="100" cy="176" r="3" fill={clothLight} />
            </g>
          )}

          {/* Formal Blouse (Ruffled/V-Collar) */}
          {avatar.clothingStyle === 'blouse' && (
            <g>
              <polygon points="80,144 100,172 120,144" fill={skin} />
              <path d="M76 144 Q88 164 100 174 Q112 164 124 144" stroke={clothLight} strokeWidth="4" fill="none" />
              <circle cx="100" cy="184" r="2.3" fill="#ffffff" opacity="0.85" />
            </g>
          )}

          {/* Ethnic Kurta (Mandarin Collar + Placket) */}
          {avatar.clothingStyle === 'kurta' && (
            <g>
              <path d="M82 142 Q100 150 118 142 L118 152 Q100 160 82 152 Z" fill={clothDark} />
              <rect x="96" y="154" width="8" height="34" rx="2" fill={clothDark} />
              <circle cx="100" cy="164" r="1.8" fill="#fbbf24" />
              <circle cx="100" cy="174" r="1.8" fill="#fbbf24" />
              <circle cx="100" cy="184" r="1.8" fill="#fbbf24" />
            </g>
          )}
        </g>

        {/* Neck */}
        {avatar.clothingStyle !== 'turtleneck' && (
          <g>
            <rect x="86" y="122" width="28" height="32" rx="12" fill={skin} />
            <path d="M86 130 Q100 142 114 130 L114 138 Q100 148 86 138 Z" fill={skinShadow} opacity="0.45" />
          </g>
        )}

        {/* Ears */}
        <circle cx={earXLeft} cy="96" r="8.5" fill={skin} />
        <circle cx={earXRight} cy="96" r="8.5" fill={skin} />
        <circle cx={earXLeft + 1} cy="96" r="4" fill={skinShadow} opacity="0.35" />
        <circle cx={earXRight - 1} cy="96" r="4" fill={skinShadow} opacity="0.35" />

        {/* Earrings */}
        {avatar.earrings === 'studs' && (
          <g fill="#f59e0b">
            <circle cx={earXLeft - 1} cy="103" r="2.8" />
            <circle cx={earXRight + 1} cy="103" r="2.8" />
          </g>
        )}
        {avatar.earrings === 'hoops' && (
          <g stroke="#f59e0b" strokeWidth="2.4" fill="none">
            <circle cx={earXLeft - 2} cy="108" r="6" />
            <circle cx={earXRight + 2} cy="108" r="6" />
          </g>
        )}
        {avatar.earrings === 'drops' && (
          <g fill="#f43f5e">
            <line x1={earXLeft - 1} y1="103" x2={earXLeft - 1} y2="112" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx={earXLeft - 1} cy="115" r="3.6" />
            <line x1={earXRight + 1} y1="103" x2={earXRight + 1} y2="112" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx={earXRight + 1} cy="115" r="3.6" />
          </g>
        )}

        {/* Head / Face Shape */}
        {avatar.faceShape === 'square' ? (
          <rect x={100 - faceRx} y={92 - faceRy} width={faceRx * 2} height={faceRy * 2} rx="26" fill={skin} />
        ) : avatar.faceShape === 'heart' ? (
          <path
            d="M62 84 C62 56 78 46 100 46 C122 46 138 56 138 84 C138 108 118 134 100 138 C82 134 62 108 62 84 Z"
            fill={skin}
          />
        ) : avatar.faceShape === 'diamond' ? (
          <path
            d="M60 92 C64 62 82 46 100 46 C118 46 136 62 140 92 C136 116 116 136 100 139 C84 136 64 116 60 92 Z"
            fill={skin}
          />
        ) : (
          <ellipse cx="100" cy="92" rx={faceRx} ry={faceRy} fill={skin} />
        )}

        {/* Cheek Blush */}
        <ellipse cx="76" cy="105" rx="6.5" ry="3.4" fill="#e57373" opacity={isFemale ? '0.26' : '0.14'} />
        <ellipse cx="124" cy="105" rx="6.5" ry="3.4" fill="#e57373" opacity={isFemale ? '0.26' : '0.14'} />

        {/* Facial Hair Layer (male/optional) */}
        {avatar.facialHair === 'stubble' && (
          <path
            d={`M${100 - faceRx + 5} 102 C${100 - faceRx + 7} 130 82 138 100 138 C118 138 ${100 + faceRx - 7} 130 ${100 + faceRx - 5} 102 C${100 + faceRx - 10} 118 114 126 100 126 C86 126 ${100 - faceRx + 10} 118 ${100 - faceRx + 5} 102 Z`}
            fill={hair}
            opacity="0.22"
          />
        )}
        {avatar.facialHair === 'shortBeard' && (
          <path
            d={`M${100 - faceRx + 3} 99 C${100 - faceRx + 4} 131 80 140 100 140 C120 140 ${100 + faceRx - 4} 131 ${100 + faceRx - 3} 99 C${100 + faceRx - 10} 114 114 122 100 122 C86 122 ${100 - faceRx + 10} 114 ${100 - faceRx + 3} 99 Z`}
            fill={hair}
            opacity="0.92"
          />
        )}
        {avatar.facialHair === 'fullBeard' && (
          <path
            d={`M${100 - faceRx + 1} 96 C${100 - faceRx} 136 78 152 100 152 C122 152 ${100 + faceRx} 136 ${100 + faceRx - 1} 96 C${100 + faceRx - 9} 112 115 119 100 119 C85 119 ${100 - faceRx + 9} 112 ${100 - faceRx + 1} 96 Z`}
            fill={hair}
          />
        )}
        {avatar.facialHair === 'mustache' && (
          <path
            d="M84 114 Q92 108 100 112 Q108 108 116 114 Q108 117 100 115 Q92 117 84 114 Z"
            fill={hair}
          />
        )}

        {/* Nose + Nose Pin */}
        <path
          d="M100 94 L98 104 Q100 106 103 104"
          stroke={skinShadow}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {avatar.nosePin === 'stud' && <circle cx="104.5" cy="103.5" r="1.8" fill="#fbbf24" />}
        {avatar.nosePin === 'ring' && (
          <circle cx="105" cy="105" r="3" stroke="#e2e8f0" strokeWidth="1.5" fill="none" />
        )}

        {/* Eyes */}
        <g>
          {avatar.eyeStyle === 'normal' && (
            <>
              <circle cx="84" cy="91" r="4.2" fill="#1c1917" />
              <circle cx="116" cy="91" r="4.2" fill="#1c1917" />
              <circle cx="85.4" cy="89.5" r="1.3" fill="#ffffff" />
              <circle cx="117.4" cy="89.5" r="1.3" fill="#ffffff" />
            </>
          )}
          {avatar.eyeStyle === 'happy' && (
            <>
              <path d="M78 92 Q84 85 90 92" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M110 92 Q116 85 122 92" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" fill="none" />
            </>
          )}
          {avatar.eyeStyle === 'wink' && (
            <>
              <circle cx="84" cy="91" r="4.2" fill="#1c1917" />
              <circle cx="85.4" cy="89.5" r="1.3" fill="#ffffff" />
              <path d="M110 91 Q116 86 122 91" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" fill="none" />
            </>
          )}
          {avatar.eyeStyle === 'wide' && (
            <>
              <circle cx="84" cy="91" r="6" fill="#ffffff" />
              <circle cx="116" cy="91" r="6" fill="#ffffff" />
              <circle cx="84" cy="91" r="3.4" fill="#1c1917" />
              <circle cx="116" cy="91" r="3.4" fill="#1c1917" />
              <circle cx="85.2" cy="89.6" r="1.1" fill="#ffffff" />
              <circle cx="117.2" cy="89.6" r="1.1" fill="#ffffff" />
            </>
          )}
          {avatar.eyeStyle === 'relaxed' && (
            <>
              <ellipse cx="84" cy="92" rx="4.5" ry="2.6" fill="#1c1917" />
              <ellipse cx="116" cy="92" rx="4.5" ry="2.6" fill="#1c1917" />
              <line x1="78" y1="89" x2="90" y2="89" stroke={skinShadow} strokeWidth="2" strokeLinecap="round" />
              <line x1="110" y1="89" x2="122" y2="89" stroke={skinShadow} strokeWidth="2" strokeLinecap="round" />
            </>
          )}
          {avatar.eyeStyle === 'focused' && (
            <>
              <rect x="79" y="88.5" width="9.5" height="5" rx="2.5" fill="#1c1917" />
              <rect x="111.5" y="88.5" width="9.5" height="5" rx="2.5" fill="#1c1917" />
              <circle cx="85" cy="90" r="1.1" fill="#ffffff" />
              <circle cx="117.5" cy="90" r="1.1" fill="#ffffff" />
            </>
          )}

          {/* Subtle eyelashes for female gender */}
          {isFemale && avatar.eyeStyle !== 'happy' && (
            <>
              <path d="M79 88 L76 86" stroke="#1c1917" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M121 88 L124 86" stroke="#1c1917" strokeWidth="1.6" strokeLinecap="round" />
            </>
          )}
        </g>

        {/* Eyebrows */}
        <g>
          {avatar.eyebrowStyle === 'natural' && (
            <>
              <path d="M77 81 Q84 78 91 81" stroke={hair} strokeWidth={isFemale ? '2.4' : '3'} strokeLinecap="round" fill="none" />
              <path d="M109 81 Q116 78 123 81" stroke={hair} strokeWidth={isFemale ? '2.4' : '3'} strokeLinecap="round" fill="none" />
            </>
          )}
          {avatar.eyebrowStyle === 'thick' && (
            <>
              <path d="M76 81 Q84 78 91 81" stroke={hair} strokeWidth="4.6" strokeLinecap="round" fill="none" />
              <path d="M109 81 Q116 78 124 81" stroke={hair} strokeWidth="4.6" strokeLinecap="round" fill="none" />
            </>
          )}
          {avatar.eyebrowStyle === 'raised' && (
            <>
              <path d="M77 80 Q84 74 91 79" stroke={hair} strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <path d="M109 79 Q116 74 123 80" stroke={hair} strokeWidth="2.6" strokeLinecap="round" fill="none" />
            </>
          )}
          {avatar.eyebrowStyle === 'soft' && (
            <>
              <path d="M78 82 Q84 80 90 81" stroke={hair} strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M110 81 Q116 80 122 82" stroke={hair} strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          )}
          {avatar.eyebrowStyle === 'arched' && (
            <>
              <path d="M77 82 Q83 75 91 82" stroke={hair} strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <path d="M109 82 Q117 75 123 82" stroke={hair} strokeWidth="2.6" strokeLinecap="round" fill="none" />
            </>
          )}
        </g>

        {/* Mouth */}
        <g>
          {avatar.mouthStyle === 'smile' && (
            <path
              d="M89 116 Q100 125 111 116"
              stroke={
                avatar.facialHair === 'fullBeard' || avatar.facialHair === 'shortBeard'
                  ? '#f8fafc'
                  : isFemale
                    ? '#be4b62'
                    : '#3b1f1a'
              }
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          )}
          {avatar.mouthStyle === 'grin' && (
            <path
              d="M87 115 Q100 129 113 115 Z"
              fill="#ffffff"
              stroke={isFemale ? '#be4b62' : '#3b1f1a'}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          )}
          {avatar.mouthStyle === 'neutral' && (
            <line
              x1="91"
              y1="118"
              x2="109"
              y2="118"
              stroke={
                avatar.facialHair === 'fullBeard' || avatar.facialHair === 'shortBeard'
                  ? '#f8fafc'
                  : isFemale
                    ? '#be4b62'
                    : '#3b1f1a'
              }
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}
          {avatar.mouthStyle === 'smirk' && (
            <path
              d="M91 118 Q103 121 112 114"
              stroke={
                avatar.facialHair === 'fullBeard' || avatar.facialHair === 'shortBeard'
                  ? '#f8fafc'
                  : isFemale
                    ? '#be4b62'
                    : '#3b1f1a'
              }
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          )}
          {avatar.mouthStyle === 'laugh' && (
            <g>
              <path d="M87 114 Q100 132 113 114 Z" fill="#7f1d1d" />
              <path d="M89 114 L111 114 L109 118 L91 118 Z" fill="#ffffff" />
            </g>
          )}
          {avatar.mouthStyle === 'open' && <ellipse cx="100" cy="118" rx="6" ry="5" fill="#7f1d1d" />}
        </g>

        {/* Front Hair Layer */}
        <g>
          {avatar.hairStyle === 'shortWavy' && (
            <path
              d="M61 86 C58 58 72 38 100 38 C128 38 142 58 139 86 C134 72 126 62 114 60 C102 64 88 64 76 58 C68 64 64 74 61 86 Z"
              fill={hair}
            />
          )}
          {avatar.hairStyle === 'sidePart' && (
            <path
              d="M60 88 C58 54 74 36 102 36 C130 36 142 56 140 86 C135 72 128 60 116 58 C100 56 84 64 70 68 C65 74 62 82 60 88 Z"
              fill={hair}
            />
          )}
          {avatar.hairStyle === 'pompadour' && (
            <path
              d="M61 84 C58 54 70 30 102 28 C132 26 144 48 139 84 C134 68 122 56 100 56 C78 56 66 68 61 84 Z"
              fill={hair}
            />
          )}
          {avatar.hairStyle === 'fade' && (
            <path
              d="M64 76 C64 50 78 40 100 40 C122 40 136 50 136 76 C130 62 118 56 100 56 C82 56 70 62 64 76 Z"
              fill={hair}
            />
          )}
          {avatar.hairStyle === 'messy' && (
            <path
              d="M59 86 C56 54 72 34 100 35 C128 34 144 54 141 86 C136 74 130 62 122 59 L115 67 L106 57 L96 68 L88 57 L78 66 C70 64 64 74 59 86 Z"
              fill={hair}
            />
          )}
          {avatar.hairStyle === 'curly' && (
            <g fill={hair}>
              <circle cx="72" cy="56" r="14" />
              <circle cx="88" cy="46" r="15" />
              <circle cx="106" cy="45" r="15" />
              <circle cx="124" cy="54" r="14" />
              <circle cx="64" cy="70" r="11" />
              <circle cx="136" cy="70" r="11" />
            </g>
          )}
          {avatar.hairStyle === 'buzz' && (
            <path
              d="M63 82 C64 56 78 44 100 44 C122 44 136 56 137 82 C133 66 120 56 100 56 C80 56 67 66 63 82 Z"
              fill={hair}
              opacity="0.92"
            />
          )}
          {avatar.hairStyle === 'spiky' && (
            <path
              d="M61 84 L58 62 L70 54 L68 38 L85 46 L98 28 L110 44 L126 34 L126 52 L141 60 L139 84 C132 68 120 58 100 58 C80 58 68 68 61 84 Z"
              fill={hair}
            />
          )}
          {(avatar.hairStyle === 'longStraight' ||
            avatar.hairStyle === 'longWavy' ||
            avatar.hairStyle === 'bob' ||
            avatar.hairStyle === 'ponytail' ||
            avatar.hairStyle === 'pigtails') && (
            <path
              d="M58 88 C60 54 76 38 100 38 C124 38 140 54 142 88 C134 72 122 60 100 58 C78 60 66 72 58 88 Z"
              fill={hair}
            />
          )}
          {avatar.hairStyle === 'bun' && (
            <path
              d="M61 84 C62 54 76 42 100 42 C124 42 138 54 139 84 C132 68 118 58 100 58 C82 58 68 68 61 84 Z"
              fill={hair}
            />
          )}
          {avatar.hairStyle === 'afro' && (
            <path
              d="M62 76 Q80 56 100 58 Q120 56 138 76 Q126 52 100 48 Q74 52 62 76 Z"
              fill={hairHighlight}
              opacity="0.25"
            />
          )}
        </g>

        {/* Headphones Ear Cups */}
        {avatar.headphones && (
          <g>
            <rect x="49" y="80" width="14" height="32" rx="7" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />
            <rect x="137" y="80" width="14" height="32" rx="7" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />
            <rect x="52" y="86" width="5" height="20" rx="2.5" fill={clothLight} />
            <rect x="143" y="86" width="5" height="20" rx="2.5" fill={clothLight} />
          </g>
        )}

        {/* Headwear Layer */}
        {avatar.headwear === 'cap' && (
          <g>
            <path d="M58 66 C60 38 78 28 100 28 C122 28 140 38 142 66 Z" fill={cloth} />
            <path d="M54 66 Q100 56 154 68 Q122 74 54 66 Z" fill={clothDark} />
            <circle cx="100" cy="28" r="3" fill={clothDark} />
          </g>
        )}
        {avatar.headwear === 'beanie' && (
          <g>
            <path d="M58 68 C60 34 78 24 100 24 C122 24 140 34 142 68 Z" fill={cloth} />
            <rect x="56" y="56" width="88" height="14" rx="6" fill={clothDark} />
            <circle cx="100" cy="22" r="6" fill={clothDark} />
          </g>
        )}
        {avatar.headwear === 'fedora' && (
          <g>
            <ellipse cx="100" cy="64" rx="54" ry="9" fill={clothDark} />
            <path d="M68 62 L76 32 Q100 26 124 32 L132 62 Z" fill={cloth} />
            <path d="M70 55 Q100 60 130 55 L131 61 Q100 66 69 61 Z" fill="#18181b" opacity="0.65" />
          </g>
        )}
        {avatar.headwear === 'beret' && (
          <g>
            <path d="M54 64 C52 38 76 26 106 30 C134 34 148 48 140 64 Q100 58 54 64 Z" fill={cloth} />
            <path d="M98 30 L102 22" stroke={clothDark} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M56 64 Q100 58 140 64" stroke={clothDark} strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        )}
        {avatar.headwear === 'bucket' && (
          <g>
            <path d="M64 56 L72 32 Q100 28 128 32 L136 56 Z" fill={cloth} />
            <path d="M48 66 Q100 50 152 66 Q100 72 48 66 Z" fill={clothDark} />
          </g>
        )}

        {/* Glasses / Eyewear Layer */}
        {avatar.glasses === 'round' && (
          <g stroke="#18181b" strokeWidth="3" fill="rgba(255,255,255,0.18)">
            <circle cx="83" cy="91" r="12" />
            <circle cx="117" cy="91" r="12" />
            <line x1="95" y1="91" x2="105" y2="91" />
            <line x1="63" y1="89" x2="71" y2="90" />
            <line x1="129" y1="90" x2="137" y2="89" />
          </g>
        )}
        {avatar.glasses === 'square' && (
          <g stroke="#18181b" strokeWidth="3" fill="rgba(255,255,255,0.16)">
            <rect x="70" y="81" width="25" height="19" rx="4" />
            <rect x="105" y="81" width="25" height="19" rx="4" />
            <line x1="95" y1="90" x2="105" y2="90" />
            <line x1="63" y1="88" x2="70" y2="88" />
            <line x1="130" y1="88" x2="137" y2="88" />
          </g>
        )}
        {avatar.glasses === 'sunglasses' && (
          <g stroke="#111111" strokeWidth="2.5">
            <rect x="69" y="81" width="27" height="19" rx="5" fill="#18181b" />
            <rect x="104" y="81" width="27" height="19" rx="5" fill="#18181b" />
            <line x1="96" y1="88" x2="104" y2="88" strokeWidth="3" />
            <line x1="63" y1="87" x2="69" y2="87" />
            <line x1="131" y1="87" x2="137" y2="87" />
            <line x1="74" y1="85" x2="80" y2="95" stroke="#ffffff" strokeWidth="1.5" opacity="0.25" />
            <line x1="109" y1="85" x2="115" y2="95" stroke="#ffffff" strokeWidth="1.5" opacity="0.25" />
          </g>
        )}
        {avatar.glasses === 'aviator' && (
          <g stroke="#92400e" strokeWidth="2.4">
            <path d="M69 83 Q82 81 95 85 Q94 102 81 102 Q69 101 69 83 Z" fill="rgba(24,24,27,0.78)" />
            <path d="M131 83 Q118 81 105 85 Q106 102 119 102 Q131 101 131 83 Z" fill="rgba(24,24,27,0.78)" />
            <line x1="94" y1="85" x2="106" y2="85" />
            <line x1="92" y1="82" x2="108" y2="82" strokeWidth="1.8" />
          </g>
        )}
      </g>
    </svg>
  )
}
