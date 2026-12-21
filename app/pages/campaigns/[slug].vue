<script setup lang="ts">
import type { CampaignResponse } from '#shared/types/marketing'

const { apiBase } = useRuntimeConfig().public
const slug = encodeURIComponent(String(useRoute().params.slug))
const { data, error } = await useFetch<CampaignResponse>(`${apiBase}/campaigns/${slug}`)
const campaign = data.value
if (!campaign) throw pageError(error.value)

usePageSeo({ title: campaign.title, description: campaign.text })
</script>

<template>
  <ContentTemplate :title="campaign.title" :eyebrow="campaign.eyebrow" :intro="campaign.text" :image="campaign.image">
    <div class="campaign">
      <p v-if="campaign.code" class="campaign__code">Use code <strong>{{ campaign.code }}</strong></p>
      <ProductGrid :products="campaign.products" />
      <section>
        <h2>Terms</h2>
        <ul><li v-for="term in campaign.terms" :key="term">{{ term }}</li></ul>
      </section>
    </div>
  </ContentTemplate>
</template>

<style scoped>
.campaign { display: grid; gap: 56px; max-width: 1336px; margin-inline: auto; }
.campaign__code { justify-self: center; padding: 14px 28px; background: var(--color-widget); font-size: 18px; }
section { max-width: 640px; }
h2 { margin-bottom: 14px; font-size: 24px; }
li { padding: 8px 0; border-bottom: 1px solid var(--color-border); }
</style>
