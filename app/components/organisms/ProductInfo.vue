<script setup lang="ts">
import type { Product, ProductVariant } from '#shared/types/catalog'

/** Ürün sayfasının sağ sütunu: ad, puan, fiyat, seçenekler ve açılır bilgi bölümleri */
const selection = defineModel<string[]>('selection', { required: true })
const { product, variant } = defineProps<{
  product: Product
  variant: ProductVariant | undefined
}>()

const wishlist = useWishlistStore()
const { toggleWish } = useProductActions()
const { reviews, average, status: reviewStatus, available } = useReviews({ product })
// Yorumlar gelmediyse "0 reviews" yazmak yanlış olurdu
const rated = computed(() => reviewStatus.value === 'success' && available.value)

const wished = computed(() => wishlist.has(product.handle))
const choices = computed(() => product.options.filter((o) => o.name !== 'Monogram'))
const canMonogram = computed(() => product.options.some((o) => o.values.includes(MONOGRAM_VALUE)))
const isGiftCard = computed(() => !needsShipping([product]))
</script>

<template>
  <div class="info">
    <div>
      <NuxtLink :to="`/brands/${product.brand.handle}`" class="info__brand label-text">{{ product.brand.name }}</NuxtLink>
      <div class="info__title">
        <h1>{{ product.title }}</h1>
        <PriceTag v-if="variant" :amount="variant.price" size="large" />
      </div>
      <a href="#reviews" class="info__rating">
        <template v-if="rated"><StarRating :value="average" />{{ reviews.length }} review{{ reviews.length === 1 ? '' : 's' }}</template>
        <template v-else>Customer reviews</template>
      </a>
    </div>
    <VariantForm v-model="selection" :product="product" :variant="variant" />
    <button type="button" class="info__wish" :aria-pressed="wished" @click="toggleWish(product)">
      <BaseIcon name="heart" :size="18" :filled="wished" />
      {{ wished ? 'Saved to wishlist' : 'Add to wishlist' }}
    </button>

    <div class="info__more">
      <AccordionItem title="Description" open><p>{{ product.description }}</p></AccordionItem>
      <AccordionItem v-if="product.details.length" title="Details">
        <dl>
          <div v-for="detail in product.details" :key="detail.label">
            <dt>{{ detail.label }}</dt>
            <dd>{{ detail.value }}</dd>
          </div>
        </dl>
      </AccordionItem>
      <AccordionItem v-if="choices.length" title="Colors & Format">
        <dl>
          <div v-for="option in choices" :key="option.name">
            <dt>{{ option.name }}</dt>
            <dd>{{ option.values.join(', ') }}</dd>
          </div>
        </dl>
      </AccordionItem>
      <AccordionItem v-if="canMonogram" title="Monogram">
        <p>Add up to three letters. Personalized items are made to order and are final sale.</p>
      </AccordionItem>
      <AccordionItem title="Shipping & Returns">
        <p v-if="isGiftCard">Delivered by email. No shipping needed.</p>
        <p v-else>
          Standard shipping is {{ formatMoney(shippingPrice('standard', 0)) }}, and free on U.S. orders of
          {{ formatMoney(FREE_SHIPPING_THRESHOLD) }} or more.
          <NuxtLink to="/policies/refund-policy">Read the return policy</NuxtLink>
        </p>
      </AccordionItem>
    </div>
  </div>
</template>

<style scoped>
.info { display: grid; gap: 20px; max-width: 600px; }
.info__brand { font-size: 11px; color: var(--color-ink-muted); }
.info__brand:hover { text-decoration: underline; text-underline-offset: 4px; }
.info__title { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; margin: 8px 0 10px; }
h1 { font-size: clamp(30px, 3vw, 38px); }
.info__rating { display: inline-flex; align-items: center; gap: 10px; }
.info__rating:hover { text-decoration: underline; text-underline-offset: 4px; }
.info__wish { display: flex; align-items: center; gap: 10px; width: fit-content; min-height: 40px; }
.info__more { border-top: 1px solid var(--color-border); }
p a { text-decoration: underline; text-underline-offset: 4px; }
dl { display: grid; gap: 8px; margin: 0; }
dl div { display: grid; grid-template-columns: 120px 1fr; gap: 16px; }
dt { color: var(--color-ink-muted); }
dd { margin: 0; }
</style>
