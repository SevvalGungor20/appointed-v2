<script setup lang="ts">
import type { CampaignSummary } from '#shared/types/marketing'

usePageSeo({ title: 'Current Offers', description: 'Current offers and curated edits from Appointed.' })

const { apiBase } = useRuntimeConfig().public
const { data: campaigns, error } = await useFetch<CampaignSummary[]>(`${apiBase}/campaigns`)
if (!campaigns.value) throw pageError(error.value)
</script>

<template>
  <ContentTemplate title="Current Offers" intro="Offers and curated edits, all in one place.">
    <ul>
      <li v-for="campaign in campaigns" :key="campaign.slug"><CampaignCard :campaign="campaign" /></li>
    </ul>
  </ContentTemplate>
</template>

<style scoped>
ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(440px, 100%), 1fr));
  gap: 40px 24px;
  max-width: 1200px;
  margin-inline: auto;
}
</style>
