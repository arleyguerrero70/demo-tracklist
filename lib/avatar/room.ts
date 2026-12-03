import type { AvatarState } from './state'

// The bedroom, drawn as SVG markup for a 400×300 viewBox. Only fixed colours and enums
// are interpolated, never user text, so the markup is safe to inject.
const O = '#1b1b2b'
const stroke = `stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`
const R = (x: number, y: number, w: number, h: number, fill: string, rx = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${stroke}/>`
const P = (d: string, fill: string) => `<path d="${d}" fill="${fill}" ${stroke}/>`
const L = (d: string) => `<path d="${d}" fill="none" ${stroke}/>`

export type RoomOptions = {
  bed: AvatarState['bed']
  room: AvatarState['room']
  // Markup drawn on the bed between the pillow and the blanket (the sleeping head).
  sleeper?: string
}

function decor(tidy: boolean): string {
  let g = ''
  // window and curtains
  g += R(250, 40, 90, 80, '#e8f4fb') + L('M295 40 V120 M250 80 H340')
  g += `<g class="anim-sway">`
  g += tidy
    ? P('M240 36 Q252 80 244 126 L262 126 Q262 80 262 36Z', '#f08aa8') + P('M350 36 Q338 80 346 126 L328 126 Q328 80 328 36Z', '#f08aa8')
    : P('M240 36 Q258 70 238 110 L256 128 Q272 80 262 36Z', '#f08aa8') + P('M350 36 Q330 60 348 100 L330 124 Q320 70 328 36Z', '#f08aa8')
  g += '</g>'
  // picture
  g += tidy
    ? R(120, 48, 56, 42, '#f3d27a') + L('M126 82 L142 66 L152 76 L162 62 L170 82')
    : `<g transform="rotate(-14 148 69)">${R(120, 48, 56, 42, '#f3d27a')}${L('M126 82 L142 66 L152 76 L162 62 L170 82')}</g>`
  // shelf with books
  g += R(20, 110, 80, 7, '#a9764a')
  g += tidy
    ? R(28, 84, 12, 26, '#e0645a') + R(41, 80, 12, 30, '#4c7fd6') + R(54, 86, 12, 24, '#6bbf6a') + `<circle cx="82" cy="100" r="9" fill="#6bbf6a" ${stroke}/>` + R(76, 100, 12, 10, '#c97b4a')
    : R(28, 98, 28, 12, '#e0645a') + `<g transform="rotate(-25 70 106)">${R(62, 80, 12, 30, '#4c7fd6')}</g>` + R(84, 100, 14, 10, '#6bbf6a')
  return g
}

function floorStuff(tidy: boolean): string {
  let g = ''
  // rug
  g += tidy
    ? `<ellipse cx="200" cy="268" rx="70" ry="14" fill="#cf6f8a" ${stroke}/>`
    : `<g transform="rotate(-8 230 270)"><ellipse cx="240" cy="270" rx="70" ry="14" fill="#cf6f8a" ${stroke}/></g>`
  // laundry basket
  g += R(332, 238, 40, 40, '#e8d9b8', 6) + (tidy ? '' : P('M336 238 q10 -16 22 -6 q8 -12 14 6Z', '#f2f2f2'))
  if (tidy) {
    g += `<ellipse cx="150" cy="286" rx="9" ry="5" fill="#8a5a3a" ${stroke}/><ellipse cx="170" cy="286" rx="9" ry="5" fill="#8a5a3a" ${stroke}/>`
  } else {
    g += P('M160 262 l14 -8 l12 8 l-6 10 l-18 0Z', '#4c7fd6')
    g += `<ellipse cx="250" cy="288" rx="8" ry="4" fill="#fff" ${stroke}/><ellipse cx="268" cy="292" rx="8" ry="4" fill="#f2c14e" ${stroke}/>`
    g += `<g transform="rotate(30 130 284)"><ellipse cx="130" cy="284" rx="10" ry="5" fill="#8a5a3a" ${stroke}/></g><ellipse cx="300" cy="282" rx="10" ry="5" fill="#8a5a3a" ${stroke}/>`
    g += `<circle cx="206" cy="284" r="7" fill="#fff" ${stroke}/><circle cx="222" cy="290" r="6" fill="#fff" ${stroke}/>`
    g += P('M96 280 l22 -4 l4 12 l-22 4Z', '#fff7d6')
  }
  return g
}

function bed(made: boolean, sleeper: string): string {
  let g = ''
  // frame, legs, headboard
  g += R(28, 150, 14, 120, '#8a5a3a', 4)
  g += R(30, 214, 168, 26, '#a9764a', 4) + R(34, 240, 10, 30, '#8a5a3a', 3) + R(186, 240, 10, 30, '#8a5a3a', 3)
  g += R(36, 196, 160, 20, '#f2f2f2', 8)
  // pillow, then whatever sleeps on it, then the blanket on top
  g += `<g id="pillow">${made ? R(44, 176, 44, 22, '#fff', 9) : `<g transform="rotate(-12 66 186)">${R(44, 176, 44, 22, '#fff', 9)}</g>`}</g>`
  g += sleeper
  g += `<g id="blanket">${
    made
      ? R(84, 186, 114, 14, '#4c7fd6', 7) + L('M96 192 H190')
      : P('M80 190 q14 -12 30 -2 q16 -12 34 0 q22 -8 40 6 l6 22 l-10 16 l-6 -12 l-96 0Z', '#4c7fd6') + L('M120 188 q4 8 0 14')
  }</g>`
  return g
}

export function roomMarkup({ bed: bedState, room, sleeper = '' }: RoomOptions): string {
  const tidy = room === 'ordenado'
  return (
    `<rect x="0" y="0" width="400" height="300" fill="#bcd9ea"/><rect x="0" y="236" width="400" height="64" fill="#d9a86c"/>` +
    decor(tidy) +
    floorStuff(tidy) +
    bed(bedState === 'tendida', sleeper)
  )
}
