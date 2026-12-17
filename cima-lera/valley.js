// Positions and curves share the illustration's 900 × 600 coordinate system.
// The drawing keeps its original orientation in all languages.
const bend = 'M560 444C614 429 671 429 651 396C642 368 545 355 506 323';
const routes = [
  { end: [611, 531], path: 'M443 451C402 468 482 461 486 479S475 510 520 525Q540 531 611 531' },
  {
    end: [216, 303],
    path: 'M309 478C315 508 283 495 259 479S225 480 193 448C155 413 234 411 217 391C201 377 129 370 144 354Q151 347 182 349T216 303',
  },
  { end: [721, 302], path: 'M559 444C614 429 671 429 651 396S639 351 678 331Q714 317 721 302' },
  {
    end: [534, 177],
    path: bend + 'C486 298 588 292 601 277S538 250 488 237C424 220 555 213 537 196Q516 185 534 177',
  },
];

const copy = {
  en: {
    heading: 'Walks from <em>the lodge</em>',
    intro: 'Choose a walk on the map or in the list. Times include the return to the lodge.',
    image:
      'An illustrated valley with the lodge between a pine forest, lake and hay meadows beneath the Dolomites.',
    caption: 'Illustrated guide only. Take a current trail map and check the forecast.',
    home: 'Back to the lodge',
    index: 'Walks and round-trip times',
    walks: [
      [
        'The stream',
        '25 min',
        'Easy',
        '1.2 km',
        '30 m ascent',
        'A short stroll below the lodge brings you to a cascade of clear pools. Listen from the grassy bank. The smooth stones are slippery even in summer.',
      ],
      [
        'The forest lake',
        '50 min',
        'Easy',
        '2.8 km',
        '90 m ascent',
        'Go early, before the breeze breaks the reflection of the spruce trees. The path down to the shore is narrow and threaded with roots.',
      ],
      [
        'The hay meadows',
        '1 h 30 min',
        'Moderate',
        '4.2 km',
        '210 m ascent',
        'The path climbs out of the trees into open pasture. Bring a sun hat and keep to the track between the hay huts, especially before the first cut.',
      ],
      [
        'The high pass',
        '3 h 30 min',
        'Demanding',
        '7.6 km',
        '540 m ascent',
        'A steep climb over loose stone ends at a saddle below the peaks. Set out early with sturdy boots and a warm layer. Turn back if clouds gather.',
      ],
    ],
  },
  de: {
    heading: 'Zu Fuß <em>ab der Lodge</em>',
    intro:
      'Wählen Sie eine Tour auf der Karte oder in der Liste. Die Gehzeiten gelten für Hin- und Rückweg.',
    image:
      'Ein gezeichnetes Tal mit der Lodge zwischen Zirbenwald, See und Almwiesen am Fuß der Dolomiten.',
    caption:
      'Die Zeichnung dient der Übersicht. Nehmen Sie eine aktuelle Wanderkarte mit und prüfen Sie die Wettervorhersage.',
    home: 'Zurück zur Lodge',
    index: 'Touren und Gehzeiten für den Hin- und Rückweg',
    walks: [
      [
        'Zum Bergbach',
        '25 Min.',
        'Leicht',
        '1,2 km',
        '30 m Aufstieg',
        'Unterhalb der Lodge rauscht der Bach über glatte Steine in kleine Becken. Bleiben Sie am grasigen Ufer, denn die Steine sind auch im Sommer rutschig.',
      ],
      [
        'Zum Waldsee',
        '50 Min.',
        'Leicht',
        '2,8 km',
        '90 m Aufstieg',
        'Am frühen Morgen spiegeln sich die Fichten im stillen Wasser. Auf dem schmalen Pfad hinunter zum Ufer ragen Wurzeln aus dem Boden.',
      ],
      [
        'Zu den Heuhütten',
        '1 Std. 30 Min.',
        'Mittel',
        '4,2 km',
        '210 m Aufstieg',
        'Hinter dem Wald führt der Weg über sonnige Almwiesen. Denken Sie an einen Sonnenhut und bleiben Sie vor allem vor der ersten Mahd auf dem Weg.',
      ],
      [
        'Auf die Scharte',
        '3 Std. 30 Min.',
        'Anspruchsvoll',
        '7,6 km',
        '540 m Aufstieg',
        'Ein steiler Anstieg über Geröll. Brechen Sie früh auf, mit Bergschuhen und warmer Jacke. Kehren Sie bei aufziehenden Wolken um.',
      ],
    ],
  },
  ar: {
    heading: 'مسارات المشي <em>من النُّزُل</em>',
    intro: 'اختر مسارًا من الخريطة أو القائمة. تشمل المدّة وقت العودة إلى النُّزُل.',
    image: 'رسم للوادي يظهر فيه النُّزُل بين غابة الصنوبر والبحيرة والمروج عند سفوح جبال الدولوميت.',
    caption: 'هذا الرسم للتوضيح فقط. اصطحب خريطة حديثة للمسارات واطّلع على توقعات الطقس.',
    home: 'العودة إلى النُّزُل',
    index: 'المسارات ومدّة المشي ذهابًا وإيابًا',
    walks: [
      [
        'الجدول الجبلي',
        '٢٥ دقيقة',
        'سهل',
        '١٫٢ كم',
        'صعود ٣٠ م',
        'على بُعد خطوات من النُّزُل ينساب الجدول بين أحواض صغيرة صافية. استمتع بخرير المياه من الضفّة العشبية، فالصخور الملساء زلقة حتى في الصيف.',
      ],
      [
        'بحيرة الغابة',
        '٥٠ دقيقة',
        'سهل',
        '٢٫٨ كم',
        'صعود ٩٠ م',
        'اخرج باكرًا لترى انعكاس أشجار التنوب على صفحة البحيرة قبل أن تحرّكها النسمات. وانتبه إلى جذور الأشجار على الدرب الضيق المنحدر إلى الشاطئ.',
      ],
      [
        'مروج القشّ',
        'ساعة ونصف',
        'متوسط',
        '٤٫٢ كم',
        'صعود ٢١٠ م',
        'يصعد الدرب من بين الأشجار إلى المراعي المكشوفة. خذ قبعة تقيك الشمس، والتزم بالمسار بين أكواخ القشّ، خصوصًا قبل موسم الحصاد.',
      ],
      [
        'الممرّ الجبلي',
        '٣ ساعات ونصف',
        'شاقّ',
        '٧٫٦ كم',
        'صعود ٥٤٠ م',
        'صعود حادّ فوق حصى مفكّك إلى ممرّ بين القمم. انطلق باكرًا بحذاء جبلي متين وخذ معك سترة دافئة. عُد أدراجك إذا تجمّعت الغيوم.',
      ],
    ],
  },
};

const drawings = {
  map: '<path d="m2 5 7-3 7 3 6-3v17l-6 3-7-3-7 3zm7-3v17m7-14v17"/>',
  back: '<path d="M22 12H2m7-7-7 7 7 7"/>',
  level: '<path d="M4 20v-5h3v5H4Zm7 0V9h3v11h-3Zm7 0V4h3v16h-3Z"/>',
  route:
    '<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7.5 18H18a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h10.5"/>',
  climb: '<path d="m2 19 7-12 4 6 3-8 6 14H2Zm4-7 3 1 2-2m3-1 2 1 2-1"/>',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true">${drawings[name]}</svg>`;
const number = (i, lang) =>
  String(i + 1)
    .padStart(2, '0')
    .replace(/\d/g, (d) => (lang === 'ar' ? '٠١٢٣٤٥٦٧٨٩'[d] : d));
const lake = 1;

// A solid mask draws the whole path progressively while retaining the dotted line.
function trace({ path }) {
  return `<defs>
    <mask id="valley-ink" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="600">
      <path d="${path}" pathLength="1" stroke="white" stroke-width="24"/>
    </mask>
  </defs>
  <g mask="url(#valley-ink)">
    <path d="${path}"/>
    <path d="${path}"/>
  </g>`;
}

function note(t, i) {
  const [name, time, level, distance, ascent, description] = t.walks[i];
  return `<div class="valley-note" aria-hidden="${i !== lake}">
    <h3>${name}</h3>
    <span class="valley-read">${time}</span>
    <div class="valley-facts">
      <span>${icon('level')}${level}</span>
      <span>${icon('route')}${distance}</span>
      <span>${icon('climb')}${ascent}</span>
    </div>
    <p>${description}</p>
  </div>`;
}

export function valley(lang) {
  const t = copy[lang];
  const stops = t.walks.map(([name, time], i) => {
    const {
      end: [x, y],
    } = routes[i];
    return `<button type="button" class="valley-pin" style="left:${x / 9}%;top:${y / 6}%"
      data-walk="${i}" aria-pressed="${i === lake}" aria-controls="valley-notes" aria-label="${number(i, lang)} · ${name} · ${time}">
      <span>${number(i, lang)}</span>
    </button>`;
  });
  const choices = t.walks.map(
    ([name, time], i) => `
    <li><button type="button" class="valley-choice" data-walk="${i}" aria-controls="valley-notes" aria-pressed="${i === lake}">
      <span class="valley-num">${number(i, lang)}</span>
      <span class="valley-place">${name}</span>
      <span class="valley-time">${time}</span>
    </button></li>`,
  );
  return `<section class="valley-guide" aria-labelledby="valley-heading">
    <div class="valley-intro">
      <h2 id="valley-heading">${t.heading}</h2>
      <p>${t.intro}</p>
    </div>
    <div class="valley-layout">
      <figure class="valley-plate">
        <div class="valley-map">
          <img src="media/journal/map.webp" width="1536" height="1024" alt="${t.image}" loading="lazy" decoding="async">
          <svg class="valley-route" viewBox="0 0 900 600" aria-hidden="true">
            ${trace(routes[lake])}
          </svg>
          ${stops.join('')}
        </div>
        <figcaption>${icon('map')}${t.caption}</figcaption>
      </figure>
      <div class="valley-trails">
        <div id="valley-notes" class="valley-notes" aria-live="polite" aria-atomic="true">${t.walks.map((_, i) => note(t, i)).join('')}</div>
        <ol class="valley-list" aria-label="${t.index}">${choices.join('')}</ol>
        <a class="valley-home" href="#home">${icon('back')}${t.home}</a>
      </div>
    </div>
  </section>`;
}

export function initValley(lang) {
  const root = document.querySelector('.valley-guide');
  if (!root || !copy[lang] || root.dataset.valleyReady) return;
  root.dataset.valleyReady = 'true';
  const notes = root.querySelectorAll('.valley-note');
  const route = root.querySelector('.valley-route');
  const controls = root.querySelectorAll('[data-walk]');
  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-walk]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    const index = Number(button.dataset.walk);
    controls.forEach((control) =>
      control.setAttribute('aria-pressed', control.dataset.walk === button.dataset.walk),
    );
    route.innerHTML = trace(routes[index]);
    notes.forEach((item, i) => item.setAttribute('aria-hidden', i !== index));
  });
}
