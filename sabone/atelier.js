import {
  r as React, l as Link, m as Head, Z as useLocale, u as useProducts,
  p as catalog, d as useCart
} from './assets/index-Buo5HeFr.js'
import { N as Header, F as Footer, H as Heart, Icon } from './navigation.js'
import { u as useWishlist } from './assets/WishlistContext-FB9EOuKR.js'
import { D as Dialog, i as Trigger } from './assets/use-mobile-QvjHe6f8.js'
import { u as useBundles } from './assets/BundleContext-Bt_8el6w.js'
import ProductDialog from './assets/ProductDialog-CnosScn0.js'
import {
  L as Recommended, a as Recent, b as Trending
} from './assets/LazyComponents-DPCoRXpP.js'

const { createElement: h, useState, useRef } = React
const featured = ['rose-clay', 'white-misk', 'royal-oud'].map(id => catalog.find(p => p.id === id))
const names = {
  'rose-clay': 'صابون الورد والطين', 'white-misk': 'صابون المسك الأبيض',
  'royal-oud': 'صابون العود الملكي', 'lemon-verbena': 'صابون اللويزة',
  'hair-growth': 'صابون العناية بالشعر', 'herbal-hammam': 'صابون الحمّام بالأعشاب',
  'scalp-rescue': 'شامبو العناية بفروة الرأس', 'sensitive-scalp': 'شامبو للفروة الحسّاسة',
  'shine-silk': 'شامبو اللمعان والنعومة'
}
const nameOf = (p, ar) => ar && names[p.id] || p.name
const price = amount => h('bdi', { dir: 'ltr' }, '$' + amount.toFixed(2))
const two = n => String(n).padStart(2, '0')

function Hero({ ar }) {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const product = featured[index]
  const move = delta => setIndex(i => (i + delta + featured.length) % featured.length)
  const swipe = event => {
    if (!start.current) return
    const finger = event.changedTouches[0]
    const dx = finger.clientX - start.current.clientX
    const dy = finger.clientY - start.current.clientY
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) move((dx < 0) !== ar ? 1 : -1)
    start.current = null
  }
  return h('section', { className: 'sb-hero' },
    h('div', { className: 'sb-intro' },
      h('p', { className: 'sb-kicker' }, ar ? 'صناعة يدوية من وحي حلب' : 'Handcrafted  ·  Aleppo to Berlin'),
      h('h1', null, ar ? 'طقوس' : 'Nature', ' ', h('em', null, ar ? 'من الطبيعة' : 'in Ritual')),
      h('p', { className: 'sb-note' }, ar
        ? 'صابون وشامبو يدويّ الصنع من وحي حمّامات حلب، بعطور الورد والمسك الأبيض والعود.'
        : 'Rose, white musk and oud. Our soaps and shampoos bring the scents of Aleppo’s hammams to your daily routine.'),
      h('a', { className: 'sb-cta', href: '#products-section' },
        ar ? 'اكتشف المجموعة' : 'Explore the collection', h(Icon, { name: 'arrow' }))),
    h('div', {
      className: 'sb-feature', role: 'group', 'aria-label': ar ? 'منتجات مختارة' : 'Featured soaps',
      onTouchStart: e => { start.current = e.touches.length === 1 ? e.touches[0] : null },
      onTouchEnd: swipe
    },
      h(Link, { to: '/product/' + product.id, className: 'sb-feature-link' },
        h('img', { key: product.id, alt: '', src: product.image, fetchpriority: 'high' }),
        h('span', { className: 'sb-caption', 'aria-live': 'polite', 'aria-atomic': true },
          h('span', { dir: 'ltr', className: 'sb-edition' }, two(index + 1), h('i'), two(featured.length)),
          h('span', { className: 'sb-feature-name' }, nameOf(product, ar), h(Icon, { name: 'detail' })))),
      h('div', { className: 'sb-pager' },
        h('button', { 'aria-label': ar ? 'السابق' : 'Previous soap', onClick: () => move(-1) }, h(Icon, { name: 'arrow' })),
        h('button', { 'aria-label': ar ? 'التالي' : 'Next soap', onClick: () => move(1) }, h(Icon, { name: 'arrow' })))),
    h('div', { className: 'sb-stamp', 'aria-hidden': true },
      h('img', { src: '/work/sabone/favicon.ico.png', alt: '', width: 110, height: 110 })))
}

function Product({ p, ar }) {
  const { addItem } = useCart()
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  const saved = isInWishlist(p.id)
  const title = nameOf(p, ar)
  const add = () => addItem(p, 1)
  const toggle = () => saved ? removeFromWishlist(p.id) : addToWishlist(p)
  return h('article', { className: 'sb-product' },
    h('div', { className: 'sb-card-photo' },
      h(Dialog, null,
        h(Trigger, { asChild: true },
          h('button', { className: 'sb-zoom', 'aria-label': (ar ? 'عرض تفاصيل ' : 'Quick view · ') + title },
            h('img', { src: p.image, alt: '', loading: 'lazy', decoding: 'async' }),
            h('span', null, ar ? 'نظرة سريعة' : 'Quick view'))),
        h(ProductDialog, { product: p, onAddToCart: add })),
      h('button', {
        className: 'sb-save', 'aria-pressed': saved, onClick: toggle,
        'aria-label': (ar ? 'المفضلة · ' : 'Wishlist · ') + title
      }, h(Heart, { size: 18, fill: saved ? 'currentColor' : 'none' }))),
    h('div', { className: 'sb-description' },
      h('div', null,
        h('h3', null, h(Link, { to: '/product/' + p.id }, title)),
        h('p', null, price(p.price))),
      h('button', { className: 'sb-add', 'aria-label': (ar ? 'أضف إلى السلّة · ' : 'Add to bag · ') + title, onClick: add },
        h(Icon, { name: 'plus' }))))
}

function Collection({ ar }) {
  const { products, loading } = useProducts()
  const [filter, setFilter] = useState('all')
  const filters = [
    ['all', ar ? 'الكل' : 'All'],
    ['bar', ar ? 'الصابون' : 'Soap bars'],
    ['liquid', ar ? 'الشامبو' : 'Shampoos']
  ]
  const items = (loading ? catalog : products).filter(p => filter === 'all' || filter === p.type)
  return h('section', { id: 'products-section', tabIndex: -1, className: 'sb-wrap sb-collection' },
    h('div', { className: 'sb-collection-head' },
      h('div', null,
        h('p', { className: 'sb-kicker' }, ar ? 'للشعر والجسم' : 'For hair & body'),
        h('h2', null, ar ? 'المجموعة' : 'The collection', h('sup', { 'aria-live': 'polite' }, two(items.length)))),
      h('div', { className: 'sb-filter', role: 'group', 'aria-label': ar ? 'تصفية' : 'Filter products' },
        filters.map(([id, label]) => h('button', { key: id, onClick: () => setFilter(id), 'aria-pressed': filter === id }, label)))),
    h('div', { className: 'sb-grid' }, items.map(p => h(Product, { p, key: p.id, ar }))),
    h('details', { className: 'sb-more' },
      h('summary', null, ar ? 'اكتشف اقتراحات أخرى' : 'Recommendations & recently viewed'),
      h(Recommended, { maxVisible: 4 }), h(Recent, { maxVisible: 4 }), h(Trending, { maxVisible: 4 })))
}

// Bundle actions add individual catalog items. Show the same subtotal as the cart.
function Sets({ ar }) {
  const { bundles } = useBundles()
  const { addItem } = useCart()
  const arabic = {
    'morning-glow': ['إشراقة الصباح', 'ابدأ صباحك برائحة اللويزة والورد.'],
    'scalp-healing': ['ثلاثية العناية بالشعر', 'نوعان من الشامبو وصابون للعناية بالشعر.'],
    'ritual-senses': ['طقوس العطر', 'ثلاث روائح تجمع الأعشاب والعود والمسك.']
  }
  return h('section', { id: 'bundles-section', className: 'sb-sets' },
    h('div', { className: 'sb-wrap' },
      h('p', { className: 'sb-kicker' }, ar ? 'ثلاث قطع في كل مجموعة' : 'Three pieces in each set'),
      h('h2', null, ar ? 'مجموعات العناية' : 'Ritual sets'),
      h('div', { className: 'sb-set-grid' }, bundles.map(set => {
        const [title, note] = ar && arabic[set.id] || [set.name, set.description]
        return h('article', { key: set.id },
          h('img', { loading: 'lazy', src: set.image, alt: title }),
          h('h3', null, title),
          h('p', null, note),
          h('details', null,
            h('summary', null, ar ? 'محتويات المجموعة' : 'Inside the set'),
            set.products.map(p => h(Link, { key: p.id, to: '/product/' + p.id },
              nameOf(p, ar), price(p.price)))),
          h('button', { onClick: () => set.products.forEach(p => addItem(p, 1)) },
            ar ? 'أضف المجموعة' : 'Add set to bag', price(set.originalPrice)))
      }))))
}

function Story({ ar }) {
  const answers = ar ? [
    ['كيف تصنعون الصابون؟', 'نصنع الصابون يدوياً على دفعات صغيرة، باستخدام زيوت نباتية وأساليب متوارثة في صناعة الصابون الحلبي.'],
    ['هل لديكم منتجات للبشرة الحسّاسة؟', 'تضمّ المجموعة شامبو للفروة الحسّاسة. راجع مكوّنات كل منتج قبل اختياره.'],
    ['كم تدوم قطعة الصابون؟', 'عادةً ما تدوم من أربعة إلى ستة أسابيع عند استخدامها يومياً. ضعها على حامل يصرّف الماء بين الاستخدامات.'],
    ['ما نوع التغليف المستخدم؟', 'نستخدم عبوات قابلة لإعادة التدوير أو للتحلل العضوي.'],
    ['هل يتوفر الشحن الدولي؟', 'هذه نسخة عرض للمتجر. لا يتم إرسال أي طلبات أو تحصيل أي مبالغ.'],
    ['ما مدة صلاحية المنتجات؟', 'تدوم قطع الصابون عادةً من ١٢ إلى ١٨ شهراً، والشامبو نحو ١٢ شهراً بعد فتحه. احفظها بعيداً عن الشمس والرطوبة.']
  ] : [
    ['How are the bars made?', 'We make the bars by hand in small batches using plant oils and traditional soapmaking methods from Aleppo.'],
    ['What about sensitive skin?', 'The range includes Sensitive Scalp Shampoo. Open a product’s quick view to check its full list of ingredients.'],
    ['How long does a bar last?', 'A bar typically lasts four to six weeks with daily use. Leave it on a draining soap dish to dry between washes.'],
    ['What packaging do you use?', 'We use packaging that can be recycled or composted.'],
    ['Can I order internationally?', 'This storefront is an interactive portfolio demo. No payments are taken and no orders are shipped.'],
    ['How should I store the products?', 'Keep them in a cool, dry place away from sunlight. Bars typically keep for 12 to 18 months and liquid shampoos for around 12 months after opening.']
  ]
  return h('section', { id: 'about-section', tabIndex: -1, className: 'sb-story' },
    h('div', { className: 'sb-wrap' },
      h('div', null,
        h('p', { className: 'sb-kicker' }, ar ? 'حكايتنا' : 'Our story'),
        h('h2', null, ar ? 'من حلب إلى برلين' : 'Aleppo to Berlin'),
        h('p', null, ar
          ? 'من رائحة زيت الزيتون إلى دفء الحمّام الحلبي، نحمل ذكريات حلب إلى مشغلنا في برلين. نصنع الصابون بأيدينا على دفعات صغيرة، ونعطّره بالورد والأعشاب والعود.'
          : 'The warmth of the hammam, the scent of olive oil, a bar pressed with a maker’s mark. We bring those memories of Aleppo to our workshop in Berlin, blending plant oils with rose, herbs and oud in small batches by hand.')),
      h('div', null,
        h('h3', null, ar ? 'أسئلة شائعة' : 'Frequently asked questions'),
        answers.map(([q, a]) => h('details', { key: q }, h('summary', null, q), h('p', null, a))))))
}

function Contact({ ar }) {
  const [sent, setSent] = useState(false)
  return h('section', { className: 'sb-contact', id: 'contact-section', tabIndex: -1 },
    h('div', { className: 'sb-wrap' },
      h('div', null,
        h('h2', null, ar ? 'رسائل من صابونة' : 'Letters from Sabone'),
        h('p', null, ar ? 'اكتشف عطورنا الموسمية وطقوس العناية.' : 'Seasonal scents, new releases and rituals from our workshop.')),
      h('form', { onSubmit: event => { event.preventDefault(); event.currentTarget.reset(); setSent(true) } },
        h('div', null,
          h('input', { type: 'email', autoComplete: 'off', required: true,
            placeholder: 'name@example.com', 'aria-label': ar ? 'البريد الإلكتروني' : 'Email address', onChange: () => setSent(false) }),
          h('button', null, ar ? 'اشترك' : 'Subscribe', h(Icon, { name: 'arrow' }))),
        h('p', { role: 'status' }, sent
          ? (ar ? 'اكتملت التجربة. لم يُحفظ أي عنوان.' : 'Preview complete. No address was saved.')
          : (ar ? 'نسخة تجريبية فقط. استخدم عنوانًا تجريبيًا.' : 'Demo only. Use a sample email address.')))))
}

export default function Atelier() {
  const ar = useLocale() === 'ar'
  return h('div', { id: 'products', className: 'sb-shop', dir: ar ? 'rtl' : 'ltr' },
    h(Head, null,
      h('title', null, ar ? 'صابونة | صابون وشامبو يدويّ الصنع' : 'Sabone | Handcrafted soaps & shampoos'),
      h('meta', { name: 'robots', content: 'noindex,nofollow' })),
    h(Header),
    h('main', null, h(Hero, { ar }), h(Collection, { ar }),
      h(Sets, { ar }), h(Story, { ar }),
      h(Contact, { ar })),
    h(Footer))
}
