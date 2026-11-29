import { useId } from 'react';
import { type ComponentType } from 'react';
import { type PokerSound } from '../lib/poker-audio';
const svgProps = { viewBox: '0 0 100 100', fill: 'none', 'aria-hidden': true as const };
function BeerMug() {
  const beer = useId();
  return <g>
    <defs>
      <linearGradient id={beer}>
        <stop stopColor="#ad601c" /><stop offset=".35" stopColor="#edb94a" /><stop offset=".7" stopColor="#cf861e" /><stop offset="1" stopColor="#98521a" />
      </linearGradient>
    </defs>
    <path d="M67 34H76Q85 34 85 43V52Q85 63 68 64V57Q78 56 78 51V44Q78 40 68 41Z" fill="#c8d5cd" fillOpacity=".28" stroke="#e3dfcb" strokeWidth="2" />
    <path d="M27 29H69L66 78Q66 84 60 84H36Q30 84 30 78Z" fill={`url(#${beer})`} stroke="#e3dfcb" strokeWidth="2" />
    <path d="M31 77H65V81Q65 84 60 84H36Q32 84 31 81Z" fill="#f1d394" opacity=".65" />
    <path d="M37 44L39 73M48 45V74M59 44L57 73" stroke="#ffe69c" strokeWidth="2.5" opacity=".6" strokeLinecap="round" />
    <path d="M28 39Q20 37 23 28Q25 23 31 24Q33 15 43 18Q49 11 57 19Q67 17 72 25Q78 32 70 39H62V46Q60 51 56 46L55 39Z" fill="#f9efd6" stroke="#ead4aa" strokeWidth="1.3" />
  </g>;
}
export function CheersArt() {
  return <svg {...svgProps}>
    <g transform="translate(67 13) scale(-.78 .78) rotate(-14 50 52)"><BeerMug /></g>
    <g transform="translate(34 13) scale(.78) rotate(-14 50 52)"><BeerMug /></g>
  </svg>;
}
function SingleMug() {
  return <svg {...svgProps}><BeerMug /></svg>;
}
function TomatoArt() {
  const skin = useId();
  const leaf = useId();
  return <svg {...svgProps}>
    <defs>
      <radialGradient id={skin} cx=".32" cy=".25" r=".78">
        <stop stopColor="#ff8b62" /><stop offset=".44" stopColor="#db402b" /><stop offset=".82" stopColor="#ae251a" /><stop offset="1" stopColor="#751b18" />
      </radialGradient>
      <linearGradient id={leaf} x2=".5" y2="1"><stop stopColor="#849053" /><stop offset="1" stopColor="#31452a" /></linearGradient>
    </defs>
    <path d="M49 31C31 23 17 32 15 48C10 69 24 85 43 87C62 91 83 81 86 64C92 41 73 22 49 31Z" fill={`url(#${skin})`} />
    <path d="M41 37C33 36 25 42 23 50" stroke="#ffd2af" strokeWidth="2.5" opacity=".48" strokeLinecap="round" />
    <path d="M51 29C47 19 49 12 55 12C54 17 54 24 56 28L68 25L61 32L75 37L59 36L64 45L52 37L43 44L45 35L32 38L43 30L34 25Z" fill={`url(#${leaf})`} />
    <path d="M52 29L52 21" stroke="#b6a572" strokeWidth="1.5" />
  </svg>;
}

function TomatoSplat() {
  const pulp = useId();
  return <svg {...svgProps}>
    <defs><radialGradient id={pulp}><stop stopColor="#f36d50" /><stop offset=".56" stopColor="#b8372a" /><stop offset="1" stopColor="#742524" stopOpacity=".65" /></radialGradient></defs>
    <path d="M46 31C53 25 66 32 69 39L91 32L75 47C74 53 89 57 96 59L73 60C70 69 75 72 77 79L63 71C53 77 42 75 36 69L15 77L27 62L5 57L26 52L11 42L32 44C32 36 37 34 46 31Z" fill={`url(#${pulp})`} />
    <path d="M36 45Q51 36 65 47M40 62Q50 67 62 59" stroke="#ffab83" strokeWidth="2" opacity=".52" strokeLinecap="round" />
    <path d="M17 27L20 31M84 22L81 28M19 84L24 78M90 75L85 70" stroke="#a5382a" strokeWidth="4" strokeLinecap="round" />
    <g fill="#e9bc7c"><ellipse cx="48" cy="47" rx="2" ry="1" transform="rotate(-30 48 47)" /><ellipse cx="60" cy="53" rx="2.7" ry="1.2" /><ellipse cx="45" cy="59" rx="2.6" ry="1.1" transform="rotate(25 45 59)" /><ellipse cx="70" cy="45" rx="2" ry="1" /></g>
  </svg>;
}
export function LaughArt() {
  return <svg {...svgProps}><circle cx="50" cy="49" r="35" fill="#bc9254" stroke="#81613a" strokeWidth="2" /><path d="M26 39Q34 29 42 39M58 39Q66 29 74 39" stroke="#54382c" strokeWidth="5" strokeLinecap="round" /><path d="M29 50Q50 62 72 50Q68 80 50 80Q32 80 29 50Z" fill="#613427" /><path d="M33 53Q50 61 68 53L65 61H37Z" fill="#fff2cf" /><path d="M39 74Q50 64 61 74" fill="#e87d77" /><path className="laugh-tear" d="M17 44Q2 57 11 65Q22 70 24 58Z" fill="#9cbbb8" /><path className="laugh-tear" d="M83 44Q98 57 89 65Q78 70 76 58Z" fill="#9cbbb8" /></svg>;
}
function LuckyArt() {
  return <svg {...svgProps}><g className="lucky-chip">
    <circle cx="50" cy="50" r="37" fill="#25a895" stroke="#ffe5a1" strokeWidth="5" strokeDasharray="10 7" />
    <circle cx="50" cy="50" r="28" fill="#f4ca67" stroke="#916b24" strokeWidth="2" />
    <path d="M25 36L47 38L50 43L53 38L75 36L70 51H56L50 45L44 51H30Z" fill="#182434" />
    <path d="M38 64Q56 76 65 57" stroke="#614325" strokeWidth="4" strokeLinecap="round" />
    <path d="M9 20L14 11L17 21L27 25L17 29L14 39L11 29L2 25ZM81 69L85 60L89 69L98 73L89 77L85 86L81 77L72 73Z" fill="#ffe698" />
  </g></svg>;
}
function BadBeatArt() {
  return <svg {...svgProps}>
    <g className="drowning-chip"><circle cx="50" cy="44" r="32" fill="#9d76ba" stroke="#e7d8f7" strokeWidth="5" strokeDasharray="8 6" />
    <circle cx="50" cy="44" r="24" fill="#e2c0e9" />
    <path d="M32 35L42 40L33 45M68 35L58 40L67 45M39 58Q50 44 61 58" stroke="#503959" strokeWidth="4" strokeLinecap="round" />
    </g><path className="beat-wave" d="M0 64Q12 48 25 64T50 64T75 64T100 64V100H0Z" fill="#279bc9" fillOpacity=".9" />
    <path className="beat-foam" d="M0 65Q12 49 25 65T50 65T75 65T100 65" stroke="#cffaff" strokeWidth="3" />
    <g fill="#d9fbff"><circle cx="25" cy="78" r="3" /><circle cx="68" cy="84" r="4" /><circle cx="78" cy="53" r="2" /></g>
  </svg>;
}
function RiverKingArt() {
  return <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
    <g className="river-king-figure">
      <path d="M38 105Q30 68 48 44Q70 22 91 46L99 106Z" fill="#183d64" stroke="#83e7f3" strokeWidth="2" />
      <path d="M49 52Q49 29 70 30Q91 30 91 52L85 73L70 83L55 73Z" fill="#efc598" />
      <path d="M48 57L58 64L69 59L81 64L93 55L88 80L70 99L51 80Z" fill="#e6f5f1" />
      <path d="M57 52L64 50M77 50L84 52" stroke="#24405a" strokeWidth="3" strokeLinecap="round" />
      <path d="M48 33L44 15L59 24L69 8L80 24L96 15L91 33Z" fill="#f9ce58" stroke="#a77218" strokeWidth="2" />
      <path d="M111 103V19M99 10V23Q111 40 123 23V10M111 7V29" stroke="#f9ce58" strokeWidth="5" strokeLinecap="round" />
      <path d="M38 93Q23 68 18 88Q15 110 49 108M87 91L108 70" stroke="#efc598" strokeWidth="9" strokeLinecap="round" />
    </g>
    <path className="king-water" d="M5 96Q20 71 39 94T76 94T115 92Q138 78 132 103Q111 126 70 118Q22 126 5 96Z" fill="#208ebd" stroke="#9aeeff" strokeWidth="3" />
    <path d="M24 99Q47 114 70 103T118 100" stroke="#d1fbff" strokeWidth="3" />
    <path d="M8 116H132L125 139H15Z" fill="#142e49" stroke="#e9c66b" strokeWidth="2" />
    <text x="70" y="132" textAnchor="middle" fill="#ffe09a" fontSize="15" fontWeight="900" fontFamily="sans-serif">RIVER KING</text>
  </svg>;
}
function LuckyAnimation() { return <div className="reaction-at-target chip-celebration lucky-celebration"><LuckyArt /></div>; }
function BadBeatAnimation() { return <div className="reaction-at-target chip-celebration bad-beat-celebration"><BadBeatArt /></div>; }
function RiverKingAnimation() { return <div className="reaction-at-target river-king-celebration"><RiverKingArt /></div>; }
function CheersAnimation() {
  return <>
    <div className="cheers-glass cheers-sender"><SingleMug /></div>
    <div className="cheers-glass cheers-receiver"><SingleMug /></div>
  </>;
}
function TomatoAnimation() { return <><div className="social-flight tomato-flight"><TomatoArt /></div><div className="reaction-at-target tomato-splat"><TomatoSplat /></div></>; }
function LaughAnimation() { return <div className="social-flight laugh-flight"><div className="laugh-bounce"><LaughArt /></div></div>; }

export const reactionRenderers: Record<string, { Icon: ComponentType; Animation: ComponentType; sound: PokerSound }> = {
  cheers: { Icon: CheersArt, Animation: CheersAnimation, sound: 'cheers' },
  tomato: { Icon: TomatoArt, Animation: TomatoAnimation, sound: 'tomato' },
  laugh: { Icon: LaughArt, Animation: LaughAnimation, sound: 'laugh' },
  lucky: { Icon: LuckyArt, Animation: LuckyAnimation, sound: 'lucky' },
  badBeat: { Icon: BadBeatArt, Animation: BadBeatAnimation, sound: 'badBeat' },
  riverKing: { Icon: RiverKingArt, Animation: RiverKingAnimation, sound: 'win' }
};
