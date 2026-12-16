const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const stage = $('#stage');
const canvas = $('canvas');
const dialog = $('dialog');
const names = { dome:'Vela', globe:'Orbe', disc:'Linea' };
const shapes = Object.keys(names);
const bases = { dome:385, globe:350, disc:425 };
const finishes = { brass:40, black:0, pearl:25 };
const sizes = { 30:0, 45:75, 60:165 };
const defaults = { model:'dome', finish:'brass', size:45, kelvin:2700, brightness:78 };
const params = new URL(location.href).searchParams;
const locale = (params.get('lang') || navigator.language || '').slice(0,2).toLowerCase();
let lang = ['de','ar'].includes(locale) ? locale : 'en';
const state = {...defaults};
for(const [key, catalog] of Object.entries({model:names,finish:finishes,size:sizes})){
  const value = params.get(key);
  if (Object.hasOwn(catalog,value)) state[key] = key === 'size' ? Number(value) : value;
}
for(const key of ['kelvin','brightness']){
  const input = $('input[name='+key+']');
  input.value = params.get(key) || defaults[key];
  state[key] = input.valueAsNumber;
}
let night = params.get('room') === 'night';
let scene;
const copy = {
  en:{
    portfolio:'Portfolio',language:'Language',eyebrow:'Pendant collection',reset:'Reset',
    night:'Switch to evening',day:'Switch to daylight',drag:'Drag to rotate',rotate:'Lamp preview. Drag or use arrow keys to rotate. Home restores the angle.',
    previous:'Previous lamp',next:'Next lamp',shape:'Form',dome:'Dome',globe:'Globe',disc:'Disc',
    domeText:'A wide, curved shade cradles a fluted glass diffuser. A soft pool of light for the dining table.',
    globeText:'A luminous globe under a slender cap. A gentle glow for a reading corner or bedside.',
    discText:'A floating disc frames a small luminous bowl. A low profile for a row of lights above an island.',
    finish:'Finish',brass:'Brushed brass',black:'Ink black',pearl:'Pearl',size:'Diameter (cm)',warmth:'Temperature',brightness:'Brightness',
    show:'View specification',share:'Copy link',credit:'Independent concept by',close:'Close',spec:'Design specification',
    model:'Pendant',price:'Estimated price',note:'An independent design study by Amer Kallajo. Prices and dimensions are illustrative. No orders are placed.',
    saved:'Design link copied',print:'Print or save PDF'
  },
  de:{
    portfolio:'Portfolio',language:'Sprache',eyebrow:'Pendelleuchten',reset:'Zurücksetzen',
    night:'Abendlicht anzeigen',day:'Tageslicht anzeigen',drag:'Zum Drehen ziehen',rotate:'Leuchte mit Maus oder Pfeiltasten drehen. Pos1 setzt den Blickwinkel zurück.',
    previous:'Vorherige Leuchte',next:'Nächste Leuchte',shape:'Form',dome:'Kuppel',globe:'Kugel',disc:'Scheibe',
    domeText:'Der gewölbte Schirm umschließt geriffeltes Glas und wirft weiches Licht auf den Esstisch.',
    globeText:'Eine leuchtende Glaskugel unter einer schmalen Kappe. Sanftes Licht für die Leseecke oder den Nachttisch.',
    discText:'Unter einer flachen Scheibe leuchtet eine kleine Schale. Ideal für eine Reihe über der Kücheninsel.',
    finish:'Oberfläche',brass:'Messing',black:'Schwarz',pearl:'Perlweiß',size:'Durchmesser (cm)',warmth:'Farbtemperatur',brightness:'Helligkeit',
    show:'Datenblatt ansehen',share:'Link kopieren',credit:'Freies Konzept von',close:'Schließen',spec:'Datenblatt',
    model:'Pendelleuchte',price:'Richtpreis',note:'Freie Designstudie von Amer Kallajo. Preise und Maße sind Beispiele. Es wird keine Bestellung aufgegeben.',
    saved:'Link zum Entwurf kopiert',print:'Drucken oder PDF sichern'
  },
  ar:{
    portfolio:'معرض الأعمال',language:'اللغة',eyebrow:'مجموعة المصابيح المعلّقة',reset:'إعادة الضبط',
    night:'عرض الإضاءة المسائية',day:'عرض الإضاءة النهارية',drag:'اسحب للتدوير',rotate:'اسحب لتدوير المصباح أو استخدم الأسهم. اضغط على Home لاستعادة زاوية العرض.',
    previous:'المصباح السابق',next:'المصباح التالي',shape:'الشكل',dome:'قبّة',globe:'كرة',disc:'قرص',
    domeText:'تحتضن القبّة العريضة زجاجًا مضلّعًا ينثر ضوءًا ناعمًا فوق طاولة الطعام.',
    globeText:'كرة مضيئة تحت غطاء رقيق تمنح ركن القراءة أو الطاولة بجانب السرير ضوءًا هادئًا.',
    discText:'قرص رفيع فوق وعاء صغير من الضوء، يناسب صفًّا من المصابيح فوق جزيرة المطبخ.',
    finish:'اللون',brass:'نحاسي مطفي',black:'أسود',pearl:'لؤلؤي',size:'القطر (سم)',warmth:'حرارة اللون',brightness:'السطوع',
    show:'عرض المواصفات',share:'نسخ الرابط',credit:'تصميم تجريبي مستقل من',close:'إغلاق',spec:'مواصفات التصميم',
    model:'المصباح',price:'السعر التقديري',note:'دراسة تصميم مستقلة من عامر قلاجو. الأسعار والأبعاد للتوضيح فقط، ولا يُرسَل أي طلب شراء.',
    saved:'نُسخ رابط التصميم',print:'طباعة أو حفظ PDF'
  }
};
const t = key => copy[lang][key];
function localize(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('#back').href = (lang === 'ar' ? '/' : '/portfolio/'+lang+'/')+'#demos';
  all('[data-t]').forEach(node => node.textContent=t(node.dataset.t));
  all('[data-label]').forEach(node => node.setAttribute('aria-label',t(node.dataset.label)));
  all('.languages button').forEach(button => button.setAttribute('aria-pressed',String(button.lang===lang)));
  all('.finish label').forEach(label => label.title=t(label.firstElementChild.value));
  all('.share').forEach(button => button.setAttribute('aria-label',t('share')));
  $('.credit bdi').textContent = lang==='ar' ? 'عامر قلاجو' : 'Amer Kallajo';
}
function address(){
  const url = new URL(location.href);
  url.search = new URLSearchParams({lang,...state,room:night?'night':'day'});
  return url.href;
}
let pending;
function update(){
  const { model,finish,size,brightness,kelvin } = state;
  const price = bases[model]+finishes[finish]+sizes[size];
  const format = new Intl.NumberFormat(lang==='en'?'en-IE':lang,{style:'currency',currency:'EUR',maximumFractionDigits:0});
  document.title=names[model]+' · '+t('eyebrow')+' — Luma Atelier';
  $('h1').textContent=names[model];
  $('.price').textContent=format.format(price);
  $('#description').textContent=t(model+'Text');
  $('#temp').textContent=kelvin+' K';
  $('#level').textContent=brightness+'%';
  $('#material').textContent=t(finish);
  $('.counter b').textContent='0'+(shapes.indexOf(model)+1);
  stage.dataset.shape=model;
  stage.dataset.finish=finish;
  stage.classList.toggle('night',night);
  const nextMode=t(night?'day':'night');
  $('#mode').setAttribute('aria-label',nextMode);
  $('#mode').title=nextMode;
  $('#mode use').setAttribute('href',night?'#sun':'#moon');
  stage.style.setProperty('--diameter',({30:50,45:65,60:76})[size]+'%');
  stage.style.setProperty('--progress',((shapes.indexOf(model)+1)*100/3)+'%');
  stage.style.setProperty('--light','hsl('+(30+(kelvin-2200)/120)+' 100% '+(68+(kelvin-2200)/70)+'%)');
  stage.style.setProperty('--intensity',brightness/100);
  all('input[type=radio]').forEach(input=>input.checked=input.value===String(state[input.name]));
  all('input[type=range]').forEach(input=>input.value=state[input.name]);
  all('.status').forEach(node=>node.replaceChildren());
  scene?.update({...state,night});
  clearTimeout(pending);
  pending=setTimeout(()=>{if(location.href!==address())history.replaceState(null,'',address())},140);
}
function spec(){
  const box=$('.print-preview');
  box.classList.toggle('night',night);
  box.dataset.shape=state.model;
  box.dataset.finish=state.finish;
  box.style.cssText=stage.style.cssText;
  const photo=document.createElement('img');
  if (scene) photo.src=canvas.toDataURL();
  box.replaceChildren(scene ? photo : $('.drawing').cloneNode(true));
  const rows = { model:names[state.model],shape:t(state.model),finish:t(state.finish),size:state.size,warmth:$('#temp').textContent,brightness:$('#level').textContent,price:$('.price').textContent };
  $('dl').replaceChildren(...Object.entries(rows).map(([key,value])=>{
    const row=document.createElement('div'), label=document.createElement('dt'), data=document.createElement('dd');
    label.textContent=t(key); data.textContent=value; data.dir='auto'; row.append(label,data); return row;
  }));
  $('.address').textContent=address();
}
function browse(step){
  state.model=shapes[(shapes.indexOf(state.model)+step+shapes.length)%shapes.length];update();
}
$('#prev').onclick=()=>browse(-1);
$('#next').onclick=()=>browse(1);
$('#mode').onclick=()=>{night=!night;update()};
$('#resetButton').onclick=()=>{Object.assign(state,defaults);night=false;scene?.reset();update()};
all('.languages button').forEach(button=>button.onclick=()=>{lang=button.lang;localize();update()});
all('input').forEach(input=>input.oninput=()=>{
  state[input.name]=['model','finish'].includes(input.name)?input.value:Number(input.value);
  update();
});
all('.share').forEach(button=>button.onclick=async()=>{
  const status=button.parentElement.parentElement.querySelector('.status');
  try {
    await navigator.clipboard.writeText(address());
    status.textContent=t('saved');
  } catch {
    const field=document.createElement('input');
    field.readOnly=true;
    field.setAttribute('aria-label',t('share'));field.dir='ltr';field.value=address();status.replaceChildren(field);
    field.focus();field.select();
  }
});
$('#show').onclick=()=>{spec();dialog.showModal()};
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#print').onclick=()=>window.print();
window.addEventListener('beforeprint',spec);
localize();
update();
function fallback(){
  scene?.dispose();scene=null;
  canvas.hidden=true;$('.drawing').hidden=false;$('.tip').hidden=true;
}
canvas.addEventListener('lampfallback',fallback);
import('./lamp.js').then(({mountLamp})=>{
  canvas.hidden=false;
  scene=mountLamp(canvas);scene.update({...state,night});
  $('.drawing').hidden=true;$('.tip').hidden=false;
}).catch(fallback);
