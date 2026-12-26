const dishes=[
  {
    "name": "برغر الدبس",
    "cat": "برغر",
    "tag": "لحم سماش، شيدر وبصل مكرمل بدبس الرمّان.",
    "ingredients": "خبز بريوش بالسمسم، لحم بقري، شيدر، بصل مكرمل، دبس رمّان، مخلّل، خس وطحينة.",
    "allergy": "قمح، حليب، بيض وسمسم",
    "i": 0,
    "img": "assets/meal-0.webp"
  },
  {
    "name": "دجاج كرنش",
    "cat": "برغر",
    "tag": "دجاج مقرمش، ملفوف بنفسجي وصوص حرّ.",
    "ingredients": "بريوش بالسمسم، صدر دجاج بتغليفة مقرمشة، سلطة ملفوف بنفسجي، مخلّل ومايونيز بالفلفل.",
    "allergy": "قمح، حليب، بيض وسمسم",
    "i": 1,
    "img": "assets/meal-1.webp"
  },
  {
    "name": "لفّة المسخّن",
    "cat": "لفّات",
    "tag": "دجاج مشوي وبصل بالسماق بلفّة صاج محمّصة.",
    "ingredients": "دجاج مفتّت، خبز صاج، بصل بزيت الزيتون، سماق، صنوبر وحبّ رمّان.",
    "allergy": "قمح وصنوبر",
    "i": 2,
    "img": "assets/meal-2.webp"
  },
  {
    "name": "فطيرة المحمّرة",
    "cat": "فطور",
    "tag": "فليفلة مشوية، جوز ودبس رمّان على عجين طري.",
    "ingredients": "عجينة قمح، فليفلة حمرا، جوز، فلفل حلبي، دبس رمّان وزيت زيتون.",
    "allergy": "قمح وجوز",
    "i": 3,
    "img": "assets/meal-3.webp"
  },
  {
    "name": "حلّوم الصبح",
    "cat": "فطور",
    "tag": "حلّوم مشوي، بندورة، نعنع ومعجون زيتون.",
    "ingredients": "خبز محمّص، شرائح حلّوم، بندورة، نعنع أخضر، زعتر ومعجون زيتون أسود.",
    "allergy": "قمح وحليب وقد تحتوي خلطة الزعتر على سمسم",
    "i": 4,
    "img": "assets/meal-4.webp"
  },
  {
    "name": "بطاطا السماق",
    "cat": "جانبيات",
    "tag": "بطاطا ذهبيّة، رشّة سماق وغموس طحينة بالليمون.",
    "ingredients": "بطاطا مقرمشة، سماق، بقدونس، ملح، وبجانبها طحينة بالليمون.",
    "allergy": "سمسم، وتُراجع مكوّنات التغليفة وزيت القلي المشترك",
    "i": 5,
    "img": "assets/meal-5.webp"
  }
]
const icons={heart:'<path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1A5.5 5.5 0 0 0 3 12.5L12 21l8.8-8.5a5.6 5.6 0 0 0 0-7.8Z"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',stars:'<path d="m10 3 2.3 7 6.7 2-6.7 2L10 21l-2.2-7L1 12l6.8-2L10 3Zm9-2v6m-3-3h6m-2 13v4m-2-2h4"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',utensils:'<path d="M3 3v6a4 4 0 0 0 8 0V3M7 3v18m13 0V3c-3.5 2-5 7-5 11h5"/>',shop:'<path d="M4 12v9h16v-9M2 8l2-5h16l2 5a3.33 3.33 0 0 1-6.67 0 3.33 3.33 0 0 1-6.66 0A3.33 3.33 0 0 1 2 8ZM9 21v-6h6v6"/>',expand:'<path d="M3 9V3h6M3 15v6h6m6-18h6v6m0 6v6h-6"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8m-4-4h8"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',down:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1"/>',play:'<path d="M6 3v18l15-9Z"/>',pause:'<path d="M7 4v16M17 4v16"/>',check:'<path d="m4 13 5 5L20 6"/>'}
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), icon=n=>'<i aria-hidden="true"><svg viewBox="0 0 24 24">'+icons[n]+'</svg></i>'
function renderIcons(){$$('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon))}
renderIcons()
function loadValue(key,fallback){try{return JSON.parse(localStorage.getItem('aifood-'+key))??fallback}catch{return fallback}}
function saveValue(key,x){try{localStorage.setItem('aifood-'+key,JSON.stringify(x));return true}catch{return false}}
function primaryNav(){if(!$('#navToggle'))return;function toggle(open){$('#navToggle').setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open);$('#navToggle').innerHTML=icon(open?'close':'menu')}
$('#navToggle').onclick=()=>toggle(!$('#nav').classList.contains('open'));document.addEventListener('click',e=>{if(!e.composedPath().includes($('#navToggle'))&&$('#nav').classList.contains('open'))toggle(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})}
primaryNav()
const modal=$('#modal')
function dialog(content,wide=false){modal.className=wide?'wide':'';modal.innerHTML='<button class="icon close" aria-label="إغلاق" data-close>'+icon('close')+'</button>'+content;if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('[data-close]').onclick=()=>modal.close();modal.querySelector('[data-close]').focus({preventScroll:true})}
if(modal)modal.onclick=e=>{if(e.target===modal){const a=modal.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)modal.close()}}
let toastId;function toast(msg){const el=$('.toast');el.hidden=false;el.textContent=msg;clearTimeout(toastId);toastId=setTimeout(()=>el.hidden=true,2700)}
