import { mark, fruit, paint } from './artwork.js';

const copy = {
  en: {
    back: 'Portfolio',
    lang: 'Language',
    tag: 'Beverage identity · Independent concept',
    intro:
      'A citrus soda family built around one hand-drawn wordmark. Pick a flavour to see how its colours travel from the shelf to the street.',
    formats: 'Applications',
    views: ['Packaging', 'Poster', 'Brand kit'],
    flavour: 'Flavour',
    names: ['Orange', 'Lime', 'Grapefruit'],
    slogans: ['A little more sunshine.', 'A sharp little spark.', 'The pink side of citrus.'],
    notes: [
      'A slice wraps around the can. Each flavour has its own number and name so the range stays easy to tell apart without colour.',
      'On the launch poster, the slice grows beyond the edges. The light lettering stands out against the darkest colour from the can.',
      'The slanted letters suggest movement. A citrus wheel, a leaf and four colour swatches complete the kit. Download the original vector wordmark.',
    ],
    save: 'Save',
    share: 'Copy link',
    done: 'Link copied',
    credit: 'Design by Amer Kallajo',
    email: 'Discuss a brand identity',
    fallback: 'Select the link and copy it',
  },
  de: {
    back: 'Portfolio',
    lang: 'Sprache',
    tag: 'Getränkedesign · Freies Konzept',
    intro:
      'Eine handgezeichnete Wortmarke für drei Zitruslimonaden. Wählen Sie eine Sorte und sehen Sie, wie die Farben auf der Dose und im Stadtbild wirken.',
    formats: 'Anwendungen',
    views: ['Verpackung', 'Plakat', 'Designvorlagen'],
    flavour: 'Sorte',
    names: ['Orange', 'Limette', 'Grapefruit'],
    slogans: ['Sonne zum Trinken.', 'Prickelt schön sauer.', 'Zitrus kann auch rosa.'],
    notes: [
      'Eine Zitrusscheibe umschließt die Dose. Name und Nummer machen jede Sorte auch ohne Farbe erkennbar.',
      'Auf dem Plakat ragt die Frucht über den Rand hinaus. Die helle Schrift hebt sich vom dunkelsten Farbton der Dose ab.',
      'Die geneigte Schrift bringt Bewegung ins Logo. Fruchtscheibe, Blatt und vier Farben ergänzen die Wortmarke. Das Logo steht als Vektorgrafik zum Download bereit.',
    ],
    save: 'Speichern',
    share: 'Link kopieren',
    done: 'Link kopiert',
    credit: 'Design von Amer Kallajo',
    email: 'Markendesign anfragen',
    fallback: 'Link auswählen und kopieren',
  },
  ar: {
    back: 'الأعمال',
    lang: 'اللغة',
    tag: 'هوية مشروبات · مشروع تصوّري مستقل',
    intro:
      'ثلاث نكهات من مشروبات الحمضيات الغازية يجمعها شعار مرسوم باليد. اختر نكهة لترى كيف تنتقل ألوانها من العبوة إلى ملصق الشارع.',
    formats: 'تطبيقات الهوية',
    views: ['العبوة', 'الملصق', 'عناصر الهوية'],
    flavour: 'النكهة',
    names: ['برتقال', 'ليمون أخضر', 'جريب فروت'],
    slogans: ['شمس في كل رشفة', 'انتعاش بطعم الليمون', 'للحمضيات لون وردي'],
    notes: [
      'تلتفّ شريحة الفاكهة حول العبوة. ولكل نكهة اسم ورقم يسهّلان تمييزها حتى من دون الاعتماد على اللون.',
      'تمتد شرائح الفاكهة خارج إطار الملصق، ويظهر الشعار الفاتح على خلفية من أغمق درجات لون العبوة.',
      'تمنح الحروف المائلة الشعار إحساساً بالحركة. وتكتمل الهوية بشريحة فاكهة وورقة وأربعة ألوان. يمكنك تنزيل الشعار بصيغة متجهة.',
    ],
    save: 'تنزيل',
    share: 'نسخ الرابط',
    done: 'نُسخ الرابط',
    credit: 'تصميم عامر قلاجو',
    email: 'ناقش هوية مشروعك',
    fallback: 'حدّد الرابط وانسخه',
  },
};
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const query = new URLSearchParams(location.search);
const requested = query.get('lang') || navigator.language.slice(0, 2);
const lang = Object.hasOwn(copy, requested) ? requested : 'en';
const ui = copy[lang];
const fruits = Object.keys(fruit);
const views = ['pack', 'poster', 'kit'];
let choice = Math.max(0, fruits.indexOf(query.get('fruit')));
let page = Math.max(0, views.indexOf(query.get('view')));
const path = lang === 'ar' ? '/' : '/portfolio/' + lang + '/';
const canvas = $('canvas');
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
document.title = 'Rillo · ' + ui.tag;
$('#back').href = path + '#project-rillo';
$('#back span').textContent = ui.back;
$('nav').ariaLabel = ui.lang;
$('nav [lang=' + lang + ']').setAttribute('aria-current', 'page');
for (const id of ['tag', 'intro', 'credit', 'email']) $('#' + id).textContent = ui[id];
$('#email').href = 'mailto:amerkallajo123@gmail.com?subject=' + encodeURIComponent(ui.email + ' · Rillo');
$('.tabs').ariaLabel = ui.formats;
$('.choices').ariaLabel = ui.flavour;
all('[data-view]').forEach((el, i) => {
  el.textContent = ui.views[i];
  el.onclick = () => {
    page = i;
    render(true);
  };
});
all('[data-fruit]').forEach((el, i) => {
  el.textContent = ui.names[i];
  el.style.setProperty('--color', fruit[fruits[i]][0]);
  el.onclick = () => {
    choice = i;
    render(true);
  };
});
function address(code) {
  const search = new URLSearchParams({ lang: code, fruit: fruits[choice], view: views[page] });
  return location.origin + location.pathname + '?' + search;
}
function art() {
  paint(canvas, fruits[choice], views[page], ui.slogans[choice], lang);
}
function render(changed) {
  const [, paper, ink] = fruit[fruits[choice]];
  document.body.style.setProperty('--paper', paper);
  document.body.style.setProperty('--ink', ink);
  $('h1 svg').innerHTML = '<path fill="currentColor" fill-rule="evenodd" d="' + mark + '"/>';
  all('nav a').forEach((el) => (el.href = address(el.lang)));
  all('[data-view]').forEach((el, i) => el.setAttribute('aria-pressed', String(i === page)));
  all('[data-fruit]').forEach((el, i) => el.setAttribute('aria-pressed', String(i === choice)));
  $('#note').textContent = ui.notes[page];
  $('#copy').textContent = ui.share;
  $('#save').textContent = ui.save + ' ' + (page === 2 ? 'SVG' : 'PNG');
  $('#url').hidden = true;
  const desc =
    'Rillo · ' +
    ui.names[choice] +
    ' · ' +
    ui.views[page] +
    ' · ' +
    (page === 1
      ? ui.slogans[choice]
      : page === 2
        ? fruit[fruits[choice]].slice(0, 4).join(' · ')
        : ui.notes[page]);
  canvas.setAttribute('aria-label', desc);
  if (changed) {
    history.replaceState(null, '', address(lang));
    $('[role=status]').textContent = desc;
  }
  art();
}
$('#copy').onclick = async () => {
  const url = address(lang);
  try {
    await navigator.clipboard.writeText(url);
    $('#copy').textContent = ui.done;
    $('[role=status]').textContent = ui.done;
  } catch {
    const input = $('#url');
    input.hidden = false;
    input.value = url;
    input.ariaLabel = ui.fallback;
    input.select();
    $('[role=status]').textContent = ui.fallback;
  }
};
function download(blob, name) {
  const el = document.createElement('a');
  el.href = URL.createObjectURL(blob);
  el.download = name;
  el.click();
  setTimeout(() => URL.revokeObjectURL(el.href), 30000);
}
$('#save').onclick = () => {
  const key = fruits[choice];
  if (page === 2) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 124"><title>Rillo</title><path fill="' +
      fruit[key][2] +
      '" fill-rule="evenodd" d="' +
      mark +
      '"/></svg>';
    download(new Blob([svg], { type: 'image/svg+xml' }), 'rillo-' + key + '-logo.svg');
  } else {
    const filename = ['rillo', key, views[page], lang].join('-') + '.png';
    canvas.toBlob((blob) => download(blob, filename));
  }
};
render(false);
$('#save').disabled = true;
Promise.allSettled([document.fonts.load('700 36px Space'), document.fonts.load('700 36px Alex', 'ع')]).then(
  () => {
    art();
    $('#save').disabled = false;
  },
);
