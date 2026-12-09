/** Giriş ve kayıt sayfalarında, kullanıcının geldiği adresi (?redirect=…) korur ve sonunda oraya döner. */
export function useAuthRedirect() {
  const { query } = useRoute()

  return {
    /** Giriş ve kayıt sayfaları arasında geçerken dönüş adresi kaybolmasın */
    linkTo: (path: string) => ({ path, query }),
    finish: () => navigateTo(safeRedirect(query.redirect), { replace: true }),
  }
}
