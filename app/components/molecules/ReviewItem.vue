<script setup lang="ts">
import type { Review } from '#shared/types/review'

const { review, removable = false } = defineProps<{
  review: Review
  /** "Yorumlarım" sayfasında yazar yerine ürün adı görünür */
  showProduct?: boolean
  removable?: boolean
}>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article>
    <header>
      <StarRating :value="review.rating" />
      <time :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
    </header>
    <h3>
      <NuxtLink v-if="showProduct" :to="`/products/${review.productHandle}`">{{ review.productTitle }}</NuxtLink>
      <template v-else>{{ review.authorName }}</template>
    </h3>
    <p>{{ review.text }}</p>
    <button v-if="removable" type="button" @click="emit('remove')">Remove review</button>
  </article>
</template>

<style scoped>
article { display: grid; justify-items: start; gap: 8px; padding: 22px 0; border-bottom: 1px solid var(--color-border); }
header { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; }
time { color: var(--color-ink-muted); }
h3 { font-size: 19px; }
h3 a:hover { text-decoration: underline; text-underline-offset: 4px; }
p { max-width: 68ch; overflow-wrap: anywhere; white-space: pre-line; }
button { padding: 4px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
