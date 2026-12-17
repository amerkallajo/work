import {icon} from './icons.js';
import {en} from './copy.js';
const t = en;
const lang = 'en';
const $ = selector => document.querySelector(selector);
const actions = (id, content, cls='', attrs='') =>
  `<button type="button" class="${cls}" data-act="${id}" ${attrs}>${content}</button>`;
const brand = `<a class="brand" href="#lodge" dir="ltr"><img src="media/crest.svg" width="52" height="39" alt="">Cima Lèra</a>`;
const language = `<label class="language">${icon('globe')}<bdi>${lang.toUpperCase()}</bdi>${icon('down')}<select aria-label="${t.lang}"><option value="en">English</option><option value="de">Deutsch</option><option value="ar">العربية</option></select></label>`;
const nav = t.nav.map((label,i)=>`<a href="#${['lodge','suites','experiences'][i]}">${label}</a>`).join('');
const field = (id, label, value, shape)=>actions(id,
  `${icon(shape)}<span><small>${label}</small><strong>${value}</strong></span>${icon('down')}`, 'field');
const photo = ['lodge','pine','ridge','loft'];
const rates = [280,390,540];
const sizes = [34,48,82], caps=[2,2,4];

function renderHome(){
  $('#home').innerHTML = `
   <header>${brand}<nav>${nav}</nav>
   <div class="tools">${language}${actions('book',t.book,'outline')}${actions('menu',icon('menu'),'menu',`aria-label="${t.menu}"`)}</div></header>
   <div class="center">
     <div class="intro">
       <p class="eyebrow">${t.place}</p>
       <h1>${t.headline[0]}<br><i>${t.headline[1]}</i></h1>
       <p class="subline">${t.intro}</p>
       <a class="discover" href="#suites">${t.explore}${icon('arrow','forward')}</a>
     </div>
     <div class="pager" dir="ltr">
       <span class="counter" aria-live="polite">01</span><span class="rule"></span>04
       ${actions('prev',icon('arrow','reverse'),'round',`aria-label="${t.prev}"`)}
       ${actions('next',icon('arrow'),'round',`aria-label="${t.next}"`)}
     </div>
   </div>
   <div id="availability" class="bar">
     ${field('arrival',t.checkIn,'24 Dec 2026','calendar')}${field('departure',t.checkOut,'27 Dec 2026','calendar')}
     ${field('guests',t.guests,'2','guest')}
     ${actions('search',t.check+icon('arrow','forward'),'primary')}
   </div>
   <div class="disclaimer">${t.notice}</div>`;
}

function renderStory(){
  $('#story').innerHTML=`
  <section id="suites">
    <div class="section-head"><div><p class="eyebrow">${t.section}</p><h2>${t.rooms}</h2></div><p>${t.stay}</p></div>
    <div class="collection">${t.names.map((name,i)=>`<article>
      <div class="frame"><img loading="lazy" src="media/${photo[i+1]}.webp" alt="${t.photos[i+1]}" width="1536" height="1024"></div>
      <div class="spec">${sizes[i]} ${t.size} · ${t.capacity} ${caps[i]} ${t.guests.toLowerCase()}</div>
      <h3>${name}</h3><p>${t.descriptions[i]}</p>
      <p class="price">${t.rate} €${rates[i]} ${t.per}</p>
      ${actions('suite-'+i,t.select+icon('arrow','forward'),'discover')}
    </article>`).join('')}</div>
  </section>
  <section id="experiences">
    <div><p class="eyebrow">${t.details}</p><h2>${t.extraTitle}</h2>${actions('book',t.plan+icon('arrow','forward'),'primary')}</div>
    <div>${t.extras.map((name,i)=>`<article>${icon(i?'car':'spa')}<div><h3>${name}</h3><p>${t.about[i]}</p></div><strong>€${i?85:120}<small>${t.label}</small></strong></article>`).join('')}</div>
  </section>
  <footer>${brand}<span>${t.notice}</span><a href="/portfolio/en/#project-cima-lera">${t.portfolio}</a><a href="#lodge">${t.top} ↑</a></footer>`;
}
renderHome();
renderStory();
