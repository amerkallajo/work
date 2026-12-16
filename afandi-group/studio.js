// The hosted copy is a compiled React app. Enhance only its home section and
// reattach after client-side navigation. The original catalogue owns routing.
(() => {
  const studies = [
    ['heritage-house-restoration', 'heritage-restoration-Dyuce4h2', 'Heritage courtyard', 'باحة بيت تراثي'],
    ['luxury-private-villa', 'luxury-villa-LkcWSwBE', 'Private villa', 'فيلا خاصة'],
    ['central-public-library', 'public-library-DHbP8klL', 'Public library', 'المكتبة العامة'],
    ['hotel-lobby', 'hotel-lobby-krchN0FB', 'Hotel lobby', 'ردهة فندق'],
  ];
  let current = 0;
  let previousHome;
  let previousLanguage;
  function refresh() {
    const home = document.getElementById('home');
    const lang = document.documentElement.lang;
    if (!home || home === previousHome && lang === previousLanguage) return;
    if (previousLanguage && lang !== previousLanguage) {
      const currentUrl = new URL(location.href);
      if (currentUrl.searchParams.has('lang')) {
        currentUrl.searchParams.set('lang', lang);
        history.replaceState(history.state, '', currentUrl);
      }
    }
    previousHome = home;
    previousLanguage = lang;
    const ar = lang === 'ar';
    let gallery = home.querySelector('.af-gallery');
    if (!gallery) {
      gallery = document.createElement('div');
      gallery.className = 'af-gallery';
      gallery.innerHTML = '<div class="af-stage"><a><img width="960" height="720" fetchpriority="high" alt=""><span aria-live="polite"></span></a></div><div class="af-controls"><button type="button"></button><small dir="ltr"></small><button type="button"></button></div>';
      home.append(gallery);
    }
    const link = gallery.querySelector('a');
    const image = link.querySelector('img');
    const buttons = gallery.querySelectorAll('button');
    function show(index) {
      current = (index + studies.length) % studies.length;
      const [slug, file, title, arabic] = studies[current];
      const url = '/work/afandi-group/projects/' + slug;
      link.href = url;
      link.onclick = event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const card = document.querySelector('#projects a[href="' + url + '"]');
        if (card) { event.preventDefault(); card.click(); }
      };
      image.src = '/work/afandi-group/assets/' + file + '.jpg';
      link.querySelector('span').textContent = ar ? arabic : title;
      gallery.querySelector('small').textContent = '0' + (current + 1) + '  /  0' + studies.length;
    }
    buttons.forEach((button, index) => {
      button.textContent = ['←','→'][ar ? 1 - index : index];
      button.setAttribute('aria-label', (ar ? ['المشروع السابق', 'المشروع التالي'] : ['Previous project', 'Next project'])[index]);
      button.onclick = () => show(current + (index ? 1 : -1));
    });
    show(current);
  }
  const observer = new MutationObserver(refresh);
  observer.observe(document.getElementById('root'), {childList:true, subtree:true});
  observer.observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  refresh();
})();
