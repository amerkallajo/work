// The hosted demo has no orders API. Never load a third-party SDK, render
// payment fields or signal payment success. Keep the bundle's named exports.
import { r as React, Z as useLocale } from './assets/index-Buo5HeFr.js'

function Preview() {
  const ar = useLocale() === 'ar'
  return React.createElement('p', { role: 'status' }, ar
    ? 'تنتهي التجربة هنا. لا يمكن إجراء أي عملية دفع.'
    : 'This is the end of the preview. Payments are disabled.')
}

const loadPaymentClient = async () => null
// The same export is a React component in PayPal and a lazy module in Stripe.
Preview.default = Preview
const lazyPreview = { default: Preview }
export { loadPaymentClient as l, Preview as E, Preview as S, Preview as P, Preview as a, lazyPreview as b }
