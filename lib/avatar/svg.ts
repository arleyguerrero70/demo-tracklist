import type { HeroColors } from './look'
import type { AvatarLook } from './previews'
import type { Hero } from './settings'

// Draws the hero as SVG markup. Every value interpolated below comes from our own
// fixed colour tables and enums (never from user text), so the markup is safe to inject.
const O = '#1b1b2b'

const limb = (d: string, w: number, c: string) =>
  `<path d="${d}" stroke="${O}" stroke-width="${w + 7}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`

const spark = (x: number, y: number, s = 1) =>
  `<path class="anim-twinkle" d="M${x} ${y - 9 * s} l${3 * s} ${7 * s} l${7 * s} ${2 * s} l${-7 * s} ${3 * s} l${-3 * s} ${7 * s} l${-3 * s} ${-7 * s} l${-7 * s} ${-3 * s} l${7 * s} ${-2 * s}Z" fill="#fff" stroke="#6ec6e8" stroke-width="2"/>`

const fly = (x: number, y: number, r: number, i = 0) =>
  `<g class="anim-fly anim-d${i}"><g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="-4" cy="-4" rx="5" ry="3" fill="#fff" stroke="${O}" stroke-width="1.5"/><ellipse cx="4" cy="-4" rx="5" ry="3" fill="#fff" stroke="${O}" stroke-width="1.5"/><ellipse cx="0" cy="1" rx="3.5" ry="4.5" fill="${O}"/></g></g>`

const glass = (cy: number) =>
  `<circle cx="76" cy="${cy}" r="18" fill="#fff" fill-opacity=".3" stroke="${O}" stroke-width="3.5"/><circle cx="124" cy="${cy}" r="18" fill="#fff" fill-opacity=".3" stroke="${O}" stroke-width="3.5"/><path d="M94 ${cy} H106 M58 ${cy - 2} L48 ${cy - 6} M142 ${cy - 2} L152 ${cy - 6}" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`

function body(c: HeroColors, look: AvatarLook): string {
  const tw = { debil: 13, normal: 17, musculoso: 30 }[look.body]
  const strong = look.body === 'musculoso'
  let g = ''
  g += `<path d="M${100 - tw - 4} 152 L${100 + tw + 4} 152 L${100 + tw + 32} 232 L${100 - tw - 32} 232Z" fill="${c.cape}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`
  g += limb('M92 205 L90 236', strong ? 8 : 6, c.leg) + limb('M108 205 L110 236', strong ? 8 : 6, c.leg)
  g += `<ellipse cx="87" cy="240" rx="11" ry="6" fill="${c.trim}" stroke="${O}" stroke-width="3.5"/><ellipse cx="113" cy="240" rx="11" ry="6" fill="${c.trim}" stroke="${O}" stroke-width="3.5"/>`
  g += `<path d="M${100 - tw} 150 L${100 + tw} 150 L${100 + tw - 6} 208 L${100 - tw + 6} 208Z" fill="${c.suit}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`
  g += `<rect x="${100 - tw + 4}" y="197" width="${2 * tw - 8}" height="8" fill="${c.trim}" stroke="${O}" stroke-width="2.5"/>`
  g += `<path d="M103 160 L94 177 L101 177 L97 193 L108 172 L101 172Z" fill="#ffd23f" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`
  for (const k of [-1, 1]) {
    const sx = 100 + k * tw
    if (strong) {
      g += limb(`M${sx} 158 L${sx + k * 26} 170 L${sx + k * 28} 142`, 13, c.suit)
      g += `<circle cx="${sx + k * 24}" cy="166" r="13" fill="${c.suit}" stroke="${O}" stroke-width="4"/><circle cx="${sx + k * 28}" cy="136" r="9" fill="${c.skin}" stroke="${O}" stroke-width="4"/>`
    } else if (look.body === 'debil') {
      g += limb(`M${sx} 156 L${sx + k * 6} 198`, 4, c.skin)
      g += `<circle cx="${sx + k * 6}" cy="202" r="6" fill="${c.skin}" stroke="${O}" stroke-width="3.5"/>`
    } else {
      g += limb(`M${sx} 156 L${sx + k * 16} 190`, 6, c.skin)
      g += `<circle cx="${sx + k * 17}" cy="194" r="7" fill="${c.skin}" stroke="${O}" stroke-width="3.5"/>`
    }
  }
  return g
}

function head(hero: Hero, c: HeroColors, look: AvatarLook): string {
  const fem = hero === 'femenino'
  const strong = look.body === 'musculoso'
  const asleep = look.face === 'dormido'
  const messy = !asleep && look.hair === 'despeinado'
  const pony = (m: boolean) =>
    fem
      ? `<path d="M138 56 Q${m ? 190 : 184} ${m ? 50 : 60} 172 ${m ? 124 : 118} Q166 96 150 90Z" fill="${c.hair}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>` +
        (m ? `<path d="M160 70 Q176 66 178 54" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : '')
      : ''
  const lash = (cx: number, cy: number) =>
    fem ? `<path d="M${cx + (cx < 100 ? -12 : 12)} ${cy - 2} l${cx < 100 ? -6 : 6} -4" stroke="${O}" stroke-width="3" stroke-linecap="round"/>` : ''
  let g = ''

  if (asleep) {
    g += pony(false)
    g += `<ellipse cx="100" cy="80" rx="64" ry="56" fill="${c.hood}" stroke="${O}" stroke-width="4.5"/><path d="M84 30 L100 8 L116 30Z" fill="${c.hood}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`
    g += `<ellipse cx="100" cy="92" rx="50" ry="40" fill="${c.skin}" stroke="${O}" stroke-width="4"/><rect x="48" y="46" width="104" height="18" rx="9" fill="${c.mask}" stroke="${O}" stroke-width="3.5"/>`
    g += `<path d="M60 84 Q76 99 92 84 M108 84 Q124 99 140 84" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
    if (fem) g += `<path d="M58 84 l-7 -4 M58 88 l-8 2 M142 84 l7 -4 M142 88 l8 2" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`
    g += `<ellipse cx="100" cy="116" rx="5" ry="4" fill="#c0504d" stroke="${O}" stroke-width="2.5"/>`
    g += `<text x="152" y="34" font-size="20" fill="#5b6b8c" font-family="sans-serif" font-weight="500">Z</text><text x="166" y="20" font-size="14" fill="#5b6b8c" font-family="sans-serif" font-weight="500">z</text>`
    return g
  }

  if (messy) {
    const sleepy = look.face === 'somnoliento'
    g += pony(true)
    g += `<circle cx="49" cy="98" r="10" fill="${c.skin}" stroke="${O}" stroke-width="3.5"/><circle cx="151" cy="98" r="10" fill="${c.skin}" stroke="${O}" stroke-width="3.5"/><ellipse cx="100" cy="92" rx="50" ry="40" fill="${c.skin}" stroke="${O}" stroke-width="4"/>`
    g += `<path d="M92 14 Q84 -6 104 -10 Q98 4 112 12Z M120 10 Q132 -4 144 4 Q132 8 134 20Z" fill="${c.hair}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`
    g += `<path d="M46 76 Q34 40 60 26 Q70 6 98 12 Q124 2 142 24 Q168 36 154 78 L146 62 L138 74 L126 58 L116 72 L104 56 L92 72 L80 58 L68 72 L58 62Z" fill="${c.hair}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`
    g += `<path d="M70 28 Q84 20 96 26 M112 22 Q126 20 136 30 M60 46 Q64 36 74 34 M142 48 Q146 38 140 34" stroke="${c.hairHighlight}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M54 34 Q40 28 40 16 M150 34 Q164 28 162 14" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    g += `<g transform="rotate(-7 100 40)"><rect x="52" y="32" width="96" height="16" rx="8" fill="${c.mask}" stroke="${O}" stroke-width="3.5"/></g>`
    for (const cx of [74, 126]) {
      const cy = 94
      if (sleepy) {
        g += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="10" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="${cx}" cy="${cy + 2}" r="5.5" fill="${O}"/><path d="M${cx - 12} ${cy} A12 10 0 0 1 ${cx + 12} ${cy}Z" fill="${c.skin}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M${cx - 13} ${cy + 14} Q${cx} ${cy + 20} ${cx + 13} ${cy + 14}" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/>`
      } else {
        g += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="14" fill="#fff" stroke="${O}" stroke-width="3.5"/><circle cx="${cx + 1}" cy="${cy + 2}" r="6" fill="${O}"/><circle cx="${cx + 3}" cy="${cy - 1}" r="2" fill="#fff"/>`
      }
      g += lash(cx, cy)
    }
    g += sleepy
      ? `<path d="M58 80 L90 84 M142 80 L110 84" stroke="${O}" stroke-width="5.5" stroke-linecap="round"/>`
      : `<path d="M60 78 Q74 70 90 76 M140 78 Q126 70 110 76" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    g += `<path d="M96 106 q4 4 8 0" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    g += strong
      ? `<path d="M84 114 Q100 132 116 114Z" fill="#fff" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`
      : sleepy
        ? `<path d="M86 122 Q100 117 114 122" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`
        : `<path d="M88 118 Q100 128 112 118" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    if (look.eyeGunk) g += `<circle cx="58" cy="106" r="3.5" fill="#e8d56a" stroke="${O}" stroke-width="1.5"/><circle cx="142" cy="106" r="3.5" fill="#e8d56a" stroke="${O}" stroke-width="1.5"/>`
    if (look.breath === 'mala') g += `<path class="anim-wave" d="M124 132 q8 -6 0 -12 q-8 -6 0 -12 M134 134 q9 -6 0 -13 q-9 -6 0 -13 M144 130 q8 -5 0 -11" stroke="#7cb342" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    if (look.flies) g += fly(34, 50, -20, 0) + fly(168, 36, 15, 1) + fly(160, 150, -10, 2) + `<path d="M34 58 q-8 10 4 18 M168 44 q10 8 0 16" stroke="#8a8a8a" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>`
    if (look.glasses) g += glass(94)
    return g
  }

  g += pony(false)
  g += `<ellipse cx="100" cy="80" rx="64" ry="56" fill="${c.hood}" stroke="${O}" stroke-width="4.5"/><path d="M84 30 L100 8 L116 30Z" fill="${c.hood}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="100" cy="92" rx="50" ry="40" fill="${c.skin}" stroke="${O}" stroke-width="4"/>`
  g += `<rect x="50" y="68" width="100" height="28" rx="14" fill="${c.mask}" stroke="${O}" stroke-width="3.5"/>`
  g +=
    look.face === 'despierto'
      ? `<path d="M60 74 L93 80 L91 91 L63 88Z M140 74 L107 80 L109 91 L137 88Z" fill="#fff"/><circle class="anim-blink" cx="79" cy="84" r="3.2" fill="${O}"/><circle class="anim-blink" cx="121" cy="84" r="3.2" fill="${O}"/>`
      : `<path d="M62 82 L92 84 L90 90 L64 88Z M138 82 L108 84 L110 90 L136 88Z" fill="#fff"/>`
  if (fem) g += `<path d="M52 72 l-8 -6 M52 80 l-9 -1 M148 72 l8 -6 M148 80 l9 -1" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`
  g += strong
    ? `<path d="M84 110 Q100 128 116 110Z" fill="#fff" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`
    : `<path d="M88 112 Q100 124 112 112" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
  if (look.shine) g += `<path d="M56 58 Q70 38 92 34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>` + spark(158, 98) + spark(42, 44, 0.8) + spark(160, 30, 0.7)
  if (look.glasses) g += glass(84)
  return g
}

// Inner markup, to be placed inside an <svg viewBox="0 0 200 250">.
export function heroMarkup(hero: Hero, colors: HeroColors, look: AvatarLook): string {
  return body(colors, look) + head(hero, colors, look)
}

// Only the head, for the sleeping scene (the body stays under the blanket).
export function headMarkup(hero: Hero, colors: HeroColors, look: AvatarLook): string {
  return head(hero, colors, look)
}
