import type { ArtKind, PageKind } from '../art/shapes'

/** Ürünün kısa tanımı. Varyantları, fiyatları ve görselleri scripts/generate-catalog.ts bundan üretir. */
export interface ProductSource {
  handle: string
  title: string
  brand: string
  description: string
  /** Kuruş (cent); monogram ek ücreti hariç */
  price: number
  /** Kapak çizimi (scripts/art/shapes.ts) */
  art: ArtKind
  /** Kapaktaki yaldız yazı */
  label?: string
  /** Verilirse ikinci görsel açık defterdir, verilmezse yakın çekim */
  page?: PageKind
  isNew?: true
  /** Ürün sayfasındaki "Details" bölümü. "Layout" değeri planlayıcı filtresinde seçenek olur. */
  details?: Record<string, string>
  colors?: string[]
  /** `colors` içinden sınırlı üretim olanlar; ürün sayfasında ayrı başlıkta durur */
  limited?: string[]
  /** Çizimin rengi; yalnızca renk seçeneği olmayan ürünlerde */
  tone?: string
  interiors?: string[]
  /** Renk dışındaki seçenek ve her değerin fiyatı, ör. hediye kartı tutarı */
  choice?: { name: string; prices: Record<string, number> }
  monogram?: true
  /** true: tamamı tükendi. Dizi: "Matcha" ya da "Matcha/Grid" gibi tükenen seçimler */
  soldOut?: true | string[]
  collections: string[]
}
