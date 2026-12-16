import { damascus } from './damascus.js';
import { planning, handover } from './project.js';

// The film is drawn at the requested time, so scrubbing never depends on earlier frames.
const chapterLength = 4.75;
const scenes = [damascus, planning, automation, distribution, building, solar, testing, handover];
const duration = chapterLength * scenes.length + 3;
const copy = {
  en: {
    narration: [
      'From Damascus, our engineers serve factories and buildings across Syria.',
      'We study your equipment and plan upgrades around your production schedule.',
      'At DamaBlitz, we bring your production line into sync.',
      'We build switchboards to power every machine.',
      'Our controls adjust lighting and ventilation, room by room.',
      'And our batteries store solar power for the night shift.',
      'We design to German electrical standards and test each panel before startup.',
      'Then we train your operators and plan maintenance together.',
      'DamaBlitz. Engineered in Damascus.'
    ],
    controls: ['Damablitz in 41 seconds', 'Close', 'Play', 'Pause', 'Replay', 'Seek'],
    audio: ['Mute', 'Unmute', 'Captions', 'Loading audio…', 'Audio unavailable'],
    chapters: [
      ['Damascus, Syria', 'Electrical', 'engineering.'],
      ['Site assessment', 'Upgrades on', 'your schedule.'],
      ['Industrial automation', 'Every machine.', 'One rhythm.'],
      ['Switchgear', 'Power for', 'every line.'],
      ['Smart buildings', 'Light and air.', 'One system.'],
      ['Renewable energy', 'Solar power,', 'even at night.'],
      ['DIN VDE', 'Tested before', 'startup.'],
      ['Handover', 'Your team', 'in control.']
    ],
    end: 'German standards. Syrian expertise.'
  },
  de: {
    narration: [
      'Von Damaskus aus betreuen wir Betriebe in ganz Syrien.',
      'Wir prüfen Ihre Anlagen und planen den Umbau passend zur Produktion.',
      'Bei DamaBlitz bringen wir Ihre Maschinen in Einklang.',
      'Wir bauen Schaltanlagen für jede Produktionslinie.',
      'Wir steuern Licht und Lüftung in jedem Raum.',
      'Unsere Speicher liefern Solarstrom für die Nachtschicht.',
      'Wir planen nach deutschen Normen und testen jede Schaltanlage vor dem Start.',
      'Dann schulen wir Ihr Team und planen gemeinsam die Wartung.',
      'DamaBlitz. Technik aus Damaskus.'
    ],
    controls: ['Damablitz in 41 Sekunden', 'Schließen', 'Abspielen', 'Pause', 'Neu starten', 'Wiedergabeposition'],
    audio: ['Stummschalten', 'Ton einschalten', 'Untertitel', 'Ton wird geladen…', 'Ton nicht verfügbar'],
    chapters: [
      ['Damaskus, Syrien', 'Elektrotechnik', 'aus Syrien.'],
      ['Vor Ort', 'Umbau nach', 'Ihrem Zeitplan.'],
      ['Industrieautomation', 'Eine Linie.', 'Ein Takt.'],
      ['Schaltanlagenbau', 'Strom für', 'jede Linie.'],
      ['Gebäudeautomation', 'Licht und Luft.', 'Ein System.'],
      ['Erneuerbare Energien', 'Solarstrom.', 'Auch nachts.'],
      ['DIN VDE', 'Geprüft vor', 'dem Start.'],
      ['Übergabe', 'Schulung und', 'Wartung.']
    ],
    end: 'Deutsche Normen. Lokales Know-how.'
  },
  ar: {
    narration: [
      'مِنْ دِمَشْقَ، نُقَدِّمُ حُلُولًا كَهْرَبَائِيَّةً لِلْمَصَانِعِ وَالْمَبَانِي.',
      'نَدْرُسُ مُعَدَّاتِكُمْ، وَنُخَطِّطُ لِلتَّحْدِيثِ وِفْقَ جَدْوَلِ الْإِنْتَاجِ.',
      'فِي دَامَابْلِيتْزْ، نُوَحِّدُ إِيقَاعَ آلَاتِ الْمَصْنَعِ.',
      'نَصْنَعُ لَوْحَاتِ تَوْزِيعٍ لِكُلِّ خَطِّ إِنْتَاجٍ.',
      'وَنَضْبِطُ الْإِضَاءَةَ وَالتَّهْوِيَةَ فِي كُلِّ غُرْفَةٍ.',
      'وَنُخَزِّنُ الطَّاقَةَ الشَّمْسِيَّةَ لِاسْتِخْدَامِهَا لَيْلًا.',
      'نَفْحَصُ كُلَّ لَوْحَةٍ وِفْقَ الْمَعَايِيرِ الْأَلْمَانِيَّةِ.',
      'ثُمَّ نُدَرِّبُ فَرِيقَكُمْ، وَنَضَعُ مَعًا خُطَّةً لِلصِّيَانَةِ.',
      'دَامَابْلِيتْزْ. هَنْدَسَةٌ مِنْ دِمَشْقَ.'
    ],
    controls: ['دامابليتز في ٤١ ثانية', 'إغلاق', 'تشغيل', 'إيقاف مؤقت', 'إعادة التشغيل', 'موضع التشغيل'],
    audio: ['كتم الصوت', 'تشغيل الصوت', 'الترجمة النصية', 'جارٍ تحميل الصوت…', 'الصوت غير متاح'],
    chapters: [
      ['دمشق، سوريا', 'هندسة كهربائية', 'بخبرات سورية'],
      ['دراسة الموقع', 'تحديث يناسب', 'جدول إنتاجك'],
      ['الأتمتة الصناعية', 'آلات متعدّدة', 'بإيقاع واحد'],
      ['لوحات التوزيع', 'الطاقة لكلّ', 'خطّ إنتاج'],
      ['المباني الذكية', 'الإنارة والتهوية', 'بنظام واحد'],
      ['الطاقة المتجددة', 'طاقة الشمس', 'حتّى في الليل'],
      ['DIN VDE', 'اختبار دقيق', 'قبل التشغيل'],
      ['التسليم', 'تدريب فريقك', 'وصيانة دورية']
    ],
    end: 'هندسة كهربائية بمعايير ألمانية'
  }
};

const draw = (count, part) => Array.from({ length: count }, (_, i) => part(i)).join('');
const linear = value => Math.min(1, Math.max(0, value));
const ease = value => (1 - Math.cos(Math.PI * linear(value))) / 2;
const move = (element, x, y) => element.setAttribute('transform', `translate(${x} ${y})`);
const rotate = (element, angle) => element.setAttribute('transform', `rotate(${angle * 180 / Math.PI})`);

// A two-link arm follows the torch. Both links keep their lengths through the weld.
function automation(svg) {
  function joint(radius) {
    return `<circle r="${radius}" fill="url(#reel-steel)"/>
      <circle r="${radius - 6}" fill="#0b1621" stroke="#617583"/>
      <circle r="${radius - 13}" fill="#223442" stroke="#ff761c" stroke-width="3"/>
      ${draw(6, i => `<circle transform="rotate(${i * 60})" cx="${radius - 9}" r="1.8" fill="#b7c8d6" stroke="none"/>`)}`;
  }
  function link(length) {
    return `<path d="M0 -37 H50 L82 -27 H${length} V27 H82 L50 37 H0Z" fill="url(#reel-orange)" stroke="#ffae62"/>
      <path d="M0 -13 H35 L66 -8 H${length - 35} V8 H66 L35 13 H0Z" fill="#752c0e" stroke="#ffb483"/>
      <path d="M0 -32 C40 -55 ${length - 36} -52 ${length} -20" stroke="#3b5163" stroke-width="9"/>
      <path d="M0 -34 C40 -57 ${length - 36} -54 ${length} -22" stroke="#9eafbf"/>`;
  }
  svg.innerHTML = `
    <path d="M38 413H524 M66 424h111m122 0h196" stroke="#688497"/>
    <path d="M50 412v-18h14l14-51h84l14 51h14v18zM64 394H176" fill="url(#reel-steel)"/>
    <path d="M78 371H162" stroke="#ff6a12" stroke-width="7"/>
    <path d="M270 361H510V380H270ZM287 380v32h20v-32M473 380v32h20v-32" fill="#1e303e"/>
    <path d="M298 361H470" stroke="#ff660f" stroke-width="4" pathLength="1" stroke-dasharray="1" data-seam/>
    <g transform="translate(120 330)"><g data-base>${link(200)}</g>${joint(48)}</g>
    <g data-elbow><g data-forearm>${link(240)}</g>${joint(42)}</g>
    <g data-head><path d="M-21 0V58H21V0ZM-10 58V78H10V58ZM-5 78V103L0 120L5 103V78Z" fill="url(#reel-steel)"/>
      <path d="M-20 41H20M-20 49H20" stroke="#ff7514" stroke-width="4"/>${joint(33)}</g>
    <g data-arc stroke="none">
      <circle r="82" fill="url(#reel-glow)"/><circle r="7" fill="white"/>
      ${draw(22, i => `<path transform="rotate(${-175 + i * 8})" d="M5 0H${52 + i * 17 % 57}"
        stroke="${i % 3 ? '#ff8728' : '#fff3ba'}" stroke-dasharray="${9 + i % 12} ${58 + i * 13 % 47}"/>`)}
    </g>`;

  const [seam, base, elbow, forearm, head, arc] = ['seam', 'base', 'elbow', 'forearm', 'head', 'arc']
    .map(name => svg.querySelector(`[data-${name}]`));
  return time => {
    const weld = linear((time - 1.1) / 2.85);
    const x = 225 + 73 * ease(time / 1.1) + 172 * weld - 46 * ease((time - 3.95) / .77);
    const y = 132 + 108 * ease(time / 1.1) - 65 * ease((time - 3.95) / .77);
    const distance = Math.hypot(x - 120, y - 330);
    const shoulder = Math.atan2(y - 330, x - 120) - Math.acos((distance ** 2 + 200 ** 2 - 240 ** 2) / (400 * distance));
    const jointX = 120 + 200 * Math.cos(shoulder);
    const jointY = 330 + 200 * Math.sin(shoulder);
    rotate(base, shoulder);
    move(elbow, jointX, jointY);
    rotate(forearm, Math.atan2(y - jointY, x - jointX));
    move(head, x, y);
    move(arc, x, 360);
    arc.style.opacity = weld > 0 && weld < 1 ? .85 + .15 * Math.sin(time * 48) : 0;
    arc.style.strokeDashoffset = -time * 360;
    seam.style.strokeDashoffset = 1 - weld;
  };
}

function distribution(svg) {
  svg.innerHTML = `
    <rect x="48" y="106" width="464" height="284" rx="8" fill="#11212e"/>
    <rect x="61" y="120" width="438" height="256" rx="4" stroke="#495e70"/>
    <path d="M280 15V70H128V168M280 70H432V168M280 70V168" stroke="#ff7316" stroke-width="5"/>
    <path d="M280 15V70H128V168M280 15V70H432V168M280 15V168" stroke="#fff1ce" stroke-width="3" stroke-dasharray="15 75" data-feed/>
    ${draw(3, i => `<g transform="translate(${128 + 152 * i} 248)" data-unit>
      <path d="M0 72V206" stroke="#425a71" stroke-width="6"/>
      <g data-active stroke="#ff7316">
        <path d="M0 72V206" stroke-width="5"/>
        <path d="M0 72V206" stroke="#fff1ce" stroke-width="3" stroke-dasharray="15 75"/>
        <circle cy="206" r="42" fill="url(#reel-glow)" stroke="none"/>
      </g>
      <rect x="-58" y="-107" rx="5" width="116" height="214" fill="url(#reel-steel)"/>
      <rect x="-42" y="-62" width="84" height="120" rx="4" fill="#09131e" stroke="#4b6376"/>
      <path d="M-22 -45V42M22 -45V42" stroke="#283d52" stroke-width="14"/>
      <path d="M-34 -80H4 M-34 74H34 M-34 81H34 M-34 88H34" stroke="#b3c8d3" stroke-width="3"/>
      <circle cx="27" cy="-80" r="7" data-lamp/>
      <g data-switch>
        <rect x="-46" y="-14" width="92" height="28" rx="4" fill="url(#reel-orange)" stroke="#ffbe86"/>
        <path d="M-27 0H27" stroke="#8f3509" stroke-width="3"/>
      </g>
    </g>`)}`;
  const feed = svg.querySelector('[data-feed]');
  const units = [...svg.querySelectorAll('[data-unit]')].map(unit => {
    const lamp = unit.querySelector('[data-lamp]');
    const toggle = unit.querySelector('[data-switch]');
    const active = unit.querySelector('[data-active]');
    return time => {
      const connected = ease(time / .34);
      move(toggle, 0, 30 - connected * 64);
      active.style.opacity = connected;
      active.style.strokeDashoffset = -time * 145;
      lamp.setAttribute('fill', connected > .5 ? '#ff7514' : '#11202d');
    };
  });
  return time => {
    feed.style.strokeDashoffset = -time * 145;
    units.forEach((unit, i) => unit(time - .77 - i * 1.08));
  };
}

function building(svg) {
  function elevation(sign) {
    return `<g transform="matrix(${sign} -.46 0 1 0 0)">
      <rect x="0" y="0" width="195" height="63" fill="${sign > 0 ? '#132635' : '#243b4c'}"/>
      <g stroke="none">
        ${draw(6, i => `<rect x="${7 + 31 * i}" y="7" width="25" height="47" fill="#081521"/>`)}
        <g data-lights fill="url(#reel-orange)">
          ${draw(6, i => `<rect x="${7 + 31 * i}" y="7" width="25" height="47"/>`)}
        </g>
      </g>
      <path d="M0 33H195M0 57H195" stroke="#537085" stroke-width="2"/>
    </g>`;
  }
  svg.innerHTML = `
    <path d="M35 365L280 478L525 365L280 252Z" stroke="#60788c" stroke-dasharray="5 6"/>
    <path d="M85 367V94 M475 367V94 M280 452V188" stroke="#7d97ac" stroke-dasharray="5 6"/>
    ${draw(4, () => `<g data-floor>
      <path d="M0 0L-195 -90L0 -180L195 -90Z" fill="url(#reel-steel)"/>
      <path d="M0 -20L-150 -90L0 -160L150 -90Z" stroke="#4c667d"/>
      ${elevation(-1)}${elevation(1)}
    </g>`)}
    <g data-signal stroke="#ff832e" stroke-width="4">
      <circle r="60" fill="url(#reel-glow)" stroke="none"/>
      <circle r="7" fill="#fff"/><path d="M-17 -12Q0 -29 17 -12M-29 -23Q0 -52 29 -23"/>
    </g>`;
  const floors = [...svg.querySelectorAll('[data-floor]')].map((floor, index) => {
    const lights = floor.querySelectorAll('[data-lights]');
    return time => {
      const rise = ease(time / .78);
      move(floor, 280, 373 - 63 * index - 75 * (1 - rise));
      floor.style.opacity = rise;
      lights.forEach((light, i) => {
        light.style.opacity = ease((time - 1.1 - i * .38) / .48) * (i ? .96 : .56);
      });
    };
  });
  const signal = svg.querySelector('[data-signal]');
  move(signal, 280, 99);
  return time => {
    floors.forEach((floor, i) => floor(time - .45 * i));
    signal.style.opacity = ease((time - 2.9) / .4) * (.8 + .2 * Math.cos(time * 8));
  };
}

function solar(svg) {
  svg.innerHTML = `
    <path d="M42 210Q270 -109 518 210" stroke="#7696ad" stroke-dasharray="3 7"/>
    <g data-sun>
      <circle r="146" stroke="none" fill="url(#reel-glow)"/>
      <circle r="46" stroke="#ffb171" stroke-width="4" fill="#ff7214"/>
      ${draw(16, i => `<path d="M0 66V80" transform="rotate(${i * 22.5})" stroke="#ff943e" stroke-width="3"/>`)}
    </g>
    <path data-moon fill="#e1edff" d="M0 -39A40 40 0 1 0 37 16Q-15 18 0 -39Z"/>
    <path d="M30 408H531M65 417H151M385 417H478" stroke="#667f92"/>
    <path d="M74 405V310H91V405ZM297 405V278H314V405Z" fill="url(#reel-steel)"/>
    <path d="M192 316V375H442V314" stroke="#ff670e" stroke-width="5"/>
    <path data-charge d="M192 316V375H442V314" stroke="#fffbe0" stroke-width="4" stroke-dasharray="28 55"/>
    <g transform="matrix(1 0 -.49 1 108 192)">
      <rect width="264" height="137" fill="#0c253e" stroke-width="4"/>
      ${draw(5, i => draw(8, j => `<rect x="${j * 33 + 3}" y="${i * 27 + 3}" width="28" height="22" rx="3" fill="url(#reel-cell)" stroke="#7193ac"/>`))}
    </g>
    <rect x="412" y="222" width="54" height="24" rx="4" fill="url(#reel-steel)"/>
    <rect x="382" y="236" width="114" height="172" rx="9" stroke-width="3" fill="#0b1925"/>
    ${draw(5, i => `<rect data-power x="394" y="${370 - i * 30}" width="90" height="24" rx="3" fill="url(#reel-orange)" stroke="none"/>`)}`;
  const sun = svg.querySelector('[data-sun]');
  const moon = svg.querySelector('[data-moon]');
  const charge = svg.querySelector('[data-charge]');
  const bars = svg.querySelectorAll('[data-power]');
  return time => {
    const day = ease(time / 4.6);
    move(sun, 110 + day * 352, 201 - 107 * Math.sin(day * Math.PI));
    sun.style.opacity = 1 - ease((time - 2.9) / .72);
    move(moon, 98 + 132 * day, 180 - day * 80);
    moon.style.opacity = ease((time - 3.17) / .68);
    charge.style.strokeDashoffset = -time * 170;
    bars.forEach((bar, i) => { bar.style.opacity = .08 + .92 * ease((time - .68 - .53 * i) / .32); });
  };
}

// The test instrument plots three phase-shifted traces, then confirms the checks.
function testing(svg) {
  const traces = draw(3, phase => {
    const wave = draw(237, i => {
      const angle = 4 * Math.PI * i / 236 - phase * 2 * Math.PI / 3;
      return `${i ? 'L' : 'M'}${98+i} ${(207 - Math.sin(angle)*62).toFixed(2)}`;
    });
    return `<g stroke="${['#ff8924', '#91bfd9', '#ffe4ae'][phase]}" data-probe>
      <path d="${wave}" pathLength="1" stroke-width="2.6" stroke-dasharray="1" stroke-linecap="round"/>
      <circle r="4" fill="white" stroke-width="2.5"/>
      <circle r="21" fill="url(#reel-glow)" stroke="none"/>
    </g>`;
  });
  svg.innerHTML = `
    <path d="M75 132V78Q75 53 99 53H446Q469 53 469 78V126" stroke="#587187" stroke-width="16"/>
    <path d="M75 132V78Q75 53 99 53H446Q469 53 469 78V126" stroke="#182d42" stroke-width="12"/>
    <path d="M172 53H372" stroke="url(#reel-steel)" stroke-width="25" stroke-linecap="round"/>
    <rect x="36" y="95" width="486" height="277" rx="18" fill="url(#reel-steel)"/>
    <path d="M60 372H146V383H60ZM415 372H500V383H415Z" fill="#192c40"/>
    <rect x="63" y="116" width="304" height="187" rx="9" stroke="#879bad" fill="#091622"/>
    ${draw(9,i=>`<path d="M${95+i*30} 127V288" stroke="#263949"/>`)}
    ${draw(7,i=>`<path d="M76 ${132+i*25}H353" stroke="#263949"/>`)}
    <path d="M76 207H353M215 127V288" stroke="#5d778b" stroke-dasharray="2 4"/>
    ${traces}
    ${draw(8,i=>`<rect x="${72+i*37}" y="320" rx="3" width="26" height="18" stroke="#557184" fill="#122636"/>`)}
    <circle cx="441" cy="176" r="52" stroke="#718aa2" stroke-width="7" stroke-dasharray="2 8.21"/>
    <g transform="translate(441 176)">
      <circle r="38" fill="#0c1a28"/>
      <circle r="30" fill="url(#reel-steel)" stroke="#486379"/>
      <path data-dial d="M0 -20V-34" stroke="#ff7821" stroke-width="6" stroke-linecap="round"/>
    </g>
    ${draw(3,i=>`<g transform="translate(${408+i*33} 255)">
      <rect x="-12" y="-10" width="24" height="20" rx="4" fill="#16293a"/>
      <circle r="5" data-tested stroke="none" fill="#ff8124"/>
    </g>`)}
    <path d="M409 320V393Q409 448 344 448H89" stroke="#ff7016" stroke-width="6"/>
    <path d="M474 320V414Q474 466 407 466H188" stroke="#55738a" stroke-width="6"/>
    ${draw(2, i=>`<g transform="translate(${409+65*i} 320)">
      <circle r="19" fill="#0c1a28"/>
      <circle r="11" fill="${i?'#405b72':'#f56c13'}"/>
    </g>`)}
    <g data-pass>
      <circle cx="336" cy="300" r="67" stroke="none" fill="url(#reel-glow)"/>
      <circle cx="336" cy="300" r="40" fill="#11212e" stroke="#ff862e" stroke-width="4"/>
      <path d="M316 300l14 14 26-30" stroke-width="6" stroke="#ff9031" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"/>
    </g>`;
  const dial = svg.querySelector('[data-dial]');
  const check = svg.querySelector('[data-pass]');
  const lights = svg.querySelectorAll('[data-tested]');
  const probes = [...svg.querySelectorAll('[data-probe]')].map(probe => {
    const [curve, dot, light] = probe.children;
    const length = curve.getTotalLength();
    return progress => {
      const cursor = curve.getPointAtLength(progress * length);
      curve.style.strokeDashoffset = 1 - progress;
      for (const point of [dot, light]) {
        move(point, cursor.x, cursor.y);
        point.style.opacity = progress > 0 && progress < 1 ? 1 : 0;
      }
    };
  });
  return time => {
    rotate(dial, -2.4 + 3.2 * ease(time / 1.15));
    probes.forEach((probe, i) => {
      const fraction = linear((time - .36 - .63*i) / 1.77);
      probe(fraction);
      lights[i].style.opacity = .08 + .92 * ease((fraction - .92)/.08);
    });
    check.style.opacity = ease((time-3.25)/.35);
    check.lastElementChild.style.strokeDashoffset = 1 - ease((time-3.48)/.54);
  };
}

function makeFilm(dialog, lang) {
  const words = copy[lang];
  const [title, closeLabel, playLabel, pauseLabel, replayLabel, seekLabel] = words.controls;
  const [muteLabel, unmuteLabel, captionsLabel, waitingLabel, silentLabel] = words.audio;
  const brand = `<span class="reel-brand" dir="ltr">
    <svg viewBox="0 0 40 48" aria-hidden="true"><path pathLength="1" d="M23 1h15L24 19h15L7 47l9-21H1Z"/></svg>
    <span>DAMABLITZ</span>
  </span>`;
  dialog.className = 'reel';
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = `
    <div class="reel-frame">
      <div class="reel-grid"></div>
      <div class="reel-top">${brand}</div>
      <button class="reel-close" type="button" aria-label="${closeLabel}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg>
      </button>
      <div class="reel-chapter">
        <div class="reel-copy" aria-live="polite"></div>
        <svg class="reel-scene" viewBox="0 0 560 500" fill="none" stroke="#bfd3df" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
          <defs>
            <linearGradient id="reel-steel" x2="1" y2=".3">
              <stop stop-color="#4f6474"/><stop offset=".34" stop-color="#283d4f"/><stop offset="1" stop-color="#14202c"/>
            </linearGradient>
            <linearGradient id="reel-orange" x2="0" y2="1">
              <stop stop-color="#ffa556"/><stop offset=".3" stop-color="#ff7614"/><stop offset="1" stop-color="#df4700"/>
            </linearGradient>
            <linearGradient id="reel-cell" x2=".8" y2=".6">
              <stop stop-color="#347499"/><stop offset="1" stop-color="#102637"/>
            </linearGradient>
            <radialGradient id="reel-glow">
              <stop stop-color="#fff9ee"/><stop offset=".27" stop-color="#ff8617" stop-opacity=".85"/>
              <stop offset="1" stop-color="#ff6412" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <g data-art></g>
        </svg>
      </div>
      <div class="reel-end">${brand}<p>${words.end}</p></div>
      <div class="reel-wipe"></div>
      <div class="reel-subtitle" hidden></div>
      <div class="reel-buffer" role="status" hidden>${waitingLabel}</div>
      <div class="reel-controls" dir="ltr">
        <button class="reel-toggle" type="button" autofocus>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M5 4H10V20H5ZM14 4H19V20H14Z"/><path d="M5 3V21L21 12Z"/>
          </svg>
        </button>
        <button class="reel-restart" type="button" aria-label="${replayLabel}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5V11H10M4 11a8 8 0 1 1 1 6"/></svg>
        </button>
        <input type="range" min="0" max="${duration}" step=".1" aria-label="${seekLabel}">
        <span><b>0:00</b> / 0:${duration}</span>
        <button class="reel-cc" type="button" aria-label="${captionsLabel}" aria-pressed="false" ${words.narration ? '' : 'hidden'}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="1" y="4" width="22" height="16" rx="3"/>
            <path d="M10 10a2.5 2.5 0 0 0-4.5 1.5v1a2.5 2.5 0 0 0 4.5 1.5m8-4a2.5 2.5 0 0 0-4.5 1.5v1a2.5 2.5 0 0 0 4.5 1.5"/>
          </svg>
        </button>
        <button class="reel-sound" type="button" aria-label="${muteLabel}">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 9H6L12 4V20L6 15H2Z"/>
            <path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>
            <path d="M16 9L22 15M22 9L16 15"/>
          </svg>
        </button>
      </div>
    </div>`;
  const find = selector => dialog.querySelector(selector);
  const art = find('[data-art]');
  const top = find('.reel-top');
  const chapter = find('.reel-chapter');
  const caption = find('.reel-copy');
  const finish = find('.reel-end');
  const bolt = finish.querySelector('path');
  const wordmark = finish.querySelector('.reel-brand span');
  const tagline = finish.querySelector('p');
  const wipe = find('.reel-wipe');
  const toggle = find('.reel-toggle');
  const timeline = find('input');
  const clock = find('.reel-controls b');
  const loading = find('.reel-buffer');
  const sound = find('.reel-sound');
  const captions = find('.reel-cc');
  const subtitle = find('.reel-subtitle');
  let active;
  let animateScene;
  let seconds = 0;
  let started;
  let frame;
  let playing = false;
  let pending = 0;
  let context, output, recording, source;

  function render(time) {
    seconds = time;
    const index = Math.floor(time / chapterLength);
    const local = time % chapterLength;
    const end = index === scenes.length;
    if (active !== index) {
      active = index;
      subtitle.textContent = words.narration?.[index] || '';
      top.hidden = chapter.hidden = end;
      finish.hidden = !end;
      if (!end) {
        const [name, first, last] = words.chapters[index];
        caption.innerHTML = `<small><b>0${index + 1}</b>${name}</small><div>${first}</div><div>${last}</div>`;
        animateScene = scenes[index](art);
      }
    }

    // One diagonal shutter covers each cut. The finale resolves into the company mark.
    const transition = (local < chapterLength / 2 && index > 0) ? local : local - chapterLength;
    wipe.style.transform = `translateX(${(ease((transition + .4) / .8) - .5) * 240}%) skewX(-17deg)`;
    if (end) {
      bolt.style.strokeDashoffset = 1 - ease(local / .9);
      bolt.style.fillOpacity = ease((local - .53) / .38);
      wordmark.style.clipPath = `inset(0 ${100 - 100 * ease((local - .68) / .58)}% 0 0)`;
      tagline.style.opacity = ease((local - 1.12) / .54);
    } else {
      animateScene(local);
      chapter.style.transform = `scale(${.964 + .064 * local / chapterLength})`;
      for (let i = 0; i < caption.children.length; i++) {
        const reveal = ease((local - i * .15) / .6);
        caption.children[i].style.opacity = reveal;
        caption.children[i].style.transform = `translateY(${(1 - reveal) * 42}%)`;
      }
    }
    const timestamp = '0:' + String(Math.floor(time)).padStart(2, '0');
    if (clock.textContent !== timestamp) clock.textContent = timestamp;
    timeline.value = time;
    timeline.style.setProperty('--played', time / duration * 100 + '%');
  }

  // Decode once so playback can seek even on static hosts without byte-range support.
  async function loadAudio() {
    if (!context) {
      context = new AudioContext();
      output = context.createGain();
      output.connect(context.destination);
      recording = fetch(`/work/damablitz/audio/company-${lang}.mp3`, { signal: AbortSignal.timeout?.(7000) })
        .then(response => {
          if (!response.ok) throw new Error(silentLabel);
          return response.arrayBuffer();
        })
        .then(data => context.decodeAudioData(data));
    }
    // Audio policy can leave resume() pending even after the MP3 has loaded.
    let timer;
    try {
      const [buffer] = await Promise.race([
        Promise.all([recording, context.resume()]),
        new Promise((_, reject) => { timer = setTimeout(reject, 7500); })
      ]);
      return buffer;
    } finally {
      clearTimeout(timer);
    }
  }
  function now() {
    // Audio hardware governs the timeline. Only silent fallback uses a wall clock.
    return source ? context.currentTime : performance.now() / 1000;
  }
  function tick() {
    render(Math.max(0, Math.min(duration, now() - started)));
    if (seconds >= duration) pause();
    else frame = requestAnimationFrame(tick);
  }
  function stopTrack() {
    pending++;
    cancelAnimationFrame(frame);
    if (source) {
      source.stop();
      source.disconnect();
      source = null;
    }
  }
  function pause() {
    stopTrack();
    playing = false;
    loading.hidden = true;
    context?.suspend();
    toggle.setAttribute('aria-label', seconds >= duration ? replayLabel : playLabel);
    toggle.classList.add('is-paused');
  }
  async function play(time) {
    stopTrack();
    playing = true;
    render(time);
    toggle.setAttribute('aria-label', pauseLabel);
    toggle.classList.remove('is-paused');
    if (!sound.disabled) {
      const request = pending;
      loading.hidden = false;
      try {
        const buffer = await loadAudio();
        // Do not start a stale request after closing, pausing, or seeking.
        if (request !== pending) return;
        source = context.createBufferSource();
        source.buffer = buffer;
        source.connect(output);
        source.start(0, time);
      } catch {
        if (request !== pending) return;
        source = null;
        context?.suspend();
        sound.disabled = true;
        sound.setAttribute('aria-label', silentLabel);
        sound.title = silentLabel;
      }
      loading.hidden = true;
    }
    started = now() - time;
    frame = requestAnimationFrame(tick);
  }
  function seek(time) {
    if (playing && time < duration) play(time);
    else {
      render(time);
      pause();
    }
  }
  sound.onclick = () => {
    const muted = sound.classList.toggle('is-muted');
    output.gain.setTargetAtTime(muted ? 0 : 1, context.currentTime, .005);
    sound.setAttribute('aria-label', muted ? unmuteLabel : muteLabel);
  };
  captions.onclick = () => {
    subtitle.hidden = !subtitle.hidden;
    captions.setAttribute('aria-pressed', !subtitle.hidden);
  };
  toggle.onclick = () => playing ? pause() : play(seconds >= duration ? 0 : seconds);
  find('.reel-restart').onclick = () => play(0);
  find('.reel-close').onclick = () => dialog.close();
  timeline.oninput = () => seek(timeline.valueAsNumber);
  dialog.onkeydown = event => {
    if (event.code === 'Space' && !event.target.closest('button')) {
      event.preventDefault();
      toggle.click();
    }
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      seek(Math.min(duration, Math.max(0, seconds + (event.key === 'ArrowLeft' ? -1 : 1))));
    }
  };
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
  dialog.oncancel = dialog.onclose = pause;
  window.addEventListener('pagehide', pause);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && dialog.open) pause();
  });
  document.body.append(dialog);
  return () => {
    // Give a failed connection another chance when the visitor reopens the film.
    if (sound.disabled) {
      context?.close();
      context = null;
      sound.disabled = false;
      sound.classList.remove('is-muted');
      sound.setAttribute('aria-label', muteLabel);
      sound.removeAttribute('title');
    }
    dialog.showModal();
    play(0);
  };
}

export function initFilm() {
  let open;
  for (const button of document.querySelectorAll('[data-film]')) {
    button.addEventListener('click', () => {
      const lang = document.documentElement.lang;
      open ??= makeFilm(document.createElement('dialog'), copy[lang] ? lang : 'en');
      open();
    });
  }
}
