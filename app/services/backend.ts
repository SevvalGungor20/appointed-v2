import type { CartLine } from '#shared/types/cart'
import type { Address, Order } from '#shared/types/order'
import type { Review, ReviewDraft } from '#shared/types/review'

export interface AccountUser {
  uid: string
  email: string
  name: string
}

/**
 * Uygulamanın bulut servisinden beklediği işlemler. Sayfalar ve store'lar Firebase'i
 * değil bu arayüzü bilir; testlerde yerine sahte bir sürüm konabilir.
 */
export interface Backend {
  onUserChange(callback: (user: AccountUser | null) => void): void
  signUp(name: string, email: string, password: string): Promise<AccountUser>
  signIn(email: string, password: string): Promise<AccountUser>
  signOut(): Promise<void>
  resetPassword(email: string): Promise<void>
  /** Oturumu açık üyenin görünen adını değiştirir */
  updateName(name: string): Promise<AccountUser>

  loadWishlist(uid: string): Promise<string[]>
  saveWishlist(uid: string, handles: string[]): Promise<void>
  /** Satırları cart store'u denetler, bu yüzden biçimi burada kesin değildir */
  loadCart(uid: string): Promise<unknown>
  saveCart(uid: string, lines: CartLine[]): Promise<void>

  saveOrder(uid: string, order: Order): Promise<void>
  /** En yeni sipariş önce */
  loadOrders(uid: string): Promise<Order[]>
  loadOrder(uid: string, number: string): Promise<Order | null>

  loadAddresses(uid: string): Promise<Address[]>
  /** Aynı kimlikle yeniden çağrılırsa adresi günceller */
  saveAddress(uid: string, address: Address): Promise<void>
  deleteAddress(uid: string, id: string): Promise<void>

  /** En yeni yorum önce. Yorumları misafirler de okuyabilir. */
  loadProductReviews(handle: string): Promise<Review[]>
  loadUserReviews(uid: string): Promise<Review[]>
  /** Üyenin bir üründe tek yorumu olur; ikinci kez yazarsa eskisi güncellenir */
  saveReview(review: ReviewDraft): Promise<void>
  deleteReview(id: string): Promise<void>

  subscribeNewsletter(email: string): Promise<void>
}
