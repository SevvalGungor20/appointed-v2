<script setup lang="ts">
import type { ProductSummary } from '#shared/types/catalog'

const MAX_SWATCHES = 5

const { product, wished = false, simple = false } = defineProps<{
  product: ProductSummary
  wished?: boolean
  /** Ana sayfadaki sade görünüm: ortalı bilgi, renk noktaları yok */
  simple?: boolean
}>()

const emit = defineEmits<{
  toggleWish: [product: ProductSummary]
  quickAdd: [product: ProductSummary]
}>()

const link = computed(() => `/products/${product.handle}`)
const hiddenColors = computed(() => Math.max(0, product.colors.length - MAX_SWATCHES))
</script>

<template>
  <article class="card" :class="{ 'card--simple': simple }">
    <div class="card__media">
      <NuxtLink :to="link" class="card__images" tabindex="-1" aria-hidden="true">
        <img
          :src="product.image.src"
          :width="product.image.width"
          :height="product.image.height"
          alt=""
          loading="lazy"
        >
        <img
          v-if="product.hoverImage"
          class="card__hover"
          :src="product.hoverImage.src"
          :width="product.hoverImage.width"
          :height="product.hoverImage.height"
          alt=""
          loading="lazy"
        >
      </NuxtLink>

      <BaseBadge v-if="!product.available" class="card__badge">Sold out</BaseBadge>
      <BaseBadge v-else-if="product.isNew" class="card__badge">New</BaseBadge>

      <button
        type="button"
        class="card__wish"
        :class="{ 'is-active': wished }"
        :aria-pressed="wished"
        :aria-label="`Save ${product.title} to wishlist`"
        @click="emit('toggleWish', product)"
      >
        <BaseIcon name="heart" :size="18" :filled="wished" />
      </button>

      <button
        v-if="product.available"
        type="button"
        class="card__add label-text"
        :aria-label="`Add ${product.title} to bag`"
        @click="emit('quickAdd', product)"
      >
        Add
      </button>
    </div>

    <div class="card__info">
      <div>
        <h3><NuxtLink :to="link">{{ product.title }}</NuxtLink></h3>
        <PriceTag :amount="product.price" :from="product.priceVaries" />
      </div>
      <div v-if="!simple && product.colors.length > 1" class="card__swatches">
        <span class="sr-only">Available in {{ product.colors.length }} colors</span>
        <ColorSwatch v-for="color in product.colors.slice(0, MAX_SWATCHES)" :key="color" :color="color" />
        <span v-if="hiddenColors" class="card__more" aria-hidden="true">+{{ hiddenColors }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card__media {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--color-surface);
}
.card__images { display: block; height: 100%; }
.card__images img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: opacity var(--t-base) var(--ease);
}
.card__hover { opacity: 0; background: var(--color-surface); }

.card__badge { position: absolute; top: 14px; left: 14px; }
.card__wish {
  position: absolute;
  top: 4px;
  right: 4px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
}
.card__wish.is-active { color: var(--color-terracotta); }

.card__add {
  position: absolute;
  inset: auto 0 0;
  min-height: 42px;
  background: var(--color-neutral);
  color: var(--color-white);
  font-size: 10px;
  transition: transform var(--t-fast) var(--ease);
}

.card__info {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
}
h3 { margin-bottom: 6px; font-size: 16px; line-height: 1.3; }
.card__swatches {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 21px;
}
.card__more { font-size: 13px; color: var(--color-ink-muted); }

/* Fare varsa ek öğeler üzerine gelince çıkar; dokunmatik ekranda hep görünür */
@media (hover: hover) {
  .card__media:hover .card__hover { opacity: 1; }
  .card__add { transform: translateY(calc(100% + 2px)); }
  .card__media:hover .card__add,
  .card__add:focus-visible { transform: none; }
  .card__add:focus-visible { outline-offset: -4px; outline-color: currentColor; }
}

/* Dokunmatikte ikinci görsel hiç görünmez; gizlenince indirilmez de */
@media (hover: none) {
  .card__hover { display: none; }
}

/* Ekrana değil kartın kendi genişliğine bakar: kart her ızgarada doğru görünür */
.card {
  position: relative; /* .sr-only yazısı kartın içinde kalsın, kaydırılan satırdan taşmasın */
  container-type: inline-size;
}
@container (max-width: 250px) {
  .card__info { flex-direction: column; gap: 4px; }
}
.card--simple .card__info { justify-content: center; text-align: center; }
</style>
