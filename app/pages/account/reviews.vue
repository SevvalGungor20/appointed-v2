<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Your reviews', robots: 'noindex' })
const { reviews, status, refresh, remove } = useReviews({ mine: true })
</script>

<template>
  <AccountTemplate title="Your reviews" text="What you wrote about the products you know.">
    <LoadState
      :status="status"
      :empty="!reviews.length"
      what="Your reviews"
      empty-text="You haven't written any reviews yet."
      @retry="refresh()"
    >
      <ReviewItem
        v-for="review in reviews"
        :key="review.id"
        :review="review"
        show-product
        removable
        @remove="remove(review.id)"
      />
    </LoadState>
  </AccountTemplate>
</template>
