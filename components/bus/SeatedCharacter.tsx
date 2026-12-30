import { part } from "./parts";

/** The rider on the seat: headphones on, backpack beside him. `nod` and `eyes` are animated by useRide. */
export function SeatedCharacter() {
  return (
    <g transform="translate(521 245) scale(3.05)" stroke="#22203e" strokeWidth="3.3">
      <path d="M36 133L76 134Q92 133 97 147L105 180H87L75 157H41Q25 156 30 142Z" fill="#323759" />
      <path d="M32 139L61 141Q75 141 76 152L81 181H63L56 160H39Q23 160 27 140Z" fill="#464b72" />
      <path d="M62 176H81Q96 179 94 187H62ZM86 176H105Q119 179 117 187H85Z" fill="#fff5db" />
      <path d="M22 141Q20 93 34 82H70Q86 93 87 140Q55 147 22 141Z" fill="#459987" />
      <path d="M48 95L47 106M65 95L65 105" strokeWidth="2.4" />
      <path d="M66 122Q77 117 79 127L91 132Q101 143 80 144L61 141" fill="#b97952" />
      <path d="M29 101Q18 116 27 133Q32 142 61 141L65 123L46 119L45 109" fill="#56ad95" />
      <g ref={part("nod")}>
        <path fill="#bb774f" d="M24 43Q20 89 60 89Q98 89 91 39L57 20Z" />
        <path fill="#292133" d="M26 70Q7 62 14 45Q-2 35 16 27Q10 10 33 14Q42 -2 56 10Q80 -3 83 16Q107 19 94 39Q101 51 88 52L72 36Q62 51 49 45L51 37Q43 48 31 49Z" />
        <path d="M16 57Q6 10 56 10Q85 10 91 35" stroke="#424965" strokeWidth="7" />
        <rect x="12" y="45" width="23" height="28" rx="10" fill="#878faf" />
        <g ref={part("eyes")} strokeWidth="6"><path d="M54 56V60M81 55V59" /></g>
        <path d="M62 72Q68 76 74 71" strokeWidth="3" />
      </g>
    </g>
  );
}
