/**
 * Backend arayüzünün Firebase ile karşılığı. Firebase SDK'sı yalnızca bu dosyada geçer
 * ve sayfa açıldıktan sonra yüklenir (bkz. plugins/user-data.client.ts).
 */
import { initializeApp } from 'firebase/app'
import {
  browserLocalPersistence,
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  indexedDBLocalPersistence,
  initializeAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import {
  collection,
  connectFirestoreEmulator,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  type QueryConstraint,
} from 'firebase/firestore/lite'
import type { Address, Order } from '#shared/types/order'
import type { Review } from '#shared/types/review'
import type { AccountUser, Backend } from './backend'

export interface FirebaseConfig {
  apiKey: string
  authDomain: string
  projectId: string
  appId: string
}

/** Yerel emülatörün adı; "demo-" ile başladığı için gerçek Firebase'e hiç bağlanmaz */
const DEMO_CONFIG = { apiKey: 'demo', projectId: 'demo-appointed' }

const toAccountUser = (user: User): AccountUser => ({
  uid: user.uid,
  email: user.email ?? '',
  name: user.displayName ?? '',
})

export function createFirebaseBackend(config: FirebaseConfig, useEmulator: boolean): Backend {
  const app = initializeApp(useEmulator ? DEMO_CONFIG : config)
  // getAuth() yerine: o, kullanılmayan Google/Facebook girişi için ek betikler indirir
  const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] })
  const db = getFirestore(app)
  if (useEmulator) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }

  /** Sıralama burada yapılır: eşitlik + sıralama sorgusu Firestore'da ayrıca dizin kurmayı gerektirirdi */
  async function findReviews(filter: QueryConstraint): Promise<Review[]> {
    const { docs } = await getDocs(query(collection(db, 'reviews'), filter, limit(100)))
    return docs
      .map((d) => {
        const { createdAt, ...review } = d.data()
        const date = createdAt instanceof Timestamp ? createdAt.toDate() : new Date(0)
        // Biçimi firestore.rules yazarken denetler
        return { ...review, id: d.id, createdAt: date.toISOString() } as Review
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  return {
    onUserChange(callback) {
      onAuthStateChanged(auth, (user) => callback(user && toAccountUser(user)))
    },
    async signUp(name, email, password) {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(user, { displayName: name })
      return toAccountUser(user)
    },
    async signIn(email, password) {
      return toAccountUser((await signInWithEmailAndPassword(auth, email, password)).user)
    },
    signOut: () => signOut(auth),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
    async updateName(name) {
      const user = auth.currentUser
      if (!user) throw new Error('No signed-in user')
      await updateProfile(user, { displayName: name })
      return toAccountUser(user)
    },

    async loadWishlist(uid) {
      const wishlist: unknown = (await getDoc(doc(db, 'users', uid))).data()?.wishlist
      return Array.isArray(wishlist) ? wishlist.filter((h) => typeof h === 'string') : []
    },
    saveWishlist: (uid, handles) => setDoc(doc(db, 'users', uid), { wishlist: handles }),

    loadCart: async (uid) => (await getDoc(doc(db, 'carts', uid))).data()?.lines,
    saveCart: (uid, lines) => setDoc(doc(db, 'carts', uid), { lines, updatedAt: serverTimestamp() }),

    saveOrder: (uid, order) => setDoc(doc(db, 'users', uid, 'orders', order.number), order),
    async loadOrders(uid) {
      const orders = query(collection(db, 'users', uid, 'orders'), orderBy('createdAt', 'desc'), limit(50))
      // Biçimi firestore.rules yazarken denetler
      return (await getDocs(orders)).docs.map((d) => d.data() as Order)
    },
    async loadOrder(uid, number) {
      const order = await getDoc(doc(db, 'users', uid, 'orders', number))
      return order.exists() ? (order.data() as Order) : null
    },

    async loadAddresses(uid) {
      const { docs } = await getDocs(query(collection(db, 'users', uid, 'addresses'), limit(20)))
      return docs.map((d) => ({ ...d.data(), id: d.id }) as Address)
    },
    saveAddress: (uid, { id, ...address }) => setDoc(doc(db, 'users', uid, 'addresses', id), address),
    deleteAddress: (uid, id) => deleteDoc(doc(db, 'users', uid, 'addresses', id)),

    loadProductReviews: (handle) => findReviews(where('productHandle', '==', handle)),
    loadUserReviews: (uid) => findReviews(where('userId', '==', uid)),
    // Belge adı ürün + üye: aynı üye aynı ürüne ikinci bir yorum ekleyemez
    saveReview: (review) =>
      setDoc(doc(db, 'reviews', `${review.productHandle}_${review.userId}`), { ...review, createdAt: serverTimestamp() }),
    deleteReview: (id) => deleteDoc(doc(db, 'reviews', id)),

    async subscribeNewsletter(email) {
      // Belge adı e-postanın kendisi: aynı adres ikinci kez yazılırsa kayıt çoğalmaz
      const id = email.trim().toLowerCase()
      await setDoc(doc(db, 'newsletter', id), { email: id, createdAt: serverTimestamp() })
    },
  }
}
