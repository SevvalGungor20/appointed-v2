/** Ana sayfa, içerik sayfaları ve blog için masaüstü kompozisyonları. Ürün çizimleriyle aynı şekilleri kullanır. */
import { ART, DEFS, PAGES, place, spread, type ArtKind, type PageKind } from './shapes'

type Item = [kind: ArtKind, x: number, y: number, rotate: number, scale: number, color: string, label?: string]
/** Açık defter */
type Open = [kind: 'spread', x: number, y: number, rotate: number, scale: number, color: string, page: PageKind]

interface Scene {
  size: [width: number, height: number]
  background: string
  /** Pencereden gelen ışık huzmeleri */
  light?: boolean
  items: (Item | Open)[]
}

const ESPRESSO = '#291e16', GREEN = '#20413a', BLUE = '#141f2b', SKY = '#8aa9b5', LINEN = '#dbd2c5', SAGE = '#a5a992'
const FERN = '#506350', CHARCOAL = '#3a3736', PINK = '#f5babb', YELLOW = '#d4ae4f', GOLD = '#c2a366', LAVENDER = '#b8b1bf'
const TERRACOTTA = '#8a3b2e', IVORY = '#e4dbcf'

const isOpen = (item: Item | Open): item is Open => item[0] === 'spread'

export function drawScene({ size: [w, h], background, light, items }: Scene): string {
  const beams = light
    ? `<g fill="#fff" opacity=".13"><path d="M${w * 0.18} 0h${w * 0.16}L${w * 0.02} ${h}h-${w * 0.2}z"/><path d="M${w * 0.42} 0h${w * 0.2}L${w * 0.34} ${h}H${w * 0.08}z"/><path d="M${w * 0.72} 0h${w * 0.1}L${w * 0.6} ${h}H${w * 0.46}z"/></g>`
    : ''
  const body = items.map((item) => {
    const [, x, y, rotate, scale, color] = item
    const drawing = isOpen(item) ? spread(item[6], color, true) : ART[item[0]]({ color, label: item[6] })
    return place(x, y, rotate, scale, drawing)
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${DEFS}<rect width="${w}" height="${h}" fill="${background}"/><rect width="${w}" height="${h}" fill="url(#v)" opacity=".5"/>${body}${beams}</svg>`
}
export { PAGES }

const WIDE: [number, number] = [1600, 1000]
const SQUARE: [number, number] = [1200, 1200]
const TALL: [number, number] = [1000, 1200]

/** Dosya yolu (uzantısız) -> kompozisyon */
export const SCENES: Record<string, Scene> = {
  'home/hero-desktop': {
    size: [2000, 1250], background: '#7a7169', light: true,
    items: [['journal', 760, 560, 0, 1.25, CHARCOAL], ['journal', 430, 660, 0, 1.35, GREEN], ['pen', 1130, 900, 62, 1, GOLD]],
  },
  // Telefonda yazı görselin alt yarısında durur; çizim bu yüzden üst yarıda kalır
  'home/hero-mobile': {
    size: [1000, 1500], background: '#7a7169', light: true,
    items: [['journal', 620, 400, 7, 0.7, CHARCOAL], ['journal', 400, 430, -6, 0.74, GREEN], ['pen', 800, 560, 32, 0.55, GOLD]],
  },
  'home/collection-planners': {
    size: TALL, background: '#d9d2c7',
    items: [['notebook', 380, 520, -8, 1.05, BLUE, '2027'], ['notebook', 640, 680, 6, 1.05, LAVENDER, '2027'], ['pen', 860, 420, 18, 0.9, GOLD]],
  },
  'home/collection-notebooks': {
    size: TALL, background: '#cfd3c8',
    items: [['notebook', 600, 460, 7, 1.05, FERN], ['softcover', 370, 700, -7, 1.1, PINK], ['pencil', 850, 800, 24, 0.95, YELLOW]],
  },
  'home/collection-desktop': {
    size: TALL, background: '#ddd6d3',
    items: [['taskPad', 420, 560, -5, 1.1, SAGE], ['cube', 770, 380, 0, 0.85, SKY], ['mug', 740, 860, 0, 0.9, IVORY]],
  },
  'home/collection-writing': {
    size: TALL, background: '#e2dacd',
    items: [['fountainPen', 340, 560, -18, 1.35, BLUE], ['pen', 500, 600, -8, 1.35, GOLD], ['pencil', 660, 620, 4, 1.35, FERN], ['highlighter', 820, 600, 14, 1.3, '#f08c84']],
  },
  'home/featured-productivity': {
    size: SQUARE, background: '#d3cabd', light: true,
    items: [['spread', 600, 520, -6, 1.45, BLUE, 'weekly'], ['mug', 980, 980, 0, 0.85, IVORY], ['pen', 330, 960, 72, 1, GOLD]],
  },
  'home/gift-card': {
    size: SQUARE, background: '#e6dfd4', light: true,
    items: [['cards', 700, 420, 10, 1.2, SAGE], ['giftCard', 560, 740, -6, 1.5, BLUE]],
  },
  'home/showcase-year': {
    size: SQUARE, background: '#c9c0b3', light: true,
    items: [['spread', 600, 600, -4, 1.6, ESPRESSO, 'weekly'], ['pencil', 990, 940, 30, 1, FERN]],
  },
  'home/showcase-weekly': {
    size: SQUARE, background: '#b9c0bd', light: true,
    items: [['wideNotebook', 560, 480, 5, 1.35, LAVENDER, '2027'], ['spread', 660, 830, -4, 1.1, BLUE, 'tasks']],
  },

  'content/about-studio': {
    size: WIDE, background: '#cbbfae', light: true,
    items: [['notebook', 400, 480, -9, 1, GREEN], ['spread', 900, 540, 3, 1.25, ESPRESSO, 'lined'], ['cup', 1410, 520, 0, 1.1, IVORY], ['ruler', 640, 900, 88, 1, GOLD]],
  },
  'content/about-paper': {
    size: SQUARE, background: '#e8e2d7',
    items: [['linedPad', 700, 520, 7, 1.2, LINEN], ['gridPad', 500, 660, -6, 1.25, SAGE], ['pencil', 940, 860, 24, 1.1, CHARCOAL]],
  },
  'content/about-bookcloth': {
    size: SQUARE, background: '#ddd6d3',
    items: [['notebook', 340, 520, -14, 1, PINK], ['notebook', 470, 560, -6, 1, YELLOW], ['notebook', 600, 590, 2, 1, FERN], ['notebook', 740, 640, 10, 1, SKY]],
  },
  'content/about-packaging': {
    size: SQUARE, background: '#d6ccbd',
    items: [['wrap', 460, 520, -10, 1.2, LINEN], ['tags', 820, 640, 8, 1.1, TERRACOTTA], ['tape', 420, 980, 0, 0.6, LINEN]],
  },
  'content/care': {
    size: SQUARE, background: '#dfe0d8',
    items: [['journal', 500, 560, -6, 1.3, ESPRESSO], ['eraser', 900, 840, 6, 1, LINEN], ['pouch', 780, 1020, -4, 0.8, FERN]],
  },
  'content/custom': {
    size: WIDE, background: '#c7c9c1', light: true,
    items: [['notebook', 420, 520, -5, 1.15, BLUE, 'A.B.C.'], ['notebook', 820, 520, 0, 1.15, LINEN, 'J.R.'], ['notebook', 1220, 520, 5, 1.15, TERRACOTTA, 'M.K.L.']],
  },
  'content/swatches': {
    size: SQUARE, background: '#eae5dc',
    items: [['tray', 380, 330, -4, 0.95, PINK], ['tray', 800, 400, 5, 0.95, SKY], ['tray', 400, 720, 4, 0.95, FERN], ['tray', 830, 800, -5, 0.95, YELLOW]],
  },
  'content/giveback': {
    size: SQUARE, background: '#d5dcd6',
    items: [['tote', 560, 620, -3, 1.4, LINEN, 'SHARE'], ['cards', 900, 980, 8, 0.9, SKY, 'Thank you']],
  },
  'content/rewards': {
    size: WIDE, background: '#ddd2c4', light: true,
    items: [['giftCard', 460, 520, -8, 1.25, GREEN], ['tags', 900, 520, 0, 1.1, GOLD], ['journal', 1280, 520, 7, 1, LAVENDER]],
  },
  'content/edu': {
    size: SQUARE, background: '#e3dccb',
    items: [['studentSet', 540, 520, 0, 1.3, BLUE], ['ruler', 620, 1040, 86, 1.1, GOLD]],
  },
  'content/quiz-planner': {
    size: SQUARE, background: '#d8d3db',
    items: [['spread', 620, 460, 5, 1.3, LAVENDER, 'monthly'], ['notebook', 460, 830, -8, 0.95, GREEN, '2027']],
  },
  'content/quiz-notebook': {
    size: SQUARE, background: '#dcd8c9',
    items: [['softcover', 360, 480, -10, 1.1, TERRACOTTA], ['notebook', 640, 560, 3, 1.1, SKY], ['journal', 900, 680, 11, 1, GREEN]],
  },
  'content/blog-planner-formats': {
    size: WIDE, background: '#d2cbc0', light: true,
    items: [['notebook', 340, 520, -7, 1.05, BLUE, '2027'], ['wideNotebook', 820, 460, 2, 1.1, ESPRESSO, '2027'], ['journal', 1290, 540, 8, 1.05, SKY, '2027']],
  },
  'content/blog-planner-type': {
    size: WIDE, background: '#ccd0cb', light: true,
    items: [['spread', 620, 500, -4, 1.4, GREEN, 'monthly'], ['notebook', 1240, 540, 9, 1.05, LINEN, '2027']],
  },
  'content/blog-weekly-planner': {
    size: WIDE, background: '#d9d3c8', light: true,
    items: [['spread', 760, 500, 3, 1.6, BLUE, 'weekly'], ['pen', 1390, 540, 20, 1.2, GOLD]],
  },
  'content/blog-color-code': {
    size: WIDE, background: '#ece6dc',
    items: [['spread', 640, 540, -5, 1.4, CHARCOAL, 'weekly'], ['brushSet', 1300, 520, 12, 1.15, PINK]],
  },
  'content/blog-mid-year': {
    size: WIDE, background: '#cfd8d9', light: true,
    items: [['sheetCalendar', 560, 480, -4, 1.45, FERN], ['habitPad', 1230, 540, 7, 1.1, TERRACOTTA]],
  },
  'content/blog-slow': {
    size: WIDE, background: '#c8bcae', light: true,
    items: [['mug', 460, 500, 0, 1.25, IVORY], ['spread', 1080, 540, 5, 1.35, ESPRESSO, 'lined']],
  },
  'content/blog-teacher': {
    size: WIDE, background: '#dcd9c8',
    items: [['spread', 580, 520, -4, 1.35, YELLOW, 'tasks'], ['cup', 1200, 560, 0, 1.3, FERN], ['stickers', 1430, 420, 12, 0.7, PINK]],
  },
  'content/blog-reading': {
    size: WIDE, background: '#c9c3cc', light: true,
    items: [['journal', 420, 560, -12, 1.1, TERRACOTTA], ['journal', 660, 520, -3, 1.1, GREEN], ['journal', 900, 520, 6, 1.1, BLUE], ['markers', 1330, 520, 0, 1.1, GOLD]],
  },
  'content/blog-desk': {
    size: WIDE, background: '#d9dbd3', light: true,
    items: [['tray', 460, 560, -3, 1.35, SAGE], ['cube', 860, 360, 0, 1, SKY], ['cup', 1240, 480, 0, 1.2, CHARCOAL], ['clips', 900, 780, 0, 0.8, GOLD]],
  },
  'campaigns/welcome': {
    size: WIDE, background: '#c9cfc6', light: true,
    items: [['notebook', 460, 520, -8, 1.1, GREEN], ['cards', 1000, 480, 4, 1.35, PINK, 'Welcome'], ['pen', 1390, 540, 16, 1.1, GOLD]],
  },
  'campaigns/free-shipping': {
    size: WIDE, background: '#d8cfc1', light: true,
    items: [['tote', 520, 540, -4, 1.25, LINEN], ['notebook', 1000, 540, 5, 1, SKY], ['wrap', 1370, 520, 8, 0.95, LINEN]],
  },
  'campaigns/new-year': {
    size: WIDE, background: '#bcc3c6', light: true,
    items: [['wallCalendar', 420, 520, -5, 1.15, SKY], ['spread', 1080, 540, 4, 1.35, BLUE, 'monthly']],
  },
  'campaigns/under-25': {
    size: WIDE, background: '#e0d3c8', light: true,
    items: [['stickers', 340, 500, -9, 1.1, PINK], ['taskPad', 760, 520, 3, 1.1, TERRACOTTA], ['penSet', 1250, 520, 9, 1.05, BLUE]],
  },
}
