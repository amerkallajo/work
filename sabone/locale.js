// Apply a portfolio link's choice once, before the storefront reads its locale.
// The store's own language button saves a new choice and reloads the same page.
(() => {
  const url = new URL(location.href)
  const lang = url.searchParams.get('lang')
  if (lang !== 'ar' && lang !== 'en') return
  try {
    localStorage.setItem('sabone-locale', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    url.searchParams.delete('lang')
    history.replaceState(history.state, '', url)
  } catch {
    // Let the store use its normal browser-language fallback.
  }
})()
