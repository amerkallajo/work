import { initWeld } from './welding.js'
import { initFilm } from './film.js'

const one = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// Keep the visitor in the current section when changing languages.
const header = one('.mast')
const menu = one('#primary-nav')
const toggle = one('.toggle')
const language = one('.languages button')
const options = one('#language-list')
const links = all('#primary-nav a')
const sections = links.map(link => one(link.hash))
const languages = all('#language-list a')
let currentSection

if (new URLSearchParams(location.search).has('noribbon')) {
  for (const link of languages) link.search = '?noribbon'
}

function setMenu(trigger) {
  toggle.setAttribute('aria-expanded', trigger === toggle)
  language.setAttribute('aria-expanded', trigger === language)
  options.hidden = trigger !== language
  menu.classList.toggle('open', trigger === toggle)
}
for (const trigger of [toggle, language]) {
  trigger.addEventListener('click', () => {
    setMenu(trigger.getAttribute('aria-expanded') === 'true' ? null : trigger)
  })
}
document.addEventListener('click', event => {
  if (!event.target.closest('.toggle, .languages button')) setMenu(null)
})
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(null)
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (!options.hidden) language.focus()
  else if (menu.classList.contains('open')) toggle.focus()
  setMenu(null)
})
matchMedia('(max-width: 1090px)').addEventListener('change', () => setMenu(null))

function trackSection() {
  const edge = header.offsetHeight + 75
  const next = Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= edge))
  header.classList.toggle('scrolled', scrollY > 10)
  if (next === currentSection) return
  links[currentSection]?.removeAttribute('aria-current')
  links[next].setAttribute('aria-current', 'location')
  currentSection = next
  for (const link of languages) link.hash = next ? sections[next].id : ''
}
trackSection()
window.addEventListener('scroll', trackSection, { passive: true })
window.addEventListener('resize', trackSection)

// Manual scene selection. The animation never advances the visitor's reading position.
const hero = one('.hero')
const rig = one('.rig')
const slides = all('.slide')
const scenes = all('.visual')
const selectors = all('[data-scene]')
const motion = one('.motion')
const weld = one('.robot canvas')
const rtl = document.documentElement.dir === 'rtl'
let index = 0

initWeld(weld)
initFilm()

function syncWeld() {
  weld.hidden = index !== 0 || hero.classList.contains('paused') || !!one('dialog[open]')
}
function showScene(number) {
  index = (number + slides.length) % slides.length
  slides.forEach((slide, i) => {
    slide.inert = i !== index
    scenes[i].classList.toggle('active', i === index)
    selectors[i].setAttribute('aria-pressed', i === index)
  })
  syncWeld()
}

for (const button of selectors) button.onclick = () => showScene(Number(button.dataset.scene))
for (const button of all('[data-step]')) button.onclick = () => showScene(index + Number(button.dataset.step))

hero.addEventListener('keydown', event => {
  if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return
  event.preventDefault()
  const direction = event.key === 'ArrowRight' ? 1 : -1
  showScene(index + direction * (rtl ? -1 : 1))
  selectors[index].focus({ preventScroll: true })
})

let start
hero.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null
}, { passive: true })
hero.addEventListener('touchend', event => {
  if (!start) return
  const dx = event.changedTouches[0].clientX - start.clientX
  const dy = event.changedTouches[0].clientY - start.clientY
  if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.6)) {
    showScene(index + Math.sign(dx) * (rtl ? 1 : -1))
  }
  start = null
}, { passive: true })

motion.onclick = () => {
  const paused = hero.classList.toggle('paused')
  motion.setAttribute('aria-label', paused ? motion.dataset.resume : motion.dataset.pause)
  syncWeld()
}
const finePointer = matchMedia('(pointer: fine) and (min-width: 761px)')
hero.addEventListener('pointermove', event => {
  if (reduced.matches || !finePointer.matches || hero.classList.contains('paused')) return
  const dx = event.clientX / innerWidth - .5
  const dy = event.clientY / innerHeight - .5
  rig.style.setProperty('--x', dx * (rtl ? -16 : 16) + 'px')
  rig.style.setProperty('--y', dy * 15 + 'px')
})
hero.addEventListener('pointerleave', () => {
  rig.style.removeProperty('--x')
  rig.style.removeProperty('--y')
})

// Pause the background renderer for both native dialogs and the on-demand film.
const dialogs = new MutationObserver(syncWeld)
dialogs.observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true })

const services = all('.service')
for (const service of services) {
  function highlight() {
    for (const item of services) item.classList.toggle('selected', item === service)
  }
  service.querySelector('.service-photo').onclick = () => service.querySelector('[data-open]').click()
  service.addEventListener('pointerenter', highlight)
  service.addEventListener('focusin', highlight)
}
for (const trigger of all('[data-open]')) {
  trigger.addEventListener('click', () => {
    const detail = one('#detail-' + trigger.dataset.open)
    detail.showModal()
    detail.scrollTop = 0
  })
}
for (const dialog of all('dialog')) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
}

const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('reveal')
    reveal.unobserve(entry.target)
  }
}, { rootMargin: '0px 0px -3% 0px' })
for (const item of all('.section-title, .service-grid, .about-grid > *, .split > *, .jobs, .signature')) {
  reveal.observe(item)
}

// Local request summary. No form data leaves the page unless the visitor shares it.
const form = one('#request-form')
const interest = one('#interest')
const heading = one('#contact h2')
const intro = one('.brief-intro')
const description = form.elements.description
const normalHeading = heading.textContent
const normalIntro = intro.textContent
const normalHint = description.placeholder

function updateRequest() {
  const career = interest.value === 'career'
  heading.textContent = career ? heading.dataset.career : normalHeading
  intro.textContent = career ? intro.dataset.career : normalIntro
  description.placeholder = career ? '' : normalHint
}
interest.addEventListener('change', updateRequest)
window.addEventListener('pageshow', updateRequest)
for (const link of all('a[href="#contact"]')) {
  link.addEventListener('click', () => {
    link.closest('dialog')?.close()
    if (link.dataset.interest) interest.value = link.dataset.interest
    else if (interest.value === 'career') interest.value = 'general'
    updateRequest()
  })
}

const summary = one('#request-dialog')
const request = one('#request-text')
const feedback = one('.request-feedback')
const copy = one('#request-copy')
const share = one('#request-share')
const required = [...form.querySelectorAll('[required]')]

function isContact(value) {
  if (value.includes('@')) return /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(value)
  return /^\+?[0-9٠-٩۰-۹]{7,15}$/u.test(value.replace(/[\s().\-\u200e\u200f]/g, ''))
}
function validate(field) {
  const value = field.value.trim()
  const invalid = !value || (field.name === 'contact' && !isContact(value))
  const error = document.getElementById(field.id + '-error')
  error.hidden = !invalid
  if (invalid) {
    field.setAttribute('aria-invalid', 'true')
    field.setAttribute('aria-describedby', error.id)
  } else {
    field.removeAttribute('aria-invalid')
    field.removeAttribute('aria-describedby')
  }
  return !invalid
}
for (const field of required) {
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) validate(field)
  })
}
form.addEventListener('submit', event => {
  event.preventDefault()
  const invalid = required.filter(field => !validate(field))
  if (invalid.length) return invalid[0].focus()
  const title = 'Damablitz – ' + interest.selectedOptions[0].text
  const fields = required.map(field => field.labels[0].textContent + '\n' + field.value.trim())
  request.value = [title, ...fields].join('\n\n')
  feedback.textContent = ''
  share.hidden = !navigator.share || (navigator.canShare && !navigator.canShare({ text: request.value }))
  summary.showModal()
  summary.scrollTop = request.scrollTop = 0
})
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(request.value)
    feedback.textContent = copy.dataset.success
  } catch {
    request.focus()
    request.select()
    feedback.textContent = copy.dataset.error
  }
}
one('#request-download').onclick = () => {
  const file = new Blob(['\uFEFF', request.value], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'Damablitz-' + interest.value + '.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
share.onclick = async () => {
  feedback.textContent = ''
  try {
    await navigator.share({ text: request.value })
  } catch (error) {
    if (error.name !== 'AbortError') feedback.textContent = share.dataset.error
  }
}
form.querySelector('[type=submit]').disabled = false
