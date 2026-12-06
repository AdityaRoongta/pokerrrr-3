import { useId } from 'react';
const svg = { viewBox: '0 0 100 100', fill: 'none', 'aria-hidden': true as const };
export function BullIcon() {
  const coat = useId(), horn = useId();
  return <svg {...svg}>
    <defs>
      <linearGradient id={coat} x2=".17" y2="1"><stop stopColor="#ad7956"/><stop offset=".43" stopColor="#75452f"/><stop offset="1" stopColor="#3c2623"/></linearGradient>
      <linearGradient id={horn} x2=".2" y2="1"><stop stopColor="#fff2d0"/><stop offset="1" stopColor="#a48861"/></linearGradient>
    </defs>
    {/* Low head, high shoulders and a long stride read clearly at picker size. */}
    <path d="M24 46C16 48 12 40 8 37Q4 36 5 42" stroke="#704631" strokeWidth="2.7" strokeLinecap="round"/>
    <path d="M6 40Q1 42 4 48Q8 48 9 42Z" fill="#38241c"/>
    <path d="M31 61L32 73L43 78L46 83L39 84L27 77L23 65M61 60L57 74L72 76L75 81L68 83L52 79L50 72L53 62" fill="#4c342a" stroke="#2d211d" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M28 54C17 55 16 47 21 38C27 30 39 35 46 34C53 32 58 27 67 30C78 33 77 42 81 46L90 52L97 57L94 64L83 66L75 61L69 60L61 66L51 66L43 62L35 64L23 62Z" fill={`url(#${coat})`} stroke="#33241f" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M32 59C31 66 25 70 20 73L12 83L6 84L8 79L15 68L20 60L21 52M68 59C69 66 67 73 72 78L79 90L74 92L69 86L61 77L59 66" fill={`url(#${coat})`} stroke="#3c2a22" strokeWidth="1.7" strokeLinejoin="round"/>
    <path d="M7 82L14 81L12 85L6 86ZM74 90L79 88L82 92L75 94Z" fill="#241b18"/>
    <path d="M26 40Q35 36 46 40M54 41Q58 34 67 35M69 46Q73 50 73 57M33 53Q40 56 50 56" stroke="#c08960" strokeWidth="1.8" strokeLinecap="round" opacity=".65"/>
    <path d="M80 46Q85 43 89 34Q91 43 86 49M77 45C68 43 63 39 63 34C58 42 65 48 74 50" fill={`url(#${horn})`} stroke="#584739" strokeWidth="1.15" strokeLinejoin="round"/>
    <path d="M78 51L82 50M89 59L93 58" stroke="#28201e" strokeWidth="2" strokeLinecap="round"/>
    <path d="M84 63Q91 63 96 61" stroke="#b58168" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>;
}
export function EggIcon() { return <svg {...svg}>
  <path d="M50 14C67 14 78 43 78 59a28 28 0 0 1-56 0c0-16 12-45 28-45Z" fill="#ffedcb" stroke="#a67752" strokeWidth="3"/>
  <path d="M38 32Q30 43 30 54" stroke="#fff8ec" strokeWidth="6" strokeLinecap="round"/>
</svg>; }
function EggImpact() { return <svg {...svg}>
  <path d="M45 32L52 24L58 34L72 30L71 42L90 46L76 53L82 67L66 63L59 82L54 70L43 75L41 65L24 71L29 58L12 51L28 46L24 35L38 41Z" fill="#faeac8" stroke="#c5a982" strokeWidth="2"/>
  <ellipse cx="53" cy="50" rx="14" ry="12" fill="#f7ba39" stroke="#df9127" strokeWidth="2"/><path d="M48 45Q52 41 56 45" stroke="#ffe8a5" strokeWidth="3" strokeLinecap="round"/>
  <path d="M10 31L20 34L14 39ZM80 21L90 25L85 33ZM83 77L92 78L89 85Z" fill="#ebbe85"/>
</svg>; }
function Turd() { return <svg {...svg}>
  <path d="M25 70Q21 58 36 54Q30 43 44 40Q40 30 57 28Q68 31 65 43Q81 45 75 57Q84 60 80 71Q72 83 47 82Q26 79 25 70Z" fill="#a7623b" stroke="#5b3428" strokeWidth="4"/>
  <path d="M38 57Q50 64 68 58M45 43Q55 50 65 45" stroke="#e5a466" strokeWidth="3" strokeLinecap="round"/>
  <g className="reaction-steam" stroke="#ffdfa7" strokeWidth="3" strokeLinecap="round">
    <path d="M38 37Q30 28 38 23Q44 19 39 13"/><path d="M52 28Q45 20 52 15Q58 10 53 5"/><path d="M67 35Q62 29 68 25Q74 19 71 14"/>
  </g>
</svg>; }
function Trident() { return <svg viewBox="0 0 100 50" fill="none" aria-hidden="true">
  <path d="M8 25H91M52 25Q62 25 64 11H90M52 25Q62 25 64 39H90" stroke="#643c23" strokeWidth="8" strokeLinecap="round"/>
  <path d="M8 25H91M52 25Q62 25 64 11H90M52 25Q62 25 64 39H90" stroke="#edbb59" strokeWidth="5" strokeLinecap="round"/>
  <path d="M86 5L98 11L86 17ZM86 19L100 25L86 31ZM86 33L98 39L86 45Z" fill="#ffe1a0" stroke="#a2703f" strokeWidth="1"/>
</svg>; }
function Water() {
  const clip = useId();
  return <svg {...svg}>
    <defs><clipPath id={clip}><circle cx="50" cy="51" r="34" /></clipPath></defs>
    <g clipPath={`url(#${clip})`}>
      <g className="reaction-water-level">
        <path d="M6 30Q20 20 35 28T61 28T94 26V106H6Z" fill="#228ab9" fillOpacity=".9"/>
        <path d="M6 30Q20 20 35 28T61 28T94 26" stroke="#a3f1fd" strokeWidth="3"/>
        <g fill="none" stroke="#b1f7fc" strokeWidth="1.5">
          <circle cx="31" cy="54" r="3"/><circle cx="55" cy="44" r="4"/><circle cx="66" cy="62" r="3"/><circle cx="45" cy="68" r="3"/><circle cx="73" cy="39" r="2"/>
        </g>
      </g>
    </g>
    <path className="reaction-water-drops" d="M20 33L10 27M78 33L88 25M14 52L5 56M85 51L97 55M26 25L21 17M69 21L72 13" stroke="#95efff" strokeWidth="4" strokeLinecap="round"/>
  </svg>;
}
const caption = (text: string) => <b className="directed-reaction-caption">{text}</b>;
export function BlufferAnimation() { return <>
  <div className="directed-flight bull-flight"><BullIcon /></div>
  <div className="reaction-at-target directed-impact"><Turd /></div>{caption('BLUFFER')}
</>; }
export function EggAnimation() { return <>
  <div className="directed-flight egg-flight"><EggIcon /></div>
  <div className="reaction-at-target directed-impact"><EggImpact /></div>
</>; }
export function RiverSplashAnimation() { return <>
  <div className="directed-flight trident-flight"><Trident /></div>
  <div className="reaction-at-target directed-impact"><Water /></div>{caption('BAD BEAT')}
</>; }
