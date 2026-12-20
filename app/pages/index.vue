<script setup lang="ts">
import type { ProductListResponse } from '#shared/types/catalog'
import type { Banner } from '#shared/types/marketing'

// Header, hero görselinin üzerinde şeffaf başlar
definePageMeta({ headerOverlay: true })
usePageSeo({
  title: 'Paper Planners, Notebooks & Desk Tools',
  description: 'Paper planners, notebooks, and desk tools that keep the week in order.',
})

const { apiBase } = useRuntimeConfig().public
// Sayfa SSG olduğu için bu istekler derleme sırasında yapılır, sonuç HTML'in içinde gelir
const [{ data: bestSellers, error }, { data: banners }] = await Promise.all([
  useFetch<ProductListResponse>(`${apiBase}/products`, { query: { collection: 'best-sellers', limit: 6 } }),
  useFetch<Banner[]>(`${apiBase}/banners`),
])
if (error.value) throw pageError(error.value)
const hero = computed(() => banners.value?.[0])

const image = (name: string) => `/images/home/${name}.svg`

const collections = [
  { title: 'Planners & Calendars', image: image('collection-planners'), to: '/collections/planners' },
  { title: 'Notebooks & Journals', image: image('collection-notebooks'), to: '/collections/notebooks-journals' },
  { title: 'Desktop & Stationery', image: image('collection-desktop'), to: '/collections/desktop' },
  { title: 'Writing Tools', image: image('collection-writing'), to: '/collections/writing-tools' },
]

const showcase = [
  { title: '2027 Year Task Planner', image: image('showcase-year'), to: '/products/2027-year-task-planner' },
  { title: '2027 Weekly Task Planner', image: image('showcase-weekly'), to: '/products/2027-weekly-task-planner' },
]
</script>

<template>
  <div>
    <HeroBanner v-if="hero" v-bind="hero" />
    <CollectionRow title="Shop by Collection" :cards="collections" />
    <FeaturedProducts
      title="Plan the Week Your Way"
      text="Dated planners and desk tools that give every task a place to go."
      :image="image('featured-productivity')"
      to="/collections/planners"
      grid-title="Best Sellers"
      grid-to="/collections/best-sellers"
      :products="bestSellers?.items ?? []"
    />
    <SplitFeature
      eyebrow="A gift in minutes"
      text="Know a planner lover with strong opinions? A digital gift card lets them pick their own."
      :image="image('gift-card')"
      image-alt="Black Appointed gift card tied with a cream ribbon"
      cta="Shop gift cards"
      to="/products/gift-card"
    />
    <ShowcasePair title="Get Ready for 2027" :panels="showcase" />
    <PressStrip :names="PRESS_NAMES" />
  </div>
</template>
