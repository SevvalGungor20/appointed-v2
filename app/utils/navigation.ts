import type { IconName } from './icons'

export interface NavLink {
  label: string
  to: string
}

export interface NavItem extends NavLink {
  /** Mega menüde ürünleri gösterilecek koleksiyon */
  collection?: string
  children?: NavItem[]
}

const collection = (label: string, handle: string): NavItem => ({
  label,
  to: `/collections/${handle}`,
  collection: handle,
})

export const GIFT_GUIDE: NavLink = { label: 'Gift Guide', to: '/pages/gift-guide' }
export const SHOP_ALL: NavLink = { label: 'Shop All', to: '/collections/all' }

/** Üst şeritte sırayla gösterilen duyurular */
export const ANNOUNCEMENTS: NavLink[] = [
  { label: 'Free U.S. shipping $75+', to: SHOP_ALL.to },
  { label: '2027 planners are here', to: '/collections/planners' },
]

export const UTILITY_NAV: NavLink[] = [
  { label: 'Custom', to: '/pages/custom-volume' },
  { label: 'Find Your Planner', to: '/planner-quiz' },
  { label: 'Digital Downloads', to: '/pages/digital-downloads' },
]

export const MAIN_NAV: NavItem[] = [
  collection('Holiday', 'holiday-marketplace'),
  collection('Planners', 'planners'),
  collection('Notebooks & Journals', 'notebooks-journals'),
  collection('Calendars', 'calendars'),
  collection('Desktop', 'desktop'),
  collection('Writing Tools', 'writing-tools'),
  {
    label: 'More', // yalnızca dar ekranda; geniş ekranda WIDE_NAV açık durur
    to: SHOP_ALL.to,
    children: [
      collection('Stationery', 'stationery'),
      collection('Sets', 'sets'),
      collection('Gift Cards', 'gift-cards'),
      { ...SHOP_ALL, collection: 'best-sellers' },
    ],
  },
]

/** Geniş ekranda "More" yerine menüde doğrudan görünenler (orijinaldeki gibi) */
export const WIDE_NAV: NavItem[] = [
  collection('Stationery', 'stationery'),
  collection('Sets', 'sets'),
  { ...SHOP_ALL, collection: 'best-sellers' },
]

const page = (label: string, slug: string): NavLink => ({ label, to: `/pages/${slug}` })

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: 'Shop',
    links: [
      SHOP_ALL,
      { label: 'Gift Cards', to: '/collections/gift-cards' },
      page('Custom & Volume', 'custom-volume'),
      page('Wholesale', 'wholesale'),
      page('Store Locator', 'store-locator'),
      page('Find Your Fit', 'find-your-fit'),
      { label: 'Brands', to: '/brands' },
      { label: 'Current Offers', to: '/campaigns' },
    ],
  },
  {
    title: 'Help',
    links: [
      page('FAQ', 'faqs'),
      page('Care & Repairs', 'care-repairs'),
      { label: 'Order History', to: '/account/orders' },
      page('Get in Touch', 'contact'),
      page('Promotion Info', 'sale-info'),
      { label: 'Customer Accounts', to: '/account/register' },
    ],
  },
  {
    title: 'Company',
    links: [
      page('Our Story', 'about-us'),
      page('Careers', 'careers'),
      page('Partnerships', 'partnerships'),
      page('Press', 'press'),
    ],
  },
  {
    title: 'Good Stuff',
    links: [
      { label: 'Noteworthy Blog', to: '/blog' },
      page('Student & Educator', 'appointed-edu'),
      page('Giving Back', 'giveback-community'),
      page('Rewards', 'rewards'),
      page('Inclusivity', 'inclusivity'),
      page('Accessibility', 'accessibility'),
    ],
  },
]

/** Yardım sayfalarının üstündeki gri şerit */
export const HELP_NAV: NavLink[] = [
  page('Contact', 'contact'),
  page('Careers', 'careers'),
  page('Partnerships', 'partnerships'),
  page('FAQ', 'faqs'),
]

export const SOCIAL_NAV: { label: string; icon: IconName; href: string }[] = [
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/appointedco' },
  { label: 'Twitter', icon: 'twitter', href: 'https://x.com/appointedco' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/appointedco/' },
  { label: 'Pinterest', icon: 'pinterest', href: 'https://www.pinterest.com/appointedco/' },
]

export const LEGAL_NAV: NavLink[] = [
  { label: 'Privacy Policy', to: '/policies/privacy-policy' },
  { label: 'Terms', to: '/policies/terms-of-service' },
  { label: 'Returns', to: '/policies/refund-policy' },
]

/** Hesap alanının yan menüsü */
export const ACCOUNT_NAV: NavLink[] = [
  { label: 'Profile', to: '/account' },
  { label: 'Orders', to: '/account/orders' },
  { label: 'Addresses', to: '/account/addresses' },
  { label: 'Reviews', to: '/account/reviews' },
  { label: 'Wishlist', to: '/wishlist' },
]

/** Sipariş detayında "Orders" işaretli kalır; "Profile" ise alt sayfalarda işaretlenmez. */
export function isAccountLinkActive(to: string, path: string): boolean {
  return path === to || (to !== '/account' && path.startsWith(`${to}/`))
}
