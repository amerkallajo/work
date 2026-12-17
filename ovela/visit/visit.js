import { words } from './words.mjs';

const paths = {
  close: 'M6 6l12 12M6 18 18 6',
  back: 'm10 5-7 7 7 7M3 12h18',
  next: 'm14 5 7 7-7 7M21 12H3',
  check: 'm4 12 5 5L20 6',
  copy: 'M8 11a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3zM4 16a2 2 0 0 1-1-2V6a3 3 0 0 1 3-3h8a2 2 0 0 1 2 1',
  file: 'M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4',
  print: 'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1',
  clock: 'M12 3a9 9 0 1 0 .1 0ZM12 7v5l4 2',
  morning: 'M3 17h18M6 20h12M6 17a6 6 0 1 1 12 0M3 11l1 1M9 8V5m6 3V5m6 6-1 1',
  noon: 'M12 7a5 5 0 1 0 .1 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  lock: 'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3',
};
const icon = (name) =>
  `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const media = (key) => `media/${key}.webp`;
const face = (action, label, art, only = false) =>
  `<button type="button" class="ov-${action}" data-ov="${action}" ${only ? `title="${label}" aria-label="${label}"` : ''}>${art ? icon(art) : ''}${only ? '' : label}</button>`;
const group = (label, body, name) =>
  `<fieldset class="ov-${name}"><legend>${label}</legend>${body}</fieldset>`;
const mark = `<img src="media/mark.svg" width="34" height="34" alt="">`;
const keys = ['first', 'clean', 'align', 'brighten', 'repair'];
const images = ['reception', 'consult', 'detail', 'suite'];

export function setupVisit({ lang, names }) {
  const t = words[lang] || words.en;
  const labels = { ...names, first: t.first };
  const dialog = document.createElement('dialog');
  dialog.id = 'ov-visit';
  dialog.lang = lang;
  dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
  dialog.setAttribute('aria-labelledby', 'ov-name');
  dialog.innerHTML = `<div class="ov-shell">
    <div class="ov-picture" aria-hidden="true">
     <div class="ov-still"></div>
     <div class="ov-card"></div>
    </div>
    <div class="ov-panel">
     <div class="ov-head">
      <div class="ov-track"></div>
      ${face('close', t.close, 'close', true)}
     </div>
     <div class="ov-body"></div>
     <div class="ov-foot"></div>
    </div>
  </div><div class="ov-printout"></div>`;
  document.body.append(dialog);

  const q = (s) => dialog.querySelector(s);
  let page = 0,
    service,
    custom,
    common,
    day,
    time,
    copyTimer;
  const covered = new Set();
  function reset(next) {
    service = next;
    covered.clear();
    custom = new Set([0, 1]);
    common = new Set();
    day = 0;
    time = 0;
  }
  const questions = () => [
    ...t.custom[service].filter((_, i) => custom.has(i)),
    ...t.common.filter((_, i) => common.has(i)),
  ];
  const message = () => t.message(service, day, time);
  const preference = () => [t.days[day], t.times[time]].join(' · ');
  function summary() {
    const count = t.questionCount(custom.size + common.size);
    const subtitle = [labels[service], count, preference(), labels[service]][page];
    const detail = page === 1 || page === 2 ? labels[service] : page === 3 ? preference() : null;
    q('.ov-card').innerHTML =
      `<div class="ov-card-label">${mark}${t.photo[page]}</div><strong>${subtitle}</strong>${detail ? `<span>${detail}</span>` : ''}`;
    if (page === 1) q('.ov-count').textContent = count;
    if (page === 2) q('.ov-message').textContent = message();
  }

  function services() {
    const choices = keys
      .map(
        (key) => `<label>
      <input type="radio" name="ov-service" value="${key}" ${service === key ? 'checked' : ''}>
      <img src="${media(key === 'first' ? 'reception' : key)}" alt="" width="42" height="42">
      <span>${labels[key]}</span>
      <i aria-hidden="true"></i>
    </label>`,
      )
      .join('');
    return group(t.step[0], choices, 'services');
  }
  function questionnaire() {
    const row = (item, i, shared) => `<label>
      <input type="checkbox" name="${shared ? 'ov-common' : 'ov-specific'}" value="${i}" ${(shared ? common : custom).has(i) ? 'checked' : ''}>
      <i>${icon('check')}</i><span>${item}</span>
    </label>`;
    return (
      group(
        t.step[1],
        t.custom[service].map((item, i) => row(item, i, false)).join('') +
          t.common.map((item, i) => row(item, i, true)).join(''),
        'questions',
      ) + '<span class="ov-count" role="status"></span>'
    );
  }
  function preferences() {
    const radios = (nums, which, active) =>
      nums
        .map(
          (text, i) => `<label>
      <input type="radio" name="ov-${which}" value="${i}" ${active === i ? 'checked' : ''}>
      ${which === 'time' ? icon(['clock', 'morning', 'noon'][i]) : ''}
      <span>${text}</span>
    </label>`,
        )
        .join('');
    return (
      group(t.day, radios(t.days, 'day', day), 'days') +
      group(t.time, radios(t.times, 'time', time), 'times') +
      `<div class="ov-request"><h3>${t.request}</h3><p class="ov-message"></p></div>`
    );
  }
  function list(print = false) {
    return `<ul>${questions()
      .map((text, index) => {
        const checked = covered.has(text);
        if (print) return `<li><i>${checked ? icon('check') : ''}</i>${text}</li>`;
        return `<li><label><input type="checkbox" name="ov-covered" value="${index}" ${checked ? 'checked' : ''}>
        <i>${icon('check')}</i><span>${text}</span></label></li>`;
      })
      .join('')}</ul>`;
  }
  function review() {
    return `<div class="ov-request">
      <div><h3>${t.request}</h3>${face('copy', t.copy, 'copy')}</div>
      <span role="status" class="ov-feedback"></span>
      <p class="ov-message" tabindex="0">${message()}</p>
    </div>
    <div class="ov-take">
     <div><h3>${t.questions}</h3>${face('questions', questions().length ? t.changes : t.add)}</div>
     ${list()}
    </div><p class="ov-hint">${t.noBooking}</p>`;
  }
  function printout() {
    return `<div>${mark}<bdi dir="ltr">Ovela Dental Studio</bdi></div>
      <h2>${t.heading[3]}</h2>
      <h3>${labels[service]}</h3><p>${preference()}</p>
      <h3>${t.request}</h3><p>${message()}</p>
      ${questions().length ? `<h3>${t.questions}</h3>${list(true)}` : ''}
      <p>${t.noBooking}</p>`;
  }
  function actions() {
    return `<div class="ov-actions">
      ${page ? face('back', t.back, 'back', true) : ''}
      ${
        page === 3
          ? face('reset', t.startOver) +
            face('print', t.print, 'print') +
            face('file', t.download, 'file')
          : face('next', page === 2 ? t.review : t.next, 'next')
      }
    </div>`;
  }
  function show(next) {
    clearTimeout(copyTimer);
    page = next;
    dialog.dataset.page = page;
    q('.ov-track').innerHTML =
      `<div><span class="ov-title">${t.title}</span><span class="ov-mobile-service">${page ? labels[service] : t.title}</span><span class="ov-number">${page + 1} / 4</span></div>
      <ol aria-label="${t.title}">${t.step.map((title, i) => `<li class="${i <= page ? 'ov-filled' : ''}" ${i === page ? 'aria-current="step"' : ''}><span>${title}</span></li>`).join('')}</ol>`;
    q('.ov-body').innerHTML = `<div class="ov-page">
      <h2 id="ov-name" tabindex="-1" autofocus>${t.heading[page]}</h2>
      <p>${t.intro[page]}</p>
      ${[services, questionnaire, preferences, review][page]()}
      ${page === 0 ? `<p class="ov-note">${icon('lock')}${t.note}</p>` : ''}
    </div>`;
    q('.ov-foot').innerHTML = actions();
    q('.ov-printout').innerHTML = page === 3 ? printout() : '';
    const box = q('.ov-still');
    if (box.dataset.step !== String(page)) {
      box.dataset.step = page;
      box.innerHTML = `<img src="${media(images[page])}" alt="">`;
    }
    summary();
    if (!dialog.open) dialog.showModal();
    q('.ov-body').scrollTop = 0;
    q('#ov-name').focus({ preventScroll: true });
  }
  function announce(text) {
    clearTimeout(copyTimer);
    const status = q('.ov-feedback');
    if (!status) return;
    status.textContent = text;
    copyTimer = setTimeout(() => {
      status.textContent = '';
    }, 4000);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message());
      announce(t.copied);
    } catch {
      const text = q('.ov-message');
      if (!text) return;
      text.focus();
      const range = document.createRange(),
        selection = window.getSelection();
      range.selectNodeContents(text);
      selection.removeAllRanges();
      selection.addRange(range);
      announce(t.manual);
    }
  }
  function saveFile() {
    const lines = [
      'Ovela Dental Studio',
      t.heading[3],
      labels[service],
      preference(),
      '',
      t.request,
      message(),
    ];
    if (questions().length)
      lines.push(
        '',
        t.questions,
        ...questions().map((item) => (covered.has(item) ? '☑  ' : '□  ') + item),
      );
    lines.push('', t.noBooking);
    const blob = new Blob(['\uFEFF', lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.download = 'Ovela-' + lang + '.txt';
    anchor.href = url;
    dialog.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    announce(t.downloaded);
  }
  dialog.addEventListener('change', (e) => {
    const { name, value, checked } = e.target;
    if (name === 'ov-service') {
      if (service !== value) {
        custom = new Set([0, 1]);
        covered.clear();
      }
      service = value;
    } else if (name === 'ov-day') day = +value;
    else if (name === 'ov-time') time = +value;
    else if (name === 'ov-covered') {
      const prompt = questions()[+value];
      if (checked) covered.add(prompt);
      else covered.delete(prompt);
      q('.ov-printout').innerHTML = printout();
      return;
    } else {
      const selection = name === 'ov-common' ? common : custom;
      if (checked) selection.add(+value);
      else {
        selection.delete(+value);
        covered.delete(name === 'ov-common' ? t.common[+value] : t.custom[service][+value]);
      }
    }
    summary();
  });
  const commands = {
    close: () => dialog.close(),
    next: () => show(page + 1),
    back: () => show(page - 1),
    questions: () => show(1),
    reset: () => {
      reset('first');
      show(0);
    },
    copy,
    file: saveFile,
    print: () => window.print(),
  };
  dialog.addEventListener('click', (e) => {
    e.stopPropagation();
    const button = e.target.closest('button[data-ov]');
    if (button) commands[button.dataset.ov]();
  });
  // Keep the draft in this page alone. A reload or an explicit reset clears it.
  return function openVisit(key) {
    const fromService = keys.includes(key);
    if (!service) reset(fromService ? key : 'first');
    if (fromService && key !== service) {
      covered.clear();
      service = key;
      custom = new Set([0, 1]);
      page = 0;
    }
    show(page);
  };
}
