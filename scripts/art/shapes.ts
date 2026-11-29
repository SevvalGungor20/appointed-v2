/**
 * Ürün çizimleri. Hiçbir görsel dışarıdan alınmaz; hepsi bu dosyadaki şekillerden SVG olarak üretilir.
 * Her şekil (0,0) merkezlidir ve yaklaşık 480x620 alana sığar; yerini ve boyutunu çağıran belirler.
 */
export interface ArtOptions {
  /** Ana renk, "#rrggbb" */
  color: string
  /** Kapaktaki yaldız yazı, ör. "2027" */
  label?: string
}
type Shape = (options: ArtOptions) => string

const GOLD = '#b8965a'
const PAPER = '#fbf9f4'
const RULE = '#cfc9bf'
const INK = '#4a4440'

/** Bütün çizimlerin ortak desenleri: kumaş dokusu, ışık ve gölge */
export const DEFS = `<defs>
<pattern id="w" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1h6M0 4h6" stroke="#fff" stroke-opacity=".1"/><path d="M1 0v6M4 0v6" stroke="#000" stroke-opacity=".12"/></pattern>
<linearGradient id="h"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".07" stop-color="#fff" stop-opacity=".12"/><stop offset=".16" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
<linearGradient id="m"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity=".45"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
<linearGradient id="v" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
<filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter>
</defs>`

const box = (x: number, y: number, w: number, h: number, fill: string, r = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`
const shadow = (x: number, y: number, w: number, h: number, r = 8) =>
  box(x + 6, y + 20, w - 4, h, '#2a211b', r, 'opacity=".3" filter="url(#b)"')
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const lines = (x: number, y: number, w: number, count: number, gap: number, color = RULE) =>
  `<path d="${range(count).map((i) => `M${x} ${y + i * gap}h${w}`).join('')}" stroke="${color}" fill="none"/>`
const text = (x: number, y: number, size: number, value: string, fill: string, spacing = 3) =>
  `<text x="${x}" y="${y}" font-size="${size}" letter-spacing="${spacing}" text-anchor="middle" font-family="Georgia,serif" fill="${fill}">${value}</text>`

/** Koyu kapakta altın, açık kapakta kahve yaldız */
function foil(color: string): string {
  const [r = 0, g = 0, b = 0] = color.match(/[\da-f]{2}/gi)?.map((v) => parseInt(v, 16)) ?? []
  return r * 0.3 + g * 0.59 + b * 0.11 > 125 ? '#5f4523' : '#d9bd86'
}

/** Kumaş kaplı yüzey */
const cloth = (x: number, y: number, w: number, h: number, color: string, r = 7) =>
  box(x, y, w, h, color, r) + box(x, y, w, h, 'url(#w)', r) + box(x, y, w, h, 'url(#h)', r)

/** Kapağın ortasındaki yaldız: iki ince çizgi arasında kısa yazı */
function stamp(x: number, y: number, color: string, label = 'NOTES') {
  const ink = foil(color)
  return `<path d="M${x - 44} ${y - 28}h88M${x - 44} ${y + 14}h88" stroke="${ink}" stroke-width="1.5"/>${text(x, y, 22, label, ink)}`
}

function wire(x: number, top: number, bottom: number, horizontal = false) {
  const count = Math.round((bottom - top) / 23)
  const step = (bottom - top) / count
  const loops = range(count).map((i) => {
    const at = top + step * (i + 0.5)
    return horizontal
      ? `<path d="M${at - 4} ${x + 16}V${x - 12}a4 6 0 0 1 8 0V${x + 16}"/>`
      : `<path d="M${x + 16} ${at - 4}H${x - 12}a6 4 0 0 0 0 8H${x + 16}"/>`
  }).join('')
  return `<g fill="none" stroke="#7d6238" stroke-width="4">${loops}</g><g fill="none" stroke="#d3b271" stroke-width="1.6">${loops}</g>`
}

const notebook: Shape = ({ color, label }) =>
  shadow(-205, -280, 420, 560) + box(-198, -274, 416, 556, PAPER, 6, `stroke="${RULE}"`)
  + cloth(-210, -282, 420, 560, color) + stamp(0, -170, color, label) + wire(-210, -270, 266)

const wideNotebook: Shape = ({ color, label }) =>
  shadow(-275, -205, 550, 410) + box(-268, -199, 546, 406, PAPER, 6, `stroke="${RULE}"`)
  + cloth(-280, -207, 550, 410, color) + stamp(0, -100, color, label) + wire(-207, -268, 258, true)

const journal: Shape = ({ color, label }) =>
  shadow(-205, -290, 410, 580) + `<path d="M120 270l-6 76 14-12 14 12 2-76z" fill="${GOLD}"/>`
  + box(-196, -284, 404, 580, PAPER, 4, `stroke="${RULE}"`) + cloth(-205, -290, 410, 580, color, 4)
  + box(-178, -290, 5, 580, '#000', 0, 'opacity=".25"') + stamp(14, -150, color, label)

const softcover: Shape = ({ color, label }) =>
  shadow(-190, -260, 380, 520) + box(-190, -260, 380, 520, color, 10) + box(-190, -260, 380, 520, 'url(#h)', 10)
  + box(-190, -260, 58, 520, '#000', 6, 'opacity=".16"') + box(-70, -150, 200, 86, PAPER, 3) + text(30, -100, 20, label ?? 'NOTES', INK)

const binder: Shape = ({ color, label }) =>
  shadow(-210, -285, 420, 570) + cloth(-210, -285, 420, 570, color, 14) + box(196, -40, 44, 70, color, 8)
  + box(196, -40, 44, 70, 'url(#v)', 8) + `<circle cx="222" cy="-5" r="8" fill="${GOLD}"/>` + stamp(0, -160, color, label)

function pad(ruling: (x: number, y: number, w: number, h: number) => string, title: string): Shape {
  return ({ color }) =>
    shadow(-195, -270, 390, 540) + box(-187, -262, 390, 540, '#e8e3d9', 3) + box(-191, -266, 390, 540, '#f1ede5', 3)
    + box(-195, -270, 390, 540, PAPER, 3, `stroke="${RULE}"`) + box(-195, -270, 390, 38, color, 3) + box(-195, -270, 390, 38, 'url(#w)', 3)
    + text(0, -190, 22, title, INK) + ruling(-160, -150, 320, 390)
}

const checks = (x: number, y: number, w: number, h: number) =>
  range(Math.floor(h / 36)).map((i) => box(x, y + i * 36, 14, 14, 'none', 2, `stroke="${INK}" stroke-opacity=".5"`)).join('')
  + lines(x + 28, y + 16, w - 28, Math.floor(h / 36), 36)
const days = (x: number, y: number, w: number, h: number) =>
  range(6).map((i) => {
    const [column, row] = [i % 2, Math.floor(i / 2)]
    const cell = { x: x + column * (w / 2 + 6), y: y + row * (h / 3), w: w / 2 - 6, h: h / 3 - 12 }
    return box(cell.x, cell.y, cell.w, cell.h, 'none', 0, `stroke="${RULE}"`)
      + `<text x="${cell.x + 10}" y="${cell.y + 20}" font-size="12" letter-spacing="2" font-family="Georgia,serif" fill="${INK}">${['MON', 'TUE', 'WED', 'THU', 'FRI', 'S/S'][i]}</text>`
  }).join('')
const dots = (x: number, y: number, w: number, h: number) =>
  range(Math.floor(h / 26)).map((row) => range(Math.floor(w / 26)).map((column) =>
    `<circle cx="${x + 10 + column * 26}" cy="${y + 10 + row * 26}" r="1.4" fill="#a59d90"/>`).join('')).join('')
const grid = (x: number, y: number, w: number, h: number) =>
  `<path d="${range(Math.floor(w / 20) + 1).map((i) => `M${x + i * 20} ${y}v${h}`).join('')}${range(Math.floor(h / 20) + 1).map((i) => `M${x} ${y + i * 20}h${w}`).join('')}" stroke="${RULE}" stroke-width=".8" fill="none"/>`
const ruled = (x: number, y: number, w: number, h: number) => lines(x, y + 12, w, Math.floor(h / 26), 26)
const month = (x: number, y: number, w: number, h: number) => {
  const [cw, ch] = [w / 7, h / 5]
  return `<path d="${range(8).map((i) => `M${x + i * cw} ${y}v${h}`).join('')}${range(6).map((i) => `M${x} ${y + i * ch}h${w}`).join('')}" stroke="${RULE}" fill="none"/>`
    + range(31).map((i) => `<text x="${x + ((i + 2) % 7) * cw + 4}" y="${y + Math.floor((i + 2) / 7) * ch + 13}" font-size="10" font-family="Georgia,serif" fill="${INK}">${i + 1}</text>`).join('')
}
const habits = (x: number, y: number, w: number, h: number) =>
  range(Math.floor(h / 42)).map((row) => lines(x, y + 22 + row * 42, 90, 1, 1) + range(8).map((i) =>
    `<circle cx="${x + 112 + i * ((w - 120) / 7)}" cy="${y + 16 + row * 42}" r="8" fill="none" stroke="${INK}" stroke-opacity=".45"/>`).join('')).join('')
const hours = (x: number, y: number, w: number, h: number) =>
  range(Math.floor(h / 30)).map((i) => `<text x="${x}" y="${y + 16 + i * 30}" font-size="11" font-family="Georgia,serif" fill="${INK}">${((i + 6) % 12) + 1}</text>`).join('')
  + lines(x + 22, y + 18, w - 22, Math.floor(h / 30), 30)

export const PAGES = { lined: ruled, grid, dots, blank: () => '', daily: hours, weekly: days, monthly: month, tasks: checks, habits }
export type PageKind = keyof typeof PAGES

/** Açık defter: iki sayfa ve ortada spiral ya da dikiş */
export function spread(kind: PageKind, color: string, wired: boolean): string {
  const other: PageKind = kind === 'weekly' || kind === 'daily' ? 'tasks' : kind === 'monthly' ? 'lined' : kind
  const page = (x: number, k: PageKind) => box(x, -215, 322, 430, PAPER, 3) + PAGES[k](x + 26, -170, 270, 350)
  return shadow(-335, -225, 670, 450) + cloth(-335, -225, 670, 450, color, 6) + page(-325, kind) + page(3, other)
    + (wired
      ? wire(0, -205, 205).replaceAll('H-12', 'H-14')
      : `<path d="M0-215v430" stroke="#000" stroke-opacity=".22" stroke-width="2"/>` + box(-34, -215, 68, 430, 'url(#m)', 0, 'opacity=".16"'))
}

const wallCalendar: Shape = ({ color }) =>
  shadow(-210, -270, 420, 540) + box(-210, -270, 420, 540, PAPER, 3, `stroke="${RULE}"`) + box(-210, -270, 420, 190, color)
  + box(-210, -270, 420, 190, 'url(#v)') + `<path d="M-210-80V-150q90-60 190-16t230-34v120z" fill="#fff" opacity=".22"/><circle cx="110" cy="-205" r="26" fill="#fff" opacity=".3"/>`
  + text(0, -38, 24, 'JANUARY', INK) + month(-180, -16, 360, 250) + wire(-270, -200, 200, true)
const sheetCalendar: Shape = ({ color }) =>
  shadow(-290, -220, 580, 440) + box(-290, -220, 580, 440, PAPER, 2, `stroke="${RULE}"`) + box(-290, -220, 580, 44, color)
  + text(0, -191, 20, 'YEAR AT A GLANCE', foil(color))
  + range(12).map((i) => month(-270 + (i % 4) * 138, -158 + Math.floor(i / 4) * 122, 122, 92).replace(/<text.*$/s, '')).join('')
const deskCalendar: Shape = ({ color }) =>
  shadow(-170, -190, 340, 400) + box(-170, -200, 340, 330, PAPER, 4, `stroke="${RULE}"`) + box(-170, -200, 340, 60, color, 4)
  + text(0, -161, 24, 'JANUARY', foil(color)) + month(-146, -118, 292, 220)
  + `<path d="M-215 130h430l26 56h-482z" fill="#cbb394"/><path d="M-241 186h482v14h-482z" fill="#a88d6b"/>`

const barrel = (x: number, y: number, w: number, h: number, color: string, r = 0) => box(x, y, w, h, color, r) + box(x, y, w, h, 'url(#m)', r)
const stick = (body: string) => shadow(-14, -270, 28, 540, 14) + body

const pen: Shape = ({ color }) =>
  stick(barrel(-15, -270, 30, 250, color, 10) + barrel(-15, -22, 30, 220, color, 3) + barrel(-15, -30, 30, 9, GOLD)
    + barrel(10, -250, 7, 150, GOLD, 3) + `<path d="M-13 198h26l-9 58h-8z" fill="${GOLD}"/><path d="M-13 198h26l-9 58h-8z" fill="url(#m)"/><path d="M-2 256h4l-1 16h-2z" fill="#444"/>`)
const capPen: Shape = ({ color }) =>
  stick(barrel(-16, -270, 32, 210, color, 5) + barrel(-16, -278, 32, 14, '#2b2928', 4) + barrel(12, -262, 7, 130, color, 3)
    + barrel(-14, -58, 28, 268, PAPER, 2) + box(-14, 0, 28, 120, color, 0, 'opacity=".85"')
    + `<path d="M-12 210h24l-7 40h-10z" fill="#d8d3ca"/><path d="M-3 250h6l-2 24h-2z" fill="${color}"/>`)
const highlighter: Shape = ({ color }) =>
  stick(barrel(-24, -260, 48, 190, color, 8) + barrel(-22, -68, 44, 270, '#f4f1ea', 4) + box(-22, -20, 44, 150, color, 0, 'opacity=".55"')
    + `<path d="M-18 202h36l-8 34h-20z" fill="#dcd6cb"/><path d="M-10 236h20l-4 28-14 6z" fill="${color}"/>`)
const pencil: Shape = ({ color }) =>
  stick(barrel(-13, -270, 26, 34, '#d99a92', 5) + barrel(-14, -238, 28, 40, GOLD) + barrel(-13, -198, 26, 390, color)
    + `<path d="M-13 192h26L3 252h-6z" fill="#e3c59c"/><path d="M-4 236h8l-4 26z" fill="#33302e"/>`)
const fountainPen: Shape = ({ color }) =>
  stick(barrel(-19, -280, 38, 230, color, 17) + barrel(-20, -62, 40, 14, GOLD) + barrel(15, -250, 8, 150, GOLD, 4)
    + barrel(-16, -48, 32, 210, color, 4) + barrel(-12, 162, 24, 40, '#2b2928')
    + `<path d="M-12 202h24q-2 40-12 72q-10-32-12-72z" fill="${GOLD}"/><path d="M0 226v46" stroke="#5e4a24" stroke-width="1.6"/><circle cy="224" r="3.500" fill="#5e4a24"/>`)

const at = (x: number, y: number, rotate: number, scale: number, body: string) =>
  `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${body}</g>`
export const place = at

const fan = (item: Shape, colors: string[]): string => {
  const spreadBy = Math.min(52, 330 / colors.length)
  return colors.map((color, i) => at((i - (colors.length - 1) / 2) * spreadBy, 0, 0, 0.95, item({ color }))).join('')
}
const MIXED = ['#3a3736', '#8a3b2e', '#d4ae4f', '#506350', '#2f5673', '#8f78b3']
const penSet: Shape = () => fan(capPen, MIXED)
const pencilSet: Shape = ({ color }) => fan(pencil, [color, color, color, color, color, color])
const colorPencils: Shape = () => fan(pencil, [...MIXED, '#f2a93b', '#a9cfa4'])
const brushSet: Shape = () => fan(highlighter, MIXED.slice(0, 5))

const cube: Shape = ({ color }) =>
  shadow(-150, 30, 300, 130, 60) + `<path d="M-170-40L0-120 170-40 0 40z" fill="${color}"/><path d="M-170-40L0-120 170-40 0 40z" fill="url(#v)"/>`
  + `<path d="M-170-40V120L0 200V40z" fill="${color}"/><path d="M170-40V120L0 200V40z" fill="${color}"/><path d="M170-40V120L0 200V40z" opacity=".2"/><path d="M-170-40V120L0 200V40z" opacity=".07"/>`
  + `<path d="${range(9).map((i) => `M-170 ${-24 + i * 16}L0 ${56 + i * 16} 170 ${-24 + i * 16}`).join('')}" stroke="#000" stroke-opacity=".1" fill="none"/>`
const mug: Shape = ({ color }) =>
  shadow(-150, -60, 300, 230, 60) + `<path d="M130-70q110-10 110 70t-124 84" fill="none" stroke="${color}" stroke-width="30"/><path d="M130-70q110-10 110 70t-124 84" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="30"/>`
  + `<path d="M-150-130h300v210q0 90-90 90H-60q-90 0-90-90z" fill="${color}"/><path d="M-150-130h300v210q0 90-90 90H-60q-90 0-90-90z" fill="url(#m)" opacity=".7"/>`
  + `<ellipse cy="-130" rx="150" ry="34" fill="${color}"/><ellipse cy="-130" rx="150" ry="34" fill="#fff" opacity=".2"/><ellipse cy="-126" rx="130" ry="26" fill="#3b2418"/>`
const cards: Shape = ({ color, label }) =>
  at(56, 34, 9, 1, shadow(-180, -125, 360, 250) + box(-180, -125, 360, 250, color, 3) + `<path d="M-180-125L0 24 180-125" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="2"/>` + box(-180, -125, 360, 250, 'url(#v)', 3))
  + at(-30, -30, -5, 1, shadow(-175, -122, 350, 244) + box(-175, -122, 350, 244, PAPER, 3, `stroke="${RULE}"`) + box(-160, -107, 320, 214, 'none', 2, `stroke="${GOLD}"`) + text(0, 8, 28, label ?? 'Hello', INK, 1))
const stickers: Shape = ({ color }) =>
  shadow(-170, -230, 340, 460) + box(-170, -230, 340, 460, PAPER, 4, `stroke="${RULE}"`)
  + range(20).map((i) => `<circle cx="${-120 + (i % 4) * 80}" cy="${-180 + Math.floor(i / 4) * 90}" r="28" fill="${[color, ...MIXED][i % 7]}" opacity=".85"/>`).join('')
const markers: Shape = ({ color }) =>
  range(5).map((i) => at(-150 + i * 75, 0, -8 + i * 4, 1, shadow(-16, -190, 32, 380) + `<path d="M-16-170q0-20 16-20t16 20V190L0 166-16 190z" fill="${color}"/><path d="M-16-170q0-20 16-20t16 20V190L0 166-16 190z" fill="url(#m)"/>`)).join('')
const giftCard: Shape = ({ color }) =>
  shadow(-240, -150, 480, 300) + box(-240, -150, 480, 300, color, 14) + box(-240, -150, 480, 300, 'url(#v)', 14)
  + `<path d="M-120-150v300M-240-20h480" stroke="#efe6d6" stroke-width="16"/><path d="M-120-20q-70-70-86-20t86 20q70-70 86-20t-86 20" fill="none" stroke="#efe6d6" stroke-width="12"/>` + text(90, -60, 26, 'GIFT CARD', '#efe6d6')
const tray: Shape = ({ color }) =>
  shadow(-240, -140, 480, 300) + cloth(-240, -140, 480, 300, color, 12) + box(-218, -118, 436, 256, '#000', 6, 'opacity=".22"') + cloth(-212, -106, 424, 244, color, 4)
const pouch: Shape = ({ color }) =>
  shadow(-250, -110, 500, 230) + cloth(-250, -110, 500, 230, color, 16) + `<path d="M-236-72h472" stroke="${GOLD}" stroke-width="5" stroke-dasharray="6 3"/><path d="M226-72l34 26-10 14-34-30z" fill="${GOLD}"/>`
const cup: Shape = ({ color }) =>
  range(4).map((i) => at(-54 + i * 36, -130, -12 + i * 8, 0.62, (i % 2 ? pencil : pen)({ color: MIXED[i]! }))).join('')
  + shadow(-105, -10, 210, 250) + box(-105, -20, 210, 260, color, 16) + box(-105, -20, 210, 260, 'url(#m)', 16) + `<ellipse cy="-14" rx="103" ry="16" fill="#000" opacity=".32"/>`
const ruler: Shape = ({ color }) =>
  shadow(-36, -290, 72, 580) + box(-36, -290, 72, 580, color, 4) + box(-36, -290, 72, 580, 'url(#m)', 4, 'opacity=".7"')
  + `<path d="${range(29).map((i) => `M-36 ${-280 + i * 20}h${i % 4 ? 14 : 28}`).join('')}" stroke="#3c2f18" stroke-width="1.6"/>`
const tape: Shape = () =>
  MIXED.slice(1, 5).map((color, i) => at(-105 + (i % 2) * 210, -115 + Math.floor(i / 2) * 220, 0, 1,
    `<circle cx="6" cy="16" r="92" fill="#2a211b" opacity=".28" filter="url(#b)"/><circle r="92" fill="${color}"/><circle r="92" fill="url(#v)"/><circle r="70" fill="none" stroke="#fff" stroke-opacity=".3"/><circle r="50" fill="#e9dfcf"/><circle r="42" fill="#fff"/>`)).join('')
const clips: Shape = ({ color }) =>
  range(4).map((i) => at(-100 + (i % 2) * 200, -100 + Math.floor(i / 2) * 210, i * 7 - 10, 1,
    shadow(-62, -10, 124, 70) + `<path d="M-40-6q-26-70 0-86t24 86M40-6q26-70 0-86T16-6" fill="none" stroke="#8d8a86" stroke-width="7"/><path d="M-62 60L-46-12h92l16 72z" fill="${color}"/><path d="M-62 60L-46-12h92l16 72z" fill="url(#v)"/>`)).join('')
const tote: Shape = ({ color, label }) =>
  `<path d="M-100-130q0-170 100-170t100 170" fill="none" stroke="${color}" stroke-width="22"/>` + shadow(-210, -140, 420, 410) + cloth(-210, -140, 420, 410, color, 6) + stamp(0, 60, color, label ?? 'PLAN')
const bottle: Shape = ({ color }) =>
  shadow(-120, -70, 240, 270, 26) + barrel(-62, -200, 124, 90, '#2b2928', 8) + box(-54, -112, 108, 46, '#dfe5e6') + box(-120, -70, 240, 260, '#e6ebec', 26)
  + box(-108, -14, 216, 192, color, 18) + box(-120, -70, 240, 260, 'url(#m)', 26, 'opacity=".45"') + box(-72, 30, 144, 90, PAPER, 3) + text(0, 84, 22, 'INK', INK)
const sharpener: Shape = ({ color }) =>
  shadow(-110, -80, 220, 170) + `<path d="M-120-80h240l-26 80 26 90h-240l26-90z" fill="${color}"/><path d="M-120-80h240l-26 80 26 90h-240l26-90z" fill="url(#v)"/>`
  + `<path d="M-60-54L74-22 62 38-72 10z" fill="#cfd2d3"/><circle cx="2" cy="-6" r="12" fill="#8d9193"/>`
const eraser: Shape = () =>
  [-90, 90].map((y, i) => at(i * 40 - 20, y, i * 10 - 6, 1, shadow(-140, -52, 280, 104) + box(-140, -52, 280, 104, '#f3ece3', 14) + cloth(-60, -52, 200, 104, i ? '#506350' : '#8a3b2e', 4))).join('')
const wrap: Shape = () =>
  ['#506350', '#ddd0bd', '#8a3b2e'].map((color, i) => at(-120 + i * 120, 0, 0, 1, shadow(-42, -280, 84, 560) + barrel(-42, -280, 84, 560, color, 6) + box(-42, -40, 84, 70, PAPER))).join('')
const tags: Shape = ({ color }) =>
  range(5).map((i) => at(-130 + i * 65, -20 + (i % 2) * 40, -14 + i * 7, 1, shadow(-58, -150, 116, 300) + `<path d="M-58-110L-26-150h52l32 40v260H-58z" fill="${i % 2 ? PAPER : color}" stroke="${RULE}"/><circle cy="-116" r="9" fill="${GOLD}"/>` + lines(-36, 30, 72, 3, 28, i % 2 ? INK : foil(color)))).join('')
const waxSeal: Shape = ({ color }) =>
  at(-90, 0, -10, 1, barrel(-20, -270, 40, 190, '#a3764d', 18) + barrel(-26, -82, 52, 60, GOLD, 4))
  + at(110, -60, 8, 0.8, stick(barrel(-16, -200, 32, 380, color, 3)))
  + `<g transform="translate(-10 170)"><ellipse cx="4" cy="12" rx="92" ry="86" fill="#2a211b" opacity=".3" filter="url(#b)"/><path d="M-80-20q-14-60 50-66T66-58q46 40 16 92T-20 82q-70-4-60-102z" fill="${color}"/><circle r="52" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="5"/>${text(0, 14, 44, 'A', '#fff', 0)}</g>`
const folders: Shape = ({ color }) =>
  [40, 0, -40].map((d, i) => at(d, -d, 0, 1, shadow(-215, -150, 430, 320) + `<path d="M-215-150h150l24 34h256v286h-430z" fill="${[color, '#ddd0bd', '#506350'][i]}"/><path d="M-215-150h150l24 34h256v286h-430z" fill="url(#w)"/>`)).reverse().join('')
const coasters: Shape = ({ color }) =>
  range(4).map((i) => at(-24 + i * 16, 60 - i * 34, 0, 1, `<ellipse cx="6" cy="22" rx="190" ry="96" fill="#2a211b" opacity=".2" filter="url(#b)"/><ellipse cy="12" rx="190" ry="96" fill="#8d6b46"/><ellipse rx="190" ry="96" fill="${color}"/><ellipse rx="170" ry="84" fill="none" stroke="#fff" stroke-opacity=".3"/>`)).join('')
const paperweight: Shape = ({ color }) =>
  `<ellipse cx="8" cy="120" rx="190" ry="60" fill="#2a211b" opacity=".3" filter="url(#b)"/><path d="M-180 90a180 170 0 0 1 360 0q0 44-180 44T-180 90z" fill="${color}"/><path d="M-180 90a180 170 0 0 1 360 0q0 44-180 44T-180 90z" fill="url(#m)"/><ellipse cx="-60" cy="-10" rx="50" ry="26" fill="#fff" opacity=".45" transform="rotate(-24 -60 -10)"/>`

/** İki ya da üç ürünün yan yana durduğu setler */
const set = (...items: [Shape, number, number, number, number, string?][]): Shape => ({ color }) =>
  items.map(([shape, x, y, rotate, scale, own]) => at(x, y, rotate, scale, shape({ color: own ?? color }))).join('')

export const ART = {
  notebook, wideNotebook, journal, softcover, binder,
  dayPad: pad(hours, 'TODAY'), taskPad: pad(checks, 'TO DO'), weekPad: pad(days, 'THIS WEEK'), habitPad: pad(habits, 'HABITS'),
  linedPad: pad(ruled, 'NOTES'), gridPad: pad(grid, 'IDEAS'),
  wallCalendar, sheetCalendar, deskCalendar,
  pen, capPen, highlighter, pencil, fountainPen, penSet, pencilSet, colorPencils, brushSet,
  cube, mug, cards, stickers, markers, giftCard, tray, pouch, cup, ruler, tape, clips, tote, bottle, sharpener, eraser, wrap, tags, waxSeal,
  folders, coasters, paperweight,
  writingSet: set([journal, -50, 0, -4, 0.85], [pen, 210, 0, 8, 0.95, '#c2a366']),
  mugSet: set([coasters, -20, 170, 0, 0.9, '#d8cdc4'], [mug, -30, -60, 0, 0.9]),
  deskSet: set([pad(checks, 'TO DO'), -90, -40, -3, 0.75, '#5f646c'], [notebook, 110, 60, 5, 0.6], [capPen, 260, -40, 10, 0.7, '#5f646c']),
  studentSet: set([notebook, -110, -40, -5, 0.72], [softcover, 80, 40, 4, 0.72, '#d4ae4f'], [highlighter, 235, 0, 12, 0.75, '#f08c84'], [pencil, 280, 20, 6, 0.75, '#506350']),
  yearSet: set([deskCalendar, 90, -120, 3, 0.75], [notebook, -90, 80, -6, 0.68], [pen, 215, 110, 14, 0.7, '#222222']),
  letterSet: set([cards, 0, -70, 0, 1], [pen, 130, 150, 74, 0.7, '#7d2f38']),
  refreshSet: set([tray, 0, 80, 0, 1.05], [cube, -110, 60, 0, 0.55, '#8aa9b5'], [clips, 110, 70, 0, 0.6, '#b8965a'], [pen, 0, -170, 86, 0.75, '#222222']),
} satisfies Record<string, Shape>

export type ArtKind = keyof typeof ART
