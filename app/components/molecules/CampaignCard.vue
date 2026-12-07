<script setup lang="ts">
import type { CampaignSummary } from '#shared/types/marketing'

defineProps<{ campaign: CampaignSummary }>()
</script>

<template>
  <NuxtLink :to="`/campaigns/${campaign.slug}`" class="campaign">
    <img :src="campaign.image" alt="" width="1600" height="1000" loading="lazy">
    <p class="label-text">{{ campaign.eyebrow }}</p>
    <h2>{{ campaign.title }}</h2>
    <p>{{ campaign.text }}</p>
  </NuxtLink>
</template>

<style scoped>
.campaign { display: grid; gap: 10px; }
img { width: 100%; margin-bottom: 8px; }
.label-text { font-size: 11px; color: var(--color-ink-muted); }
h2 { font-size: 26px; }
.campaign:hover h2 { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }
</style>
