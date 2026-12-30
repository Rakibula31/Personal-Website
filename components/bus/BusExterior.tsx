import { Kid } from "../Kid";
import { part, wheelRef } from "./parts";

/** One passenger window: glass, a glint, and the silhouettes of two seat backs. */
export function PassengerWindow({ x, y }: { x: number; y: number }) {
  return <use href="#bx-pane" x={x} y={y} />;
}

/**
 * The blue-and-gold Q31, ported from the v9 reference. Geometry is unchanged: a blue body,
 * gold stripe, dark window frames, four passenger windows, LED destination sign, sliding
 * double doors, headlights and mirrors. `rider` is where the character appears in the doorway.
 */
export function BusExterior({ led }: { led: string }) {
  return (
    <svg ref={part("body")} style={{ overflow: "visible" }} viewBox="0 0 800 280" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bx-glass" x2="0" y2="1"><stop stopColor="#434376" /><stop offset="1" stopColor="#8eabce" /></linearGradient>
        <clipPath id="bx-insideCab"><rect x="564" y="49" width="123" height="159" /><rect x="453" y="54" width="89" height="78" rx="6" /></clipPath>
        <clipPath id="bx-entry"><rect x="564" y="49" width="123" height="159" /></clipPath>
        <g id="bx-wheel">
          <circle r="41" fill="#24263f" /><circle r="28" fill="#8998b9" /><circle r="19" fill="#d0d9e4" strokeWidth="3" /><circle r="8" fill="#59628d" />
          <path d="M0 -14v1M0 13v1M-14 0h1M13 0h1" strokeWidth="6" />
        </g>
        <g id="bx-pane">
          <rect width="97" height="87" rx="7" fill="url(#bx-glass)" />
          <path d="M12 58l40-43M36 52L70 16" stroke="white" strokeOpacity=".24" strokeWidth="7" />
          <path d="M1 24H96" strokeWidth="3" />
          <path d="M10 82V68Q10 62 16 62H29Q35 62 35 68V82M59 82V68Q59 62 65 62H78Q84 62 84 68V82" stroke="none" fill="#414a78" />
        </g>
        <linearGradient id="bx-beam"><stop stopColor="#fff9ad" stopOpacity=".65" /><stop offset="1" stopColor="#fff9ad" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="400" cy="260" rx="397" ry="15" fill="#221939" stroke="none" opacity=".44" />
      <path d="M74 30L95 6H340L369 30M495 31L514 11H690L711 31" fill="#b0beda" />
      <path d="M11 219V45Q11 25 32 25H731Q758 25 766 58L787 144V220Q787 237 767 237H29Q11 237 11 219Z" fill="#1955a1" />
      <path d="M14 128H778L784 148V194H14Z" fill="#57bde4" stroke="none" />
      <path d="M13 139H782V154H13Z" fill="#ffc73e" stroke="none" />
      <path d="M13 167H210L382 222H541L585 237H304Z" fill="#1c396b" stroke="none" />
      <path d="M13 46H758L782 137H13Z" fill="#252941" />
      <PassengerWindow x={23} y={49} /><PassengerWindow x={128} y={49} /><PassengerWindow x={343} y={49} /><PassengerWindow x={449} y={49} />
      <rect x="232" y="49" width="102" height="164" rx="5" fill="#252941" />
      <path d="M240 56H278V203H240ZM288 56H326V203H288Z" fill="url(#bx-glass)" />
      <path d="M700 54H758L777 134H700Z" fill="url(#bx-glass)" />
      <path d="M714 114L743 72M731 119L752 89" stroke="#e3f5fa" opacity=".53" />
      <path d="M714 49V32H785V65" fill="none" /><rect x="778" y="57" width="15" height="33" rx="5" fill="#303354" />
      <rect x="339" y="29" width="350" height="24" rx="6" fill="#211f35" />
      <text x="513" y="47" textAnchor="middle" fontFamily="monospace" fontSize="18" fontWeight="bold" fill="#ffc547" stroke="none">{led}</text>
      <path d="M30 35H48M130 35H144M717 35H730" stroke="#ffbf49" strokeWidth="7" />
      <path d="M29 164H83M29 174H83M29 184H83M29 194H83" stroke="#2a4176" strokeWidth="4" />
      <text x="354" y="183" fontSize="18" fill="white" stroke="none" fontWeight="bold">Queens Local</text>
      <text x="704" y="184" fontSize="15" stroke="none" fill="#152948">0031</text>
      <use ref={wheelRef(0)} href="#bx-wheel" x="151" y="230" />
      <use ref={wheelRef(1)} href="#bx-wheel" x="491" y="230" />
      <path d="M15 219H94M551 225H779" strokeWidth="11" />
      <path d="M780 166L960 179V272L780 183Z" fill="url(#bx-beam)" stroke="none" />
      <rect x="753" y="163" width="34" height="22" rx="7" fill="#fff2a7" />
      <rect x="11" y="150" width="13" height="25" rx="5" fill="#ef6c68" />
      {/* the doorway: lit interior, the rider, then the sliding doors on top */}
      <g clipPath="url(#bx-entry)">
        <rect x="564" y="49" width="123" height="159" fill="#ffe0a2" />
        <path d="M577 198V61H674V198" stroke="#ce8c4c" fill="none" />
        <path d="M563 193H687V209H563Z" fill="#737799" />
      </g>
      <g clipPath="url(#bx-insideCab)">
        <g ref={part("rider")} opacity="0"><Kid width={106} height={182} shadow={false} /></g>
      </g>
      <g clipPath="url(#bx-entry)">
        <g ref={part("doorL")}>
          <rect x="563" y="49" width="63" height="164" fill="#313650" fillOpacity=".15" />
          <rect x="570" y="57" width="49" height="137" rx="5" fill="#9ad4ff" fillOpacity=".22" />
        </g>
        <g ref={part("doorR")}>
          <rect x="626" y="49" width="63" height="164" fill="#313650" fillOpacity=".15" />
          <rect x="633" y="57" width="47" height="137" rx="5" fill="#9ad4ff" fillOpacity=".35" />
        </g>
      </g>
    </svg>
  );
}
