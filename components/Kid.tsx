/**
 * The character, rebuilt from the original illustration as separate parts so it
 * can walk, wave, look around, check a phone and sit. Poses are CSS classes on
 * the parent (.pose-sit, .act-phone, .act-wave, .act-adjust, .walk, .face-left).
 */

const SKIN = "#bb774f";
const HOODIE = "#449788";

function Tube({ d, w = 12, color = HOODIE, className }: { d: string; w?: number; color?: string; className?: string }) {
  return (
    <g className={className}>
      <path d={d} stroke="#22203e" strokeWidth={w + 8} />
      <path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
}

export function Kid({ width, height, shadow = true }: { width?: number; height?: number; shadow?: boolean } = {}) {
  return (
    <svg viewBox="0 0 106 182" width={width} height={height} aria-hidden="true" focusable="false">
      {shadow && <ellipse className="shadow" cx="54" cy="174" rx="50" ry="7" fill="#312949" opacity=".4" stroke="none" />}
      <g className="flip">
        {/* standing legs */}
        <g className="legs">
          <g className="leg l">
            <path fill="#30365b" d="M28 126H54V143L50 165H24Z" />
            <path fill="#fff6da" d="M23 161H46Q60 163 55 174H21Z" />
          </g>
          <g className="leg r">
            <path fill="#30365b" d="M54 126H79L83 165H58L54 143Z" />
            <path fill="#fff6da" d="M59 161H80Q96 163 92 174H58Z" />
          </g>
        </g>
        {/* seated legs, dangling from the bench */}
        <g className="sit-legs">
          <g className="sleg l">
            <path fill="#30365b" d="M28 126H54V152H27Z" />
            <path fill="#fff6da" d="M24 148H48Q60 150 56 160H22Z" />
          </g>
          <g className="sleg r">
            <path fill="#30365b" d="M54 126H79V152H54Z" />
            <path fill="#fff6da" d="M56 148H80Q94 150 90 160H55Z" />
          </g>
        </g>

        <g className="body">
          <rect x="9" y="88" width="32" height="46" fill="#d37947" rx="11" />
          <path fill={HOODIE} d="M39 77Q30 78 31 92L33 128V132H82V126Q82 100 76 80Q72 77 39 77Z" />
          <path d="M33 128L36 111M81 128L78 111M45 95L44 105M65 95L64 105M46 117H66" strokeWidth="3" />

          {/* resting arms */}
          <g className="arm arm-l rest">
            <Tube d="M35 90L25 123" />
            <circle cx="24" cy="128" r="6" fill={SKIN} />
          </g>
          <g className="arm arm-r rest">
            <Tube d="M78 90L88 123" />
            <circle cx="89" cy="128" r="6" fill={SKIN} />
          </g>
          {/* waving arm: same tube, rotated up from the shoulder */}
          <g className="arm-wave">
            <Tube d="M78 90L88 123" />
            <circle cx="89" cy="128" r="6" fill={SKIN} />
          </g>
          {/* hand on the headphones */}
          <g className="arm-adjust">
            <Tube d="M35 90L12 98L20 64" />
            <circle cx="21" cy="60" r="6" fill={SKIN} />
          </g>
          {/* phone check */}
          <g className="arm-phone">
            <Tube d="M78 90L90 116L68 106" />
            <circle cx="66" cy="104" r="6" fill={SKIN} />
            <g transform="rotate(14 62 100)">
              <rect x="55" y="88" width="14" height="24" rx="3" fill="#373753" />
              <rect x="58" y="92" width="8" height="15" rx="1.5" fill="#fffadc" strokeWidth="2" />
            </g>
          </g>

          {/* head: wrapper bobs, inner follows the cursor */}
          <g className="head-bob">
            <g className="head">
              <path fill={SKIN} d="M24 43Q20 89 60 89Q98 89 91 39L57 20Z" />
              <path fill="#292133" d="M26 70Q7 62 14 45Q-2 35 16 27Q10 10 33 14Q42 -2 56 10Q80 -3 83 16Q107 19 94 39Q101 51 88 52L72 36Q62 51 49 45L51 37Q43 48 31 49Z" />
              <path d="M16 57Q6 10 56 10Q85 10 91 35" stroke="#424965" strokeWidth="7" />
              <rect x="12" y="45" width="23" height="28" rx="10" fill="#878faf" />
              <g className="look">
                <g className="eyes" strokeWidth="6">
                  <path d="M54 56V60M81 55V59" />
                </g>
              </g>
              <path className="mouth" d="M62 72Q68 76 74 71" strokeWidth="3" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
