import { SeatedCharacter } from "./SeatedCharacter";
import { part } from "./parts";

/** Overhead "next stop" display. */
export function DestinationDisplay({ board }: { board: string }) {
  return (
    <div className="destination" aria-hidden="true">
      <small>Q31 &nbsp; • &nbsp; NEXT STOP</small>
      {board}
    </div>
  );
}

/**
 * The full bus cabin from the v9 reference: patterned blue seats, yellow handrails, hanging
 * straps, warm ceiling lights, a backpack and big windows. Two scenery strips slide past the
 * windows (the stop we left, then the one we are arriving at).
 */
export function BusInterior({ fromArt, toArt, board }: { fromArt: string; toArt: string; board: string }) {
  return (
    <div ref={part("cabin")} className="cabin" hidden aria-hidden="true">
      <div ref={part("shell")} className="shell">
        <div ref={part("from")} className="passby" style={{ backgroundImage: `url(${fromArt})` }} />
        <div ref={part("to")} className="passby" style={{ backgroundImage: `url(${toArt})` }} />
        <svg viewBox="0 0 1400 850" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="in-wall" x2="0" y2="1"><stop stopColor="#565978" /><stop offset="1" stopColor="#2c3352" /></linearGradient>
            <linearGradient id="in-gleam" x2=".3" y2="1"><stop stopColor="#fff1bf" stopOpacity=".32" /><stop offset=".65" stopColor="#9dc8fa" stopOpacity=".08" /><stop offset="1" stopColor="#464576" stopOpacity=".32" /></linearGradient>
            <g id="in-seat">
              <path d="M5 734L-14 501Q-16 467 18 464H190Q224 465 224 497L239 718Z" fill="#293961" />
              <path d="M22 723L4 509Q1 487 24 486H184Q205 487 205 510L221 712Z" fill="#536fa3" />
              <path d="M22 534L68 568 112 534 154 568 198 534M28 594L69 626 114 594 157 626 203 594" stroke="#7693bb" strokeWidth="9" />
              <path d="M40 774V850M216 774V850" stroke="#171f39" strokeWidth="19" />
              <rect x="0" y="708" width="260" height="78" rx="26" fill="#2e426b" />
              <rect x="0" y="709" width="260" height="48" rx="21" fill="#6984b6" />
            </g>
            <g id="in-loop">
              <rect x="-10" y="113" width="20" height="85" rx="8" fill="#303659" />
              <path d="M0 192L-32 244Q-38 257 -21 257H21Q38 257 32 244Z" stroke="#ffbb59" strokeWidth="13" />
            </g>
          </defs>
          <g stroke="#1a203a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <rect y="110" width="1400" height="508" fill="url(#in-gleam)" stroke="none" />
            <g stroke="#fff" strokeWidth="20" opacity=".16"><path d="M250 117L69 565M320 116L210 410M1060 123L890 544M1160 126L1090 315" /></g>
            <path d="M-10 -10H1410V860H-10Z M-15 164H1415V594H-15Z" fillRule="evenodd" fill="url(#in-wall)" />
            <path d="M0 582H1400M285 154V599M1120 154V599" strokeWidth="35" />
            <path d="M285 164V586M1120 164V586" stroke="#465773" strokeWidth="16" />
            <path d="M0 162H1400M0 608H1400" stroke="#999eb0" strokeWidth="10" />
            <path d="M0 112H1400" strokeWidth="27" /><path d="M0 109H1400" stroke="#f2ac51" strokeWidth="12" />
            <rect x="44" y="28" width="373" height="30" rx="14" fill="#ffedb8" /><rect x="983" y="28" width="373" height="30" rx="14" fill="#ffedb8" />
            <g ref={part("straps")}><use href="#in-loop" x="148" /><use href="#in-loop" x="398" /><use href="#in-loop" x="998" /><use href="#in-loop" x="1250" /></g>
            <path d="M-5 797H1405V860H-5Z" fill="#20273f" />
            {[-28, 236, 500, 764, 1028, 1292].map((x) => <use key={x} href="#in-seat" x={x} />)}
            <path d="M213 110V850M1187 110V850" strokeWidth="26" /><path d="M213 110V850M1187 110V850" stroke="#ffbd59" strokeWidth="14" />
            <SeatedCharacter />
            <g transform="translate(839 586)" strokeWidth="6">
              <path d="M42 30Q52 -16 94 17L100 38" fill="none" />
              <path d="M0 142L7 63Q15 19 67 22Q132 23 137 93L142 149Q127 167 25 163Q1 162 0 142Z" fill="#bd683a" />
              <rect x="38" y="88" width="86" height="53" rx="14" fill="#ed9b62" />
              <path d="M48 102H112M64 102V115" />
              <rect x="57" y="44" width="32" height="24" rx="4" fill="#ffe3ab" />
            </g>
          </g>
        </svg>
      </div>
      <DestinationDisplay board={board} />
    </div>
  );
}
