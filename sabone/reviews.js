// The bundled provider recreates these functions whenever it publishes review
// data. The review panels use them as effect dependencies, repeatedly fetching
// the same data. Forward to the latest implementation without changing identity.
import { r as React } from './assets/index-Buo5HeFr.js'
import { u as useOriginalReviews } from './assets/ReviewContext-CrXAk-BW.js?provider'
export * from './assets/ReviewContext-CrXAk-BW.js?provider'

function useReviews() {
  const reviews = useOriginalReviews()
  const current = React.useRef(reviews)
  React.useLayoutEffect(() => { current.current = reviews }, [reviews])
  const actions = React.useMemo(() => ({
    getSummary: (...args) => current.current.getSummary(...args),
    getFilteredProductReviews: (...args) => current.current.getFilteredProductReviews(...args),
    refreshReviews: (...args) => current.current.refreshReviews(...args)
  }), [])
  return { ...reviews, ...actions }
}

export { useReviews as u }
