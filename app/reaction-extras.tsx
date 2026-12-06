import { useId } from 'react';
const svg = { viewBox: '0 0 100 100', fill: 'none', 'aria-hidden': true as const };
export function BullIcon() { return <svg {...svg}>
  <path d="M23 46Q12 21 8 29Q5 42 18 54M70 34Q83 17 86 22Q88 36 79 43" fill="#f5dba0" stroke="#794e35" strokeWidth="3" />
  <path d="M11 61Q3 53 7 48M28 68L23 85H17L21 64M46 71L49 86H55L54 65" stroke="#85452d" strokeWidth="6" strokeLinecap="round"/>
  <path d="M13 56Q13 36 37 36Q51 36 56 42Q66 30 78 39Q89 44 89 61Q89 75 73 74Q61 72 56 66Q37 77 20 67Z" fill="#b46841" stroke="#563128" strokeWidth="3" />
  <path d="M16 54Q25 41 48 45" stroke="#ea9d61" strokeWidth="4" strokeLinecap="round"/>
  <path d="M62 45L59 30L70 42L76 43" fill="#f6dda6" stroke="#79533d" strokeWidth="2"/>
  <path d="M70 52L78 49" stroke="#40261f" strokeWidth="4" strokeLinecap="round"/>
  <ellipse cx="82" cy="63" rx="12" ry="8" fill="#e8a778"/><circle cx="85" cy="61" r="2" fill="#693e2d"/>
  <path d="M91 64a5 5 0 1 1-6 6" stroke="#ffd384" strokeWidth="2" />
</svg>; }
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
  <div className="reaction-at-target directed-impact"><Turd /></div>{caption('BULLSHIT BLUFFER')}
</>; }
export function EggAnimation() { return <>
  <div className="directed-flight egg-flight"><EggIcon /></div>
  <div className="reaction-at-target directed-impact"><EggImpact /></div>{caption('SPLAT!')}
</>; }
export function RiverSplashAnimation() { return <>
  <div className="directed-flight trident-flight"><Trident /></div>
  <div className="reaction-at-target directed-impact"><Water /></div>{caption('BAD BEAT')}
</>; }
