<script setup lang="ts">
import type { ReviewForm } from '#shared/types/review'

const { product } = defineProps<{ product: { handle: string; title: string } }>()

const auth = useAuthStore()
const ui = useUiStore()
const { reviews, available, average, own, status, refresh, save, remove } = useReviews({ product })

const writing = ref(false)
const pending = ref(false)

function startWriting() {
  if (auth.user) writing.value = !writing.value
  else ui.open('login')
}
async function onSave(form: ReviewForm) {
  pending.value = true
  if (await save(form)) writing.value = false
  pending.value = false
}
</script>

<template>
  <section id="reviews" class="reviews">
    <header>
      <div>
        <h2>Customer Reviews</h2>
        <p v-if="reviews.length" class="reviews__average">
          <StarRating :value="average" />
          {{ average.toFixed(1) }} from {{ reviews.length }} review{{ reviews.length === 1 ? '' : 's' }}
        </p>
      </div>
      <BaseButton v-if="available" variant="widget" :aria-expanded="writing" @click="startWriting">
        {{ writing ? 'Cancel' : own ? 'Edit your review' : 'Write a review' }}
      </BaseButton>
    </header>

    <ReviewForm v-if="writing && auth.user" class="reviews__form" :existing="own" :pending="pending" @save="onSave" />

    <p v-if="!available">Reviews are not available right now.</p>
    <LoadState
      v-else
      :status="status"
      :empty="!reviews.length"
      what="Reviews"
      empty-text="No reviews yet. Be the first to write one."
      @retry="refresh()"
    >
      <ReviewItem
        v-for="review in reviews"
        :key="review.id"
        :review="review"
        :removable="review.userId === auth.user?.uid"
        @remove="remove(review.id)"
      />
    </LoadState>
  </section>
</template>

<style scoped>
.reviews { max-width: 1000px; margin-inline: auto; padding: 72px var(--gutter); scroll-margin-top: 120px; }
header { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 24px; }
h2 { font-size: 32px; }
.reviews__average { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 10px; }
.reviews__form { max-width: 560px; margin-bottom: 32px; padding: 24px; background: var(--color-surface); }
</style>
