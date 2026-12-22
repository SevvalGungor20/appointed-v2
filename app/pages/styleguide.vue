<script setup lang="ts">
import type { ProductListResponse } from '#shared/types/catalog'
import { ICONS, type IconName } from '~/utils/icons'

// Bileşen vitrini: her atom ve molekül tek sayfada, gerçek veriyle görülür.
useHead({ title: 'Styleguide', meta: [{ name: 'robots', content: 'noindex' }] })

const { apiBase } = useRuntimeConfig().public
const { data } = await useFetch<ProductListResponse>(`${apiBase}/products`, { query: { limit: 60 } })

// Kartın farklı hâlleri: çok renkli, tükenmiş, değişken fiyatlı, sade
const CARD_HANDLES = ['the-notebook', '2027-daily-planner', 'gift-card', 'brass-page-markers']
const cards = computed(() => data.value?.items.filter((p) => CARD_HANDLES.includes(p.handle)) ?? [])

const iconNames = Object.keys(ICONS) as IconName[]
const tokens = ['bg', 'surface', 'widget', 'neutral', 'espresso', 'ink', 'terracotta']

const text = ref('')
const checked = ref(true)
const quantity = ref(1)
const search = ref('')
const color = ref('Charcoal Gray')
const interior = ref('Lined')
const wishlist = useWishlistStore()
const { toggleWish, quickAdd } = useProductActions()
const lastEvent = ref('henüz yok')
const newsletter = ref<'idle' | 'success'>('idle')
const state = ref('DC')
const shipping = ref<'standard' | 'express'>('standard')
const rating = ref(4)
</script>

<template>
  <div class="guide">
    <header>
      <BrandLogo />
      <h1>Styleguide</h1>
      <p>Atomic Design katmanları. Son olay: <output>{{ lastEvent }}</output></p>
    </header>

    <section>
      <h2>Tasarım değişkenleri</h2>
      <div class="row">
        <div v-for="token in tokens" :key="token" class="token">
          <span :style="{ background: `var(--color-${token})` }" />{{ token }}
        </div>
      </div>
      <p class="sample-heading">A Journal Worth Keeping</p>
      <p>Cormorant Garamond: paper, ink, and a little room to think.</p>
      <p class="label-text sample-label">Notebooks &amp; Journals</p>
      <p class="sample-script">Gift Guide</p>
    </section>

    <section>
      <h2>Atomlar</h2>
      <h3>BaseButton</h3>
      <div class="row">
        <BaseButton>Dark</BaseButton>
        <BaseButton variant="neutral">Neutral</BaseButton>
        <BaseButton disabled>Sold out</BaseButton>
        <BaseButton to="/">Link</BaseButton>
        <span class="on-dark">
          <BaseButton variant="light">Light</BaseButton>
          <BaseButton variant="outline-light">Outline</BaseButton>
        </span>
      </div>
      <h3>BaseIcon</h3>
      <div class="row">
        <div v-for="name in iconNames" :key="name" class="icon"><BaseIcon :name="name" />{{ name }}</div>
      </div>
      <h3>BaseInput, BaseCheckbox</h3>
      <div class="row narrow">
        <BaseInput v-model="text" label="Box input" />
        <BaseInput v-model="text" label="Underline input" variant="underline" />
        <BaseCheckbox v-model="checked">In stock</BaseCheckbox>
      </div>
      <h3>BaseSelect, BaseRadio</h3>
      <div class="row narrow">
        <BaseSelect v-model="state" label="State" :options="US_STATES.map((s) => ({ value: s, label: s }))" />
        <BaseRadio v-model="shipping" name="guide-shipping" value="standard">Standard</BaseRadio>
        <BaseRadio v-model="shipping" name="guide-shipping" value="express">Express</BaseRadio>
      </div>
      <h3>BaseBadge, PriceTag, ColorSwatch</h3>
      <div class="row">
        <BaseBadge>New</BaseBadge>
        <PriceTag :amount="2400" />
        <PriceTag :amount="1000" from size="large" />
        <ColorSwatch v-for="c in ['Espresso', 'Chambray Blue', 'White']" :key="c" :color="c" :size="20" />
      </div>
      <h3>BaseTag, StarRating</h3>
      <div class="row">
        <BaseTag label="Matcha" @remove="lastEvent = 'remove: Matcha'" />
        <StarRating :value="4.5" />
      </div>
      <h3>BaseAlert, BaseSpinner, BaseSkeleton</h3>
      <div class="row narrow">
        <BaseAlert>Something went wrong.</BaseAlert>
        <BaseAlert tone="info">Your changes are saved.</BaseAlert>
        <BaseSpinner label="Loading products…" />
        <BaseSkeleton width="180px" height="18px" />
      </div>
    </section>

    <section>
      <h2>Moleküller</h2>
      <h3>ProductCard</h3>
      <div class="cards">
        <ProductCard
          v-for="product in cards"
          :key="product.id"
          :product="product"
          :wished="wishlist.has(product.handle)"
          @toggle-wish="toggleWish"
          @quick-add="quickAdd"
        />
      </div>
      <div class="columns">
        <div>
          <h3>OptionPicker</h3>
          <OptionPicker
            v-model="color"
            :option="{ name: 'Color', values: ['Charcoal Gray', 'Chambray Blue', 'Matcha', 'Blossom Pink'] }"
            :unavailable="['Matcha']"
          />
          <br>
          <OptionPicker
            v-model="interior"
            :option="{ name: 'Interior', values: ['Lined', 'Grid', 'Blank'] }"
            :unavailable="['Blank']"
          />
          <h3>QuantitySelector</h3>
          <QuantitySelector v-model="quantity" :max="5" />
          <h3>RatingInput</h3>
          <RatingInput v-model="rating" />
          <h3>ArrowLink</h3>
          <ArrowLink to="/">Shop planners</ArrowLink>
        </div>
        <div>
          <h3>BreadcrumbNav</h3>
          <BreadcrumbNav :items="[{ label: 'Home', to: '/' }, { label: 'The Notebook' }]" />
          <h3>CheckoutSteps</h3>
          <CheckoutSteps :steps="checkoutSteps(true)" current="shipping" @select="lastEvent = `step: ${$event}`" />
          <h3>SearchBar</h3>
          <SearchBar v-model="search" @submit="lastEvent = `search: ${$event}`" />
          <h3>NewsletterForm</h3>
          <NewsletterForm :status="newsletter" @subscribe="newsletter = 'success'" />
          <h3>AccordionItem</h3>
          <AccordionItem title="Description" open>Open by default.</AccordionItem>
          <AccordionItem title="Details">Closed by default.</AccordionItem>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.guide { max-width: 1200px; margin-inline: auto; padding: 48px 24px 120px; }
h1 { margin: 24px 0 8px; font-size: 40px; }
section { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--color-border); }
h2 { margin-bottom: 20px; font-size: 32px; }
section > h3, .columns h3 { margin: 28px 0 12px; font-size: 18px; color: var(--color-ink-muted); }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.narrow { max-width: 640px; }
.narrow > .input { flex: 1 1 200px; width: auto; }
.token, .icon { display: grid; justify-items: center; gap: 6px; min-width: 72px; }
.token span { width: 56px; height: 56px; border: 1px solid var(--color-border); }
.on-dark { display: flex; flex-wrap: wrap; gap: 12px; padding: 12px; background: var(--color-espresso); }
.sample-heading { margin-top: 24px; font-family: var(--font-heading); font-size: 48px; font-weight: 300; line-height: 1.1; }
.sample-label { margin-top: 12px; font-size: 12px; }
.sample-script { font-family: var(--font-script); font-size: 36px; color: var(--color-terracotta); }
.cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.columns { display: grid; grid-template-columns: 1fr 1fr; gap: 0 64px; }
@media (max-width: 760px) {
  .cards { grid-template-columns: 1fr 1fr; gap: 24px 12px; }
  .columns { grid-template-columns: 1fr; }
}
</style>
