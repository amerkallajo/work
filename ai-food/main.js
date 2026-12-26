(() => {
'use strict'
const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal')
const {menu,today,date,day,calendar,add,photo,map,esc:E}=Menu,D=MenuData
const icons={
adjust:'<path d="M3 7h6m5 0h7M3 17h10m5 0h3"/><circle cx="11" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',heart:'<path d="M12 21 3 12C-2 6 6-1 12 6 18-1 26 6 21 12Z"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
pin:'<path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
star:'<path d="M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v7m-3.5-3.5h7"/>',
close:'<path d="M5 5l14 14M19 5 5 19"/>',prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
plus:'<path d="M12 5v14M5 12h14"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M7 3v5M17 3v5M8 15h4"/>',
plate:'<path d="M3 5v5a4 4 0 0 0 8 0V5M7 5v16M20 21V4q-6 3-5 11h5"/>',
leaf:'<path d="M21 3C18 6 0 3 5 18q16 5 16-15ZM3 21l12-11"/>',
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg>`
function read(k,f){try{return JSON.parse(localStorage.getItem('ai-food-lab-'+k)??localStorage.getItem('sumaqo-'+k))??f}catch{return f}}
function write(k,v){try{localStorage.setItem('ai-food-lab-'+k,JSON.stringify(v))}catch{toast(t('الحفظ لهالجلسة بس','Saved for this session only'))}}
let en=read('en',false),sel=today(),view='day',filter='all',slide=0,answers=[],custom=[],m=sel.slice(0,7),votes=read('votes',{}),favorites=read('favorites',null)
if(!Array.isArray(favorites)){try{favorites=(JSON.parse(localStorage.getItem('aifood-favorites'))||[]).map(i=>['R08','R23','R01','R10','R12','R05'][i]).filter(Boolean)}catch{favorites=[]}}
const t=(a,b)=>en?b:a,name=r=>en?r.en:r.ar,desc=r=>en?r.enDesc:r.desc
const visible=r=>r&&(D.preview||r.approved&&r.available)
const pool=()=>menu(sel).items
const heroList=()=>{
 const choices=pool().filter(r=>photo(r)&&!['drink','side','sweet'].includes(r.cat))
 return ['R01','R04',...choices.map(x=>x.id)].filter((id,i,ids)=>ids.indexOf(id)===i).map(id=>choices.find(r=>r.id===id)).filter(Boolean).slice(0,3)
}
const idTag=r=>'<b class="labid" dir="ltr">LAB / '+r.id.slice(1)+'</b>'
function when(d,short=false){return new Intl.DateTimeFormat(t('ar-SY-u-nu-latn','en-GB'),{timeZone:'UTC',weekday:short?'short':'long',day:'numeric',month:'short'}).format(date(d))}
const btn=(key,label,val='',cl='')=>`<button data-act="${key}" data-val="${E(val)}" class="${cl}">${label}</button>`
const circle=(key,label,val,ico,pressed)=>`<button data-act="${key}" data-val="${E(val)}" class="ico" aria-label="${E(label)}" ${pressed==null?'':'aria-pressed="'+pressed+'"'}>${icon(ico)}</button>`
let timer
function toast(msg){let el=$('#toast');el.textContent=msg;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2600)}
function dialog(title,html){modal.innerHTML=circle('close',t('إغلاق','Close'),'','close')+'<h2 id="title">'+title+'</h2>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('button').focus({preventScroll:true})}
function nav(){
 return `<a href="#menu" class="skip">${t('تخطّ إلى المنيو','Skip to menu')}</a><header><div class="frame row"><a href="#home" class="word"><img src="assets/logo.svg" alt="AI FOOD LAB"></a>
 <nav id="nav">${[['menu','المنيو','Menu'],['calendar','الرزنامة','Calendar'],['lab','على ذوقك','Your mix'],['shop','المختبر','Our lab'],['questions','الأسئلة','FAQ']].map(([k,a,b])=>'<a href="#'+k+'">'+t(a,b)+'</a>').join('')}</nav>
 <div class="inline tools">${btn('lang',t('EN','عربي'),'','lang')}${circle('faves',t('المفضّلة','Favorites'),'','heart')}<small id="counter"></small>${btn('quiz',icon('star')+t('اختارلي','Pick for me'),'','action')}
 <button class="ico navBtn" data-act="nav" aria-label="${t('القائمة','Navigation')}" aria-expanded="false" aria-controls="nav">${icon('menu')}</button></div></div></header>`
}
function hero(){
 const list=heroList()
 slide=list.length?slide%list.length:0
 const r=list[slide]
 return `<div class="frame front"><div class="pitch"><div class="stamp">${icon('pin')} ${t('دمشق، سوريا','Damascus, Syria')} <i></i> ${D.preview?t('قبل الافتتاح','Menu preview'):t('من الشباك','From our window')}</div>
 <h1>${t('الذكاء الاصطناعي<br><em>صار إلو طعمة.</em>','AI ideas.<br><em>Chef-made<br>food.</em>')}</h1>
 <p>${t('الذكاء الاصطناعي بيقترح الوصفة، والشيف بيجرّبها وبيظبطها عالذوق الشامي. ٤ أصناف ثابتة وصنفين جداد كل أسبوع.','AI suggests flavour pairings. Our chef tests them in a Damascus kitchen. Four staples and two weekly specials keep the menu short.')}</p>
 <div class="inline call"><a class="action" href="#menu">${t('شوف المنيو','View menu')} ${icon('next')}</a>${btn('builder',icon('plus')+t('ركّب وجبتك','Build a meal'),'','outline')}</div></div>
 <div class="portrait">${r?`<button class="heroImg" data-act="dish" data-val="${r.id}"><img width="1350" height="900" src="${photo(r)}" alt="${name(r)}" fetchpriority="high"></button>
 <div class="seal" aria-hidden="true">${idTag(r)}</div>
 <div class="row reel">${btn('dish',name(r),r.id)}${list.length>1?`<div class="inline" dir="ltr">${circle('slide',t('السابق','Previous'),-1,'prev')}<span>0${slide+1} / 0${list.length}</span>${circle('slide',t('التالي','Next'),1,'next')}</div>`:''}</div>`:`<img class="empty" src="assets/kit.webp" alt="${t('تصوّر تغليف آي فود لاب','AI FOOD LAB packaging concept')}">`}</div></div>`
}
function page(){
 document.documentElement.lang=t('ar','en');document.documentElement.dir=t('rtl','ltr')
 app.innerHTML=nav()+`<main id="main"><section id="home"></section>
 <section class="frame block" id="menu"><div class="row head"><div><b class="eyeline">${D.preview?t('منيو تجريبي • الصور للتصوّر','Preview menu • concept imagery'):t('من الشباك','At the window')}</b><h2>${t('منيو الأسبوع','This week’s menu')}</h2></div>
 <div class="inline modes">${[ ['today','اليوم','Today'],['tomorrow','بكرا','Tomorrow'],['week','الأسبوع','Week'],['month','الشهر','Month'] ].map(([k,a,b])=>btn('view',t(a,b),k)).join('')}</div></div>
 <div id="calendar"></div><div id="results"></div></section>
 <section id="lab"><div class="frame row block"><div><b class="eyeline">${t('مختبر النكهة','Flavour lab')}</b><h2>${t('شو عبالك؟','What do you fancy?')}</h2><p>${t('جاوب عن ٣ أسئلة لنقترح عليك صنف من المنيو اللي اخترته، أو ركّب وجبتك وشوف قيمها التقريبية.','Get a suggestion from the selected menu in three questions or build your own meal and see the estimates.')}</p></div><div class="inline">${btn('quiz',icon('star')+t('جرّب الاختبار','Taste quiz'),'','action')+btn('builder',t('ركّب وجبتك','Build a meal'),'','outline')+btn('vote',t('شو منرجّع؟','Bring it back'),'','outline')}</div></div></section>
 <section id="shop" class="frame block story"><div><b class="eyeline">${t('آي فود لاب • دمشق','AI FOOD LAB • Damascus')}</b><h2>${t('من الفكرة للصاج','From idea to griddle')}</h2><p>${t('شو بيصير لو جمعنا حموضة السمّاق مع دجاج مشوي ولبن بالثوم؟ هيك بتبلّش التجربة. الذكاء الاصطناعي بيقترح خلطات، والشيف بيجرّب المقادير والقرمشة قبل ما يختار الوصفة.','What if tangy sumac met grilled chicken and garlic yogurt in warm saj? That’s how a trial starts. AI suggests the pairing. Our chef tests the balance and crunch before a recipe makes the cut.')}</p>
 <p>${t('هدفنا نشوي ونخبز بلا زيوت طبخ مضافة. لازم نتأكّد من مكوّنات الخبز والصلصات مع المورّدين قبل ما نوعدك بهالشي.','We’re testing grilling and baking without added cooking oils. We’ll need to check even the bread and sauces with suppliers before we can make that promise.')}</p>
 <h3>${t('وين وإيمتى؟','Visit and contact')}</h3><p>${E(D.location)||t('دمشق • العنوان التفصيلي قيد التأكيد.','Damascus • exact address pending.')}<br>${E(D.hours)||t('لسّا ما تحددت ساعات الافتتاح.','Hours are still to be confirmed.')}<br>${E(D.contact)||t('رح نعلن رقم التواصل مع الافتتاح.','Contact details will follow at launch.')}</p></div>
 <div class="gallery">${gallery().map(([file,ar,eng])=>btn('photo','<img loading="lazy" src="assets/'+file+'" alt="'+E(t(ar,eng))+'"><span>'+t(ar,eng)+'</span>',file)).join('')}</div></section>
 <section id="questions" class="frame block"><h2>${t('أسئلة عالسريع','Quick answers')}</h2>${[
 ['فيني اطلب من هون؟','Can I order here?','الموقع لاستكشاف المنيو. ما منستقبل طلبات أو مدفوعات من هون.','This menu is for browsing. We don’t collect orders or payments here.'],
 ['كيف بيتغيّر المنيو؟','How does the menu change?','٤ أصناف ثابتة مع المشروب، وصنفين بيتبدّلوا كل أسبوع. كل يوم منسلّط الضوء على واحد من الستة. الرزنامة تجريبية قبل الافتتاح.','Four staples including a drink, plus two weekly specials. The daily pick is one of those six. The opening calendar is illustrative.'],
 ['عندي حساسية، شو بعمل؟','What if I have allergies?','قائمة المكونات والحساسيات أولية. الأدوات مشتركة، تأكد من الشيف قبل الأكل. الدهون الطبيعية موجودة.','Ingredient and allergen lists are provisional. Equipment is shared. Ask the chef before eating. Foods contain natural fats.'],
 ['كيف حسبتوا القيم؟','How are nutrients estimated?','من أوزان الوصفة ومراجع غذائية عامة. النتائج تقريبية وبتتغير مع المورّد والطهي.','We use planned weights and reference nutrient values. Actual values will vary by supplier and cooking.'],
 ['مين بيشوف تصويتي؟','Who sees my vote?','التصويت والمفضلة تجربة خاصة بهالجهاز. ما بينبعت شي للمطعم.','Votes and favourites stay in this browser. They aren’t sent to the restaurant.']
 ].map(([a,b,c,d])=>'<details><summary>'+t(a,b)+'</summary><p>'+t(c,d)+'</p></details>').join('')}</section></main>
 <footer><div class="frame row"><a href="#home"><img src="assets/logo.svg" alt="AI FOOD LAB"></a><span>${t('الذكاء الاصطناعي صار إلو طعمة.','AI ideas. Chef-made food.')}</span>${btn('lang',t('English','عربي'))}</div></footer>`
 refresh()
}
function gallery(){return [['shop.webp','تصوّر الواجهة نهارًا','Daytime facade concept'],['night.webp','تصوّر الواجهة مساءً','Evening facade concept'],['kit.webp','تصوّر التغليف','Packaging study']]}
function schedule(){
 const dates=view==='month'?calendar(m):view==='week'?Array.from({length:7},(_,i)=>add(sel,i)):[sel]
 let top=`<div class="row pick"><label>${icon('cal')} ${when(sel)} <input aria-label="${t('التاريخ','Date')}" type="date" min="2001-01-01" max="2098-12-31" value="${sel}" id="mealDate"></label>${view==='month'?'<input type="month" aria-label="'+t('الشهر','Month')+'" min="2001-01" max="2098-12" id="monthDate" value="'+m+'">':''}</div>`
 if(view==='day')return top
 let pad=view==='month'?(day(dates[0])+1)%7:0
 return top+'<div class="dategrid '+view+'">'+(view==='month'?t(['سبت','أحد','اثنين','ثلاثا','أربعا','خميس','جمعة'],['Sat','Sun','Mon','Tue','Wed','Thu','Fri']).map(x=>'<b>'+x+'</b>').join('')+'<span></span>'.repeat(pad):'')+dates.map(d=>{
  const p=menu(d)
  const title=p.featured?name(p.featured):p.open?t('قيد الاختيار','Pending'):t('راحة','Closed')
  return '<button data-act="pick" data-val="'+d+'" aria-label="'+E(when(d)+' • '+title)+'" aria-pressed="'+(d===sel)+'" class="'+(d===sel?'on ':'')+(p.open?'':'rest')+'"><b>'+(view==='month'?Number(d.slice(-2)):when(d,true))+'</b><span>'+E(title)+'</span></button>'
 }).join('')+'</div>'
}
function refresh(){
 $('#home').innerHTML=hero()
 $('#calendar').innerHTML=schedule()
 for(const el of document.querySelectorAll('[data-act="view"]'))el.setAttribute('aria-pressed',el.dataset.val===(view==='day'?(sel===today()?'today':sel===add(today(),1)?'tomorrow':''):view))
 const p=menu(sel),f=p.featured
 const types=[['all','الكل','All'],['fixed','الثوابت','Staples'],['new','الجديد','Specials'],['breakfast','فطور','Breakfast'],['lunch','غداء','Lunch'],['balanced','خيارات متوازنة','Balanced'],['protein','بروتين ٢٥غ+','25g+ protein'],['veg','نباتي','Vegetarian'],['extras','عَ جنب','Sides & drinks']]
 const list=(!f?[]:[f,...p.items.filter(x=>x!==f)]).filter(r=>({all:true,fixed:p.base.includes(r),new:p.rotation.includes(r),breakfast:r.cat==='breakfast',lunch:['wrap','burger','bowl','salad'].includes(r.cat),balanced:['bowl','salad'].includes(r.cat),protein:r.protein>=25,veg:r.tags.includes('veg'),extras:['side','sweet','drink'].includes(r.cat)})[filter])
 $('#results').innerHTML=p.items.length?`<div class="filters"><div class="inline">${types.slice(0,3).map(([k,a,b])=>btn('filter',t(a,b),k,k===filter?'on':'')).join('')}<button data-act="extraFilters" aria-expanded="${types.slice(3).some(([k])=>k===filter)}" aria-controls="moreFilters">${icon('adjust')} ${t('فلترة','Filter')}</button></div>
 <div class="inline" id="moreFilters" ${types.slice(3).some(([k])=>k===filter)?'':'hidden'}>${types.slice(3).map(([k,a,b])=>btn('filter',t(a,b),k,k===filter?'on':'')).join('')}</div></div>
 <div class="cards">${list.map(r=>card(r,r===f?t('طبق اليوم','Daily pick'):p.rotation.includes(r)?t('هالأسبوع','This week'):'')).join('')}</div>
 ${list.length?'':'<p>'+t('ما في طبق بهالاختيار.','No match in this menu.')+' '+btn('filter',t('عرض الكل','Show all'),'all','outline')+'</p>'}
 <p class="note">${t('القيم للحصّة تقديرية. الأطباق النباتية قد تحتوي على البيض والحليب.','Values per portion are estimates. Vegetarian dishes may contain eggs or dairy.')}</p>`:'<p>'+(!p.open?t('استراحة بهاليوم. جرّب تاريخ تاني.','Closed on this date. Try another day.'):t('ما في أصناف معلنة لهاليوم.','No items announced for this day.'))+'</p>'
 saved()
}
function card(r,tag){
 return `<article>${circle('save',t('حفظ ','Save ')+name(r),r.id,'heart',favorites.includes(r.id))}<button class="info" data-act="dish" data-val="${r.id}">${photo(r)?'<img loading="lazy" alt="" src="'+photo(r)+'">':''}
 <div class="detail"><div class="row"><small>${tag||t('من الأساسيات','Signature')}</small>${idTag(r)}</div><h3>${name(r)}</h3><p>${desc(r)}</p><div class="nutri">${r.kcal} ${t('سعرة تقريبًا','est. kcal')} · ${r.protein} ${t('غ بروتين','g protein')} ${E(r.price)}</div></div></button></article>`
}
function saved(){
 const n=favorites.filter(id=>visible(map.get(id))).length
 $('#counter').textContent=n||'';document.querySelectorAll('[data-act="save"]').forEach(el=>{el.setAttribute('aria-pressed',favorites.includes(el.dataset.val));if(el.classList.contains('action'))el.innerHTML=icon('heart')+(favorites.includes(el.dataset.val)?t('إزالة من المفضّلة','Unsave'):t('حفظ','Save'))})
}
function nutrients(items){
 return '<div class="nutrition">'+[['kcal','سعرة','kcal'],['protein','بروتين','protein'],['carbs','كربوهيدرات','carbs'],['fat','دهون','fat'],['fiber','ألياف','fibre']].map(([k,a,b])=>'<span><b>'+Math.round(items.reduce((x,r)=>x+r[k],0)*10)/10+(k==='kcal'?'':t('غ','g'))+'</b>'+t(a,b)+'</span>').join('')+'</div>'
}
function dish(r,matched=false){
 if(!visible(r))return
 const onMenu=pool().includes(r)
 const picture=photo(r)?'<img class="wide" alt="" src="'+photo(r)+'"><small class="photoNote">'+t('الصورة تصوّر مبدئي وقد تختلف مكوّناتها. راجع القائمة أدناه واسأل الشيف عن الحساسية.','This is a concept image. Ingredients may differ. Check the list below and ask the chef about allergens.')+'</small>':''
 dialog(name(r),(matched?'<b>'+t('اقتراح حسب ذوقك','Your match')+'</b>':'')+`${idTag(r)}${picture}${onMenu?'':'<p>'+t('هالوصفة خارج منيو التاريخ المختار.','This recipe is outside the selected menu.')+'</p>'}<p>${desc(r)} ${E(r.price)}</p>
 <h3>${t('المكوّنات المقترحة','Proposed ingredients')}</h3><p>${r.ingredients.map(x=>x[+en]).join(t('، ', ', '))}</p>
 <h3>${t('تنبيه حساسية','Allergen notice')}</h3><p>${en?r.enAllergy:r.allergy} • ${t('أدوات مشتركة، تأكّد من الشيف قبل الأكل.','Shared equipment. Check with the chef before eating.')}</p>
 <h3>${t('تقديرات للحصّة','Estimated per portion')}</h3>${nutrients([r])}
 <div class="inline">${btn('save','',r.id,'action')}${onMenu?btn('builder',t('كمّل وجبتك','Build around this'),r.id,'outline'):''}${matched?btn('quiz',t('من جديد','Retake'),'','outline'):''}</div>`)
 saved()
}
function choices(items){return items.map(r=>btn('dish',name(r)+icon('plus'),r.id,'choice')).join('')}
function quiz(){
 if(!pool().length)return dialog(t('ما في منيو بهالتاريخ','No menu for this day'),btn('calendar',t('تغيير التاريخ','Pick a day'),'','action'))
 const qs=[[t('شو بتحب؟','Choose a base'),[['chicken','دجاج','Chicken'],['beef','لحم','Beef'],['veg','نباتي','Vegetarian'],['any','أي شي','Any']]], [t('أي نكهة؟','Pick a flavour'),[['tangy','حامض','Tangy'],['smoky','شوي','Smoky'],['spicy','حرّ','Spicy'],['herby','أعشاب','Herby'],['crunchy','قرمشة','Crunchy']]], [t('شو شكل الوجبة؟','Pick a format'),[['wrap','لفّة','Wrap'],['breakfast','فطور','Breakfast'],['bowl','طبق','Bowl'],['salad','سلطة','Salad'],['burger','برغر','Burger']]]]
 if(answers.length===3){
 const [base,flavour,kind]=answers
 const score=r=>Number(r.tags.includes(flavour))*3+Number(r.cat===kind)*4+Number(menu(sel).items.includes(r))
 const match=pool().filter(r=>!['drink','side','sweet'].includes(r.cat)&&(base==='any'||base==='veg'&&r.tags.includes('veg')||base!=='veg'&&r.ingredients.some(x=>x[1].toLowerCase().includes(base)))).sort((a,b)=>score(b)-score(a))[0]
 if(match)return dish(match,true)
 return dialog(t('ما لقينا تطابق','No match'),btn('quiz',t('من جديد','Try again'),'','action'))
 }
 const [q,opts]=qs[answers.length]
 const mains=pool().filter(r=>!['drink','side','sweet'].includes(r.cat))
 const possible=mains.filter(r=>!answers.length||answers[0]==='any'||(answers[0]==='veg'?r.tags.includes('veg'):r.ingredients.some(x=>x[1].toLowerCase().includes(answers[0]))))
 const allowed=k=>answers.length===0?(k==='any'||mains.some(r=>k==='veg'?r.tags.includes(k):r.ingredients.some(x=>x[1].toLowerCase().includes(k)))):answers.length===1?possible.some(r=>r.tags.includes(k)):possible.some(r=>r.cat===k)
 if(!possible.length)return dialog(t('ما في وجبات رئيسية بهالتاريخ','No mains on this date'),btn('calendar',t('تغيير التاريخ','Pick a day'),'','action'))
 dialog(q,'<p>'+t('اقتراح من منيو اليوم المختار.','Matched locally from the selected menu.')+' '+(answers.length+1)+'/3</p>'+opts.filter(([k])=>allowed(k)).map(([k,a,b])=>btn('answer',t(a,b),k,'choice')).join('')+(answers.length?btn('back',t('السابق','Back'),'','outline'):''))
}
function builder(id){
 const available=menu(sel).items
 const groups=[['main','الوجبة','Main'],['side','الجانبي','Side'],['drink','المشروب','Drink']]
 if(!available.length)return dialog(t('ما في منيو بهالتاريخ','No menu for this day'),btn('calendar',t('تغيير التاريخ','Pick a day'),'','action'))
 const list=available.slice()
 const type=r=>r.cat==='drink'?'drink':['side','sweet'].includes(r.cat)?'side':'main'
 dialog(t('ركّب وجبتك','Build a meal'),'<p>'+when(sel)+t(' • تجربة بلا طلب. التقديرات بتتغيّر حسب اختيارك.',' • Preview only. Estimates follow your choices.')+'</p>'+groups.filter(([k])=>list.some(r=>type(r)===k)).map(([k,a,b])=>'<label>'+t(a,b)+'<select class="mealChoice"><option value="">—</option>'+list.filter(r=>type(r)===k).map(r=>'<option value="'+r.id+'" '+(r.id===id?'selected':'')+'>'+name(r)+'</option>').join('')+'</select></label>').join('')+'<div id="combined"></div>')
 combine()
}
function combine(){custom=Array.from(document.querySelectorAll('.mealChoice'),x=>map.get(x.value)).filter(Boolean);$('#combined').innerHTML=nutrients(custom)+'<p>'+custom.map(r=>name(r)+' • '+(en?r.enAllergy:r.allergy)).join('<br>')+'</p>'+t('تقديري • تحقّق من الحساسية مع الشيف','Estimates • confirm allergens with the chef')}
function vote(){
 let group=menu(sel).rotation
 if(!group.length)return dialog(t('ما في تصويت بهالتاريخ','No vote for this day'),btn('calendar',t('تغيير التاريخ','Pick a day'),'','action'))
 dialog(t('شو منرجّع؟','Bring it back'),'<p>'+t('صوت واحد لكل تاريخ، محفوظ هون بس. فيك تبدّله.','One choice per date, saved only here. You can change it.')+'</p>'+group.map(r=>btn('choose',name(r)+(votes[sel]===r.id?' ✓':''),r.id,'choice')).join(''))
}
function closeMenu(){ $('#nav').classList.remove('open');$('.navBtn').setAttribute('aria-expanded','false')}
function shift(i){if(heroList().length<2)return;slide=(slide+i+heroList().length)%heroList().length;$('#home').innerHTML=hero()}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]'),act=el?.dataset.act,v=el?.dataset.val
 if(act!=='nav')closeMenu()
 if(e.target.closest('a[href="#calendar"]')){view='month';m=sel.slice(0,7);refresh()}
 if(!el)return
 switch(act){
 case 'nav':el.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));break
 case 'lang':en=!en;write('en',en);page();break
 case 'slide':shift(+v);break
 case 'view':view=['week','month'].includes(v)?v:'day';if(view==='day')sel=add(today(),+(v==='tomorrow'));m=sel.slice(0,7);filter='all';refresh();break
 case 'pick':sel=v;filter='all';refresh();$('#results').scrollIntoView({block:'start'});break
 case 'calendar':modal.close();view='month';refresh();$('#menu').scrollIntoView();break
 case 'extraFilters':$('#moreFilters').hidden=!$('#moreFilters').hidden;el.setAttribute('aria-expanded',!$('#moreFilters').hidden);break
 case 'filter':filter=v;refresh();break
 case 'save':favorites=favorites.includes(v)?favorites.filter(x=>x!==v):[...favorites,v];write('favorites',favorites);saved();break
 case 'faves':dialog(t('المفضّلة','Favourites'),choices(favorites.map(id=>map.get(id)).filter(visible))||'<p>'+t('اضغط عالقلب لتحفظ وصفة بهالجهاز.','Use the heart to save recipes on this device.')+'</p>');break
 case 'close':modal.close();break
 case 'quiz':answers=[];quiz();break
 case 'answer':answers.push(v);quiz();break
 case 'back':answers.pop();quiz();break
 case 'builder':builder(v);break
 case 'dish':history.pushState(null,'','#dish/'+v);dish(map.get(v));break
 case 'vote':vote();break
 case 'choose':votes[sel]=v;write('votes',votes);vote();break
 case 'photo':{const f=gallery().find(x=>x[0]===v);if(f)dialog(t(f[1],f[2]),'<img class="wide" src="assets/'+v+'" alt="">');break}
 }
})
document.addEventListener('change',e=>{
 if(e.target.matches('.mealChoice'))combine()
 if(!e.target.validity?.valid||!e.target.value)return
 if(e.target.id==='mealDate'){sel=e.target.value;m=sel.slice(0,7);filter='all';refresh()}
 if(e.target.id==='monthDate'){m=e.target.value;sel=m+'-01';filter='all';refresh()}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
let start
app.addEventListener('touchstart',e=>{start=e.target.closest('.portrait')?e.touches[0]:null},{passive:true})
app.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)shift(dx>0?-1:1);start=null},{passive:true})
function openLink(){
 if(location.hash.startsWith('#dish/')){
  const r=map.get(location.hash.slice(6))
  if(visible(r))return dish(r)
  toast(t('الوصفة غير متاحة حالياً.','That recipe is currently unavailable.'))
 }
 if(modal.open)modal.close()
 if(location.hash==='#calendar'&&view!=='month'){view='month';m=sel.slice(0,7);refresh()}
}
modal.addEventListener('close',()=>{if(!modal.open&&location.hash.startsWith('#dish/'))history.replaceState(null,'',location.href.split('#')[0])})
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX!==0){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
window.addEventListener('hashchange',openLink)
page();openLink()
if('serviceWorker'in navigator&&location.protocol!=='file:'){
 const worker=navigator.serviceWorker
 if(worker.controller)worker.addEventListener('controllerchange',()=>location.reload(),{once:true})
 worker.register('./sw.js').catch(()=>{})
}
})()
