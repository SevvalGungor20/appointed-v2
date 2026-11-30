/** Kampanyalar ve ana sayfa afişi. HTTP'den habersizdir. */
import type { Banner, Campaign, CampaignResponse, CampaignSummary } from '../shared/types/marketing'
import { summariesOf } from './catalog'
import { readData } from './data'

const campaigns = readData<Campaign[]>('campaigns.json')
export const banners = readData<Banner[]>('banners.json')

export function listCampaigns(): CampaignSummary[] {
  return campaigns.map(({ productHandles: _handles, terms: _terms, ...summary }) => summary)
}

export function findCampaign(slug: string): CampaignResponse | undefined {
  const campaign = campaigns.find((c) => c.slug === slug)
  if (!campaign) return undefined
  const { productHandles, ...rest } = campaign
  return { ...rest, products: summariesOf(productHandles) }
}
