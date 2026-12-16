// Retain shared icons, hooks and dialog helpers used by the existing product pages.
export * from './assets/Footer-Dr-b-oK4.js?components'
import {
  r as React, l as Link, q as useLocation, V as saveLanguage,
  Z as useLocale, d as useCart, m as Head
} from './assets/index-Buo5HeFr.js'
import { u as useWishlist } from './assets/WishlistContext-FB9EOuKR.js'

const { createElement: h, useEffect, useRef, useState } = React
const icons = {
  search: 'M16.5 16.5 22 22 M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  heart: 'M12 21S2 14 2 8.5a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 22 8.5C22 14 12 21 12 21Z',
  bag: 'M4.6 7h14.8l1.2 14H3.4L4.6 7ZM8.5 9.5V6a3.5 3.5 0 1 1 7 0v3.5',
  menu: 'M2 8h20M2 16h20', close: 'M5 5l14 14M19 5 5 19',
  arrow: 'M2 12h19M14 5l7 7-7 7', plus: 'M4 12h16M12 4v16',
  detail: 'M5 19 19 5M5 5h14v14'
}

export function Icon({ name }) {
  return h('svg', {
    width: 21, height: 21, viewBox: '0 0 24 24', fill: 'none',
    'aria-hidden': true, stroke: 'currentColor', strokeWidth: 1.5,
    strokeLinecap: 'round', strokeLinejoin: 'round', className: 'sb-icon-' + name
  }, h('path', { d: icons[name] }))
}

function Header() {
  const { pathname, hash } = useLocation()
  const ar = useLocale() === 'ar'
  const { itemCount } = useCart()
  const { wishlistCount } = useWishlist()
  const [menu, setMenu] = useState(false)
  const toggle = useRef(null)
  const nav = useRef(null)
  const sections = [
    ['products-section', ar ? 'المجموعة' : 'Shop'],
    ['about-section', ar ? 'حكايتنا' : 'Our story'],
    ['contact-section', ar ? 'النشرة' : 'Newsletter']
  ]

  useEffect(() => {
    document.documentElement.dir = ar ? 'rtl' : 'ltr'
    setMenu(false)
    if (!hash) window.scrollTo(0, 0)
    else document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [pathname, hash, ar])

  useEffect(() => {
    if (!menu) return
    const outside = event => {
      if (!nav.current?.contains(event.target)) setMenu(false)
    }
    const escape = event => {
      if (event.key === 'Escape') {
        setMenu(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [menu])

  const action = (to, label, name, count) =>
    h(Link, { to, className: 'sb-tool sb-' + name, 'aria-label': label + (count ? ' (' + count + ')' : '') },
      h(Icon, { name }), count > 0 && h('span', null, count))
  return h('header', { className: 'sb-header', ref: nav },
    h(Head, null, h('link', { rel: 'icon', href: '/work/sabone/favicon.ico.png', type: 'image/png' })),
    h('div', { className: 'sb-wrap sb-nav' },
      h('button', {
        className: 'sb-tool sb-menu', ref: toggle, 'aria-controls': 'sb-links',
        'aria-label': ar ? 'القائمة' : 'Menu', 'aria-expanded': menu, onClick: () => setMenu(!menu)
      }, h(Icon, { name: menu ? 'close' : 'menu' })),
      h('nav', { id: 'sb-links', className: menu ? 'is-open' : '' },
        sections.map(([id, label]) => h(Link, {
          key: id, to: '/#' + id, onClick: () => {
            setMenu(false)
            if (pathname === '/') {
              const section = document.getElementById(id)
              if (section) section.focus({ preventScroll: true })
              if (hash === '#' + id) section?.scrollIntoView()
            }
          }
        }, label))),
      h(Link, { to: '/', className: 'sb-wordmark', lang: 'en', dir: 'ltr',
        onClick: () => window.scrollTo(0, 0) }, 'Sabone'),
      h('div', { className: 'sb-tools' },
        h('button', {
          className: 'sb-language', lang: ar ? 'en' : 'ar',
          onClick: () => { saveLanguage(ar ? 'en' : 'ar'); location.reload() }
        }, ar ? 'EN' : 'عربي'),
        action('/search', ar ? 'بحث' : 'Search products', 'search'),
        action('/wishlist', ar ? 'المفضلة' : 'View wishlist', 'heart', wishlistCount),
        action('/checkout', ar ? 'سلّة التسوّق' : 'View cart', 'bag', itemCount))),
    pathname === '/checkout' && h('p', { className: 'sb-preview' },
      ar ? 'نسخة تجريبية فقط. لا تُدخل بيانات حقيقية.' : 'Store preview only. Please use sample details. No orders will be placed.'))
}

function Footer() {
  const ar = useLocale() === 'ar'
  return h('footer', { className: 'sb-footer' },
    h('div', { className: 'sb-wrap' },
      h(Link, { className: 'sb-wordmark', to: '/', lang: 'en', dir: 'ltr',
        onClick: () => window.scrollTo(0, 0) }, 'Sabone'),
      h('div', null, ar ? 'جذورنا حلبية. نصنع في برلين.' : 'Rooted in Aleppo. Crafted in Berlin.'),
      h('div', null,
        h(Link, { to: '/search' }, ar ? 'بحث' : 'Search'),
        h(Link, { to: '/wishlist' }, ar ? 'المفضلة' : 'Wishlist'),
        h(Link, { to: '/checkout' }, ar ? 'السلّة' : 'Bag'))))
}

export { Header as N, Footer as F }
