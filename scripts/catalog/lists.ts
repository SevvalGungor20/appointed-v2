import type { Brand } from '../../shared/types/catalog'
import type { Banner } from '../../shared/types/marketing'

export interface CollectionSource {
  handle: string
  title: string
  description: string
}

export const COLLECTIONS: CollectionSource[] = [
  { handle: 'best-sellers', title: 'Best Sellers', description: 'The planners, notebooks, and desk tools our customers return to most.' },
  { handle: 'planners', title: 'Planners', description: 'Daily, weekly, and monthly formats for every way of planning.' },
  { handle: 'notebooks-journals', title: 'Notebooks & Journals', description: 'Cloth covers and quality paper for notes, lists, and longer thoughts.' },
  { handle: 'calendars', title: 'Calendars', description: 'Wall and desk calendars that keep the year in view.' },
  { handle: 'desktop', title: 'Desktop', description: 'Pads, markers, and accessories for a well-kept workspace.' },
  { handle: 'writing-tools', title: 'Writing Tools', description: 'Pens, pencils, and highlighters we like to write with.' },
  { handle: 'stationery', title: 'Stationery', description: 'Cards and letter sets for staying in touch.' },
  { handle: 'sets', title: 'Sets', description: 'Ready-made pairings for gifting or a fresh start.' },
  { handle: 'holiday-marketplace', title: 'Holiday Marketplace', description: 'Seasonal gifts for people who write things down.' },
  { handle: 'gift-cards', title: 'Gift Cards', description: 'The easy choice for planners with particular taste.' },
]

export const BRANDS: Brand[] = [
  { handle: 'appointed', name: 'Appointed', description: 'Cloth-covered planners, notebooks, and paper goods.' },
  { handle: 'sakura', name: 'Sakura', description: 'Archival ink pens for fine lines and small handwriting.' },
  { handle: 'zebra', name: 'Zebra', description: 'Pens and soft-colored highlighters for daily notes.' },
  { handle: 'delfonics', name: 'Delfonics', description: 'Simple stationery with warm materials.' },
  { handle: 'marvy-uchida', name: 'Marvy Uchida', description: 'Slim pens in a long list of colors.' },
  { handle: 'blackwing', name: 'Blackwing', description: 'Graphite pencils for writers, artists, and musicians.' },
  { handle: 'marks', name: "Mark's", description: 'Design-minded pens and paper accessories.' },
  { handle: 'bombabird', name: 'Bombabird', description: 'Hand-shaped ceramics for the desk and kitchen.' },
  // Aşağıdaki üç marka bu proje için uyduruldu
  { handle: 'kestrel-pen-co', name: 'Kestrel Pen Co.', description: 'Writing tools and brass desk pieces. A sample brand invented for this student project.' },
  { handle: 'quiet-hours-press', name: 'Quiet Hours Press', description: 'Journals, cards, and calendars. A sample brand invented for this student project.' },
  { handle: 'linden-and-loom', name: 'Linden & Loom', description: 'Linen, stoneware, and glass for the desk. A sample brand invented for this student project.' },
]

/** Kampanyadaki ürünler: elle seçilir ya da fiyat sınırıyla bulunur */
export interface CampaignSource {
  slug: string
  title: string
  eyebrow: string
  text: string
  image: string
  code: string | null
  terms: string[]
  pick: { handles: string[] } | { collection: string } | { maxPrice: number }
}

/** Yalnızca sepetin gerçekten uyguladığı indirimler vaat edilir (app/utils/pricing.ts) */
export const CAMPAIGNS: CampaignSource[] = [
  {
    slug: 'welcome-15',
    title: '15% Off Your Order',
    eyebrow: 'Welcome offer',
    text: 'New here? Start with one of our most-loved pieces and take 15% off the whole bag.',
    image: '/images/campaigns/welcome.svg',
    code: 'WELCOME15',
    terms: ['Enter the code in your bag or at checkout.', 'One code can be used per order.', 'Shipping and tax are not discounted.'],
    pick: { collection: 'best-sellers' },
  },
  {
    slug: 'free-shipping',
    title: 'Free U.S. Shipping Over $75',
    eyebrow: 'Every day',
    text: 'Orders of $75 or more ship free. These sets and larger pieces will get you there quickly.',
    image: '/images/campaigns/free-shipping.svg',
    code: null,
    terms: ['Applied automatically to standard shipping.', 'The order must reach $75 before discounts.'],
    pick: { collection: 'sets' },
  },
  {
    slug: 'new-year-edit',
    title: 'The New Year Edit',
    eyebrow: 'Plan 2027',
    text: 'Planners and calendars for the year ahead, gathered in one place.',
    image: '/images/campaigns/new-year.svg',
    code: null,
    terms: ['A curated selection at regular prices.'],
    pick: {
      handles: [
        '2027-weekly-task-planner', '2027-year-task-planner', '2027-pocket-planner', '2027-compact-binder-planner',
        '2027-wall-calendar', '2027-annual-planning-calendar', '2027-poster-calendar', '2027-mini-desk-calendar',
        'the-new-year-set', 'habit-tracker',
      ],
    },
  },
  {
    slug: 'gifts-under-25',
    title: 'Gifts Under $25',
    eyebrow: 'Small gifts',
    text: 'Useful, well-made, and easy to wrap. Everything here is $25 or less.',
    image: '/images/campaigns/under-25.svg',
    code: null,
    terms: ['A curated selection at regular prices.'],
    pick: { maxPrice: 2500 },
  },
]

export const BANNERS: Banner[] = [
  {
    eyebrow: 'New release',
    title: 'A Journal Worth Keeping',
    text: 'Hardcover, center-sewn, and lined for the thoughts you will want to find again.',
    cta: 'Shop now',
    to: '/products/hardcover-journal',
    imageDesktop: '/images/home/hero-desktop.svg',
    imageMobile: '/images/home/hero-mobile.svg',
  },
]
