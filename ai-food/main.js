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
let en=read('en',false),sel=today(),view='day',slide=0,answers=[],m=sel.slice(0,7),votes=read('votes',{}),favorites=read('favorites',null)
let section='lunch',format='sandwich',protein='chicken',grain='rice',filter='all',draft={}
if(!Array.isArray(favorites))favorites=[]
if(!votes||typeof votes!=='object')votes={}
const t=(a,b)=>en?b:a,name=r=>E(en?r.en:r.ar),desc=r=>E(en?r.enDesc:r.desc)
const visible=r=>r&&(D.preview||r.approved&&r.available)
const pool=()=>menu(sel).items
const groups={
 breakfast:['فطور','Breakfast'],lunch:['غداء','Lunch'],special:['جديد اليوم','Daily duo'],sauce:['صوصات','Sauces'],sweet:['حلو عالماشي','To go'],drink:['مشروبات','Drinks'],
 sandwich:['ساندويش وبرغر','Sandwiches & burgers'],salad:['سلطة','Salad'],grains:['رز أو برغل','Rice or bulgur'],
 rice:['رز','Rice'],bulgur:['برغل','Bulgur'],beef:['لحم','Beef'],chicken:['دجاج','Chicken'],veg:['نباتي','Vegetarian'],any:['أي خيار','Any'],protein:['بروتين ٢٥ غ فأكثر','25 g+ protein'],all:['كل الخيارات','All options']
}
const label=k=>t(...groups[k])
const formats=['sandwich','salad','grains'],sections=['lunch','breakfast','special','sauce','sweet','drink']
const art={sandwich:'sandwich',salad:'salad',grains:'grains',breakfast:'breakfast',special:'daily',sauce:'sauces',sweet:'sweets',drink:'drinks'}
const imageFor=k=>'assets/lab-'+art[k]+'.webp'
const meal=r=>Menu.isMeal(r)
const heroList=['sandwich','salad','grains']
const idTag=r=>'<b class="labid" dir="ltr">LAB / '+r.id.slice(1)+'</b>'
function when(d,short=false){return new Intl.DateTimeFormat(t('ar-SY-u-nu-latn','en-GB'),{timeZone:'UTC',weekday:short?'short':'long',day:'numeric',month:'short'}).format(date(d))}
const btn=(key,label,val='',cl='')=>`<button data-act="${key}" data-val="${E(val)}" class="${cl}">${label}</button>`
const circle=(key,label,val,ico,pressed)=>`<button data-act="${key}" data-val="${E(val)}" class="ico" aria-label="${E(label)}" ${pressed==null?'':'aria-pressed="'+pressed+'"'}>${icon(ico)}</button>`
let timer
function toast(msg){let el=$('#toast');el.textContent=msg;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2600)}
function dialog(title,html){modal.innerHTML=circle('close',t('إغلاق','Close'),'','close')+'<h2 id="title">'+title+'</h2>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('button').focus({preventScroll:true})}

function nav(){
 return `<a href="#menu" class="skip">${t('تخطّ إلى المنيو','Skip to menu')}</a><header><div class="frame row"><a href="#home" class="word"><img src="assets/logo.svg" alt="AI FOOD LAB"></a>
 <nav id="nav">${['breakfast','lunch','special','sauce'].map(k=>btn('jump',label(k),k)).join('')}${btn('jump',t('حلو','Sweets'),'sweet')+btn('jump',label('drink'),'drink')}<a href="#shop">${t('المختبر','Our lab')}</a></nav>
 <div class="inline tools">${btn('lang',t('EN','عربي'),'','lang')}${circle('faves',t('المفضّلة','Favorites'),'','heart')}<small id="counter"></small>${btn('quiz',icon('star')+t('اختارلي','Pick for me'),'','action')}
 <button class="ico navBtn" data-act="nav" aria-label="${t('القائمة','Navigation')}" aria-expanded="false" aria-controls="nav">${icon('menu')}</button></div></div></header>`
}
function hero(){
 const k=heroList[slide]
 const [intro,head,em,copy]=[
 [t('من مطبخنا بدمشق','Damascus kitchen'),t('شو عبالك','What’s for'),t('عالغدا؟','lunch?'),t('ساندويش، سلطة، أو صحن من رز أو برغل. اختار دجاج أو لحم، وكمّلها بصوص من السبعة.','Grab a sandwich, salad or grain bowl. Pick chicken or beef and pair it with one of seven sauces.')],
 [t('سلطات المختبر','Salad lab'),t('خفيفة،','Fresh,'),t('وفيها قرمشة.','with a crunch.'),t('خضرة وليمون، ملفوف وتفاح، أو حمّص بطحينة. جرّبها مع دجاج مشوي أو كفتة.','Garden lemon, crisp apple slaw or tahini chickpeas. Try grilled chicken or beef.')],
 [t('أطباق ساخنة','Warm bowls'),t('رز مفلفل','Rice or'),t('ولا برغل؟','bulgur?'),t('اختار القاعدة والبروتين وواحدة من ثلاث خلطات، من الفليفلة المشوية لدبس الرمّان والقرفة.','Choose your grain and protein. Finish with one of three blends, from charred peppers to cinnamon and pomegranate.')]
 ][slide]
 return `<div class="backdrop portrait"><button class="heroImg" data-act="jump" data-val="${k}" aria-label="${label(k)}"><img fetchpriority="high" src="${slide?imageFor(k):'assets/lab-hero.webp'}" alt="${label(k)}"></button></div>
 <div class="frame front"><div class="pitch"><div class="stamp">${icon('pin')} ${intro} <i></i> ${D.preview?t('قبل الافتتاح','Menu preview'):t('من الشباك','From our window')}</div>
 <h1>${head}<br><em>${em}</em></h1><p>${copy}</p>
 <div class="inline call">${btn('jump',t('شوف المنيو','View menu')+icon('next'),k,'action')}${btn('builder',icon('plus')+t('ركّب وجبتك','Build a meal'),'','outline')}</div></div>
 <div class="row reel" dir="ltr">${circle('slide',t('السابق','Previous'),-1,'prev')}<span>0${slide+1}</span><b><i style="width:${(slide+1)*100/3}%"></i></b><span>03</span>${circle('slide',t('التالي','Next'),1,'next')}</div></div>`
}
function page(){
 document.documentElement.lang=t('ar','en');document.documentElement.dir=t('rtl','ltr')
 document.title=t('AI FOOD LAB | آي فود لاب • دمشق','AI FOOD LAB | Damascus')
 app.innerHTML=nav()+`<main id="main"><section id="home">${hero()}</section>
 <section class="frame" id="menu"><div class="row head"><h2>${t('المنيو','Menu')}</h2>
 <div class="inline modes">${[ ['today','اليوم','Today'],['tomorrow','بكرا','Tomorrow'],['week','الأسبوع','Week'],['month','الشهر','Month'] ].map(([k,a,b])=>btn('view',t(a,b),k)).join('')}</div></div>
 <div id="calendar"></div><div id="results"></div></section>
 <section id="lab"><div class="frame row block"><div><b class="eyeline">${t('آي فود لاب','AI FOOD LAB')}</b><h2>${t('الذكاء الاصطناعي صار إلو طعمة.','AI ideas. Chef-made food.')}</h2><p>${t('بكل يوم دوام في فكرتين من المختبر. اختار نكهة بتحب ترجع عالمنيو، أو جاوب عن ٣ أسئلة لنرشّحلك وجبة.','Two ideas for each opening day. Vote for a favourite or answer three questions to find your meal.')}</p></div><div class="inline">${btn('quiz',icon('star')+t('اختارلي','Pick for me'),'','action')+btn('vote',t('شو منرجّع؟','Cast a vote'),'','outline')}</div></div></section>
 <section id="shop" class="frame block story"><div><b class="eyeline">${t('آي فود لاب • دمشق','AI FOOD LAB • Damascus')}</b><h2>${t('من الفكرة للصاج','From idea to griddle')}</h2><p>${t('شو بيصير لو جمعنا حموضة السمّاق مع دجاج مشوي ولبن بالثوم؟ هيك بتبلّش التجربة. الذكاء الاصطناعي بيقترح خلطات، والشيف بيجرّب المقادير والقرمشة قبل ما يختار الوصفة.','What if tangy sumac met grilled chicken and garlic yogurt in warm saj? That’s how a trial starts. AI suggests the pairing. Our chef tests the balance and crunch before a recipe makes the cut.')}</p>
 <p>${t('هدفنا نشوي ونخبز بلا زيوت طبخ مضافة. لازم نتأكّد من مكوّنات الخبز والصلصات مع المورّدين قبل ما نوعدك بهالشي.','We’re testing grilling and baking without added cooking oils. We’ll need to check even the bread and sauces with suppliers before we can make that promise.')}</p>
 <h3>${t('وين وإيمتى؟','Visit and contact')}</h3><p>${E(D.location)||t('دمشق • العنوان التفصيلي قيد التأكيد.','Damascus • exact address pending.')}<br>${E(D.hours)||t('لسّا ما تحددت ساعات الافتتاح.','Hours are still to be confirmed.')}<br>${E(D.contact)||t('رح نعلن رقم التواصل مع الافتتاح.','Contact details will follow at launch.')}</p></div>
 <div class="gallery">${gallery().map(([file,ar,eng])=>btn('photo','<img loading="lazy" src="assets/'+file+'" alt="'+E(t(ar,eng))+'"><span>'+t(ar,eng)+'</span>',file)).join('')}</div></section>
 <section id="questions" class="frame block"><h2>${t('أسئلة عالسريع','Quick answers')}</h2>${[
 ['فيني اطلب من هون؟','Can I order here?','الموقع لاستكشاف المنيو. ما منستقبل طلبات أو مدفوعات من هون.','This menu is for browsing. We don’t collect orders or payments here.'],
 ['كيف بيتغيّر المنيو؟','How does the menu change?','صنفين بيتغيّروا بكل يوم دوام ضمن دورة من ستة أيام، وباقي المنيو ثابت. يوم الراحة ما بيستهلك دور من التجارب. الرزنامة مثال قبل الافتتاح.','Two specials rotate on a six-service-day cycle. A closed day does not advance the rotation. The calendar is a preview.'],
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
 let top=`<div class="row pick"><label>${icon('cal')} ${when(sel)} <input aria-label="${t('التاريخ','Date')}" type="date" min="2001-01-01" max="2098-12-31" value="${sel}" id="mealDate"></label><small>${D.preview?t('منيو تجريبي • الصور للتوضيح','Preview menu • concept imagery'):''} </small>${view==='month'?'<input type="month" aria-label="'+t('الشهر','Month')+'" min="2001-01" max="2098-12" id="monthDate" value="'+m+'">':''}</div>`
 if(view==='day')return top
 let pad=view==='month'?(day(dates[0])+1)%7:0
 return top+'<div class="dategrid '+view+'">'+(view==='month'?t(['سبت','أحد','اثنين','ثلاثا','أربعا','خميس','جمعة'],['Sat','Sun','Mon','Tue','Wed','Thu','Fri']).map(x=>'<b>'+x+'</b>').join('')+'<span></span>'.repeat(pad):'')+dates.map(d=>{
  const p=menu(d)
  const title=p.rotation.length?p.rotation.map(name).join(' • '):p.featured?name(p.featured):p.open?t('قيد الاختيار','Pending'):t('راحة','Closed')
  return '<button data-act="pick" data-val="'+d+'" aria-label="'+E(when(d)+' • '+title)+'" aria-pressed="'+(d===sel)+'" class="'+(d===sel?'on ':'')+(p.open?'':'rest')+'"><b>'+(view==='month'?Number(d.slice(-2)):when(d,true))+'</b><span>'+E(title)+'</span></button>'
 }).join('')+'</div>'
}
function optionSet(key,fields,current,cls=''){
 return `<div class="selects ${cls}">${fields.map(k=>`<button data-act="${key}" data-val="${k}" aria-pressed="${current===k}">${label(k)}</button>`).join('')}</div>`
}
const familyDesc=k=>({
 breakfast:t('ساندويشات صغيرة للمدرسة والدوام. اسأل عن الحساسية وشروط حفظ الساندويش قبل ما تاخده معك.','Small sandwiches for school and work. Check ingredients and storage before taking one away.'),
 special:t('اقتراحين من المختبر، بيتبدّلوا بكل يوم دوام.','Two ideas from the lab, changing each opening day.'),
 sweet:t('أربع تحلايات مغلّفة كل وحدة لحالها. راجع المكوّنات والحساسية قبل ما تختار.','Four individually wrapped treats. Check the ingredients and allergens before choosing.'),
 sauce:t('سبع نكهات للحصّة الإضافية. ضيف صوصك عالوجبة وشوف التقديرات بتتغيّر.','Seven optional dips. Pick one to see how it changes your meal.'),
 drink:t('ليمون ونعنع، كركديه برمّان، أو تفاح وزنجبيل.','Lemon and mint, hibiscus and pomegranate or apple and ginger.'),
 sandwich:t('كل بروتين إلو تلات تتبيلات، وحدة منها برغر.','Three flavours per protein, including a burger.'),
 salad:t('خضرة وليمون، ملفوف وتفاح، أو حمّص بطحينة.','Garden lemon, crisp apple slaw or tahini chickpeas.'),
 grains:t('نفس الخلطات الثلاث مع الرز أو البرغل.','Three blends, with your choice of rice or bulgur.')
})[k]
function selectOption(list,preferred){return list.includes(preferred)?preferred:list[0]}
const unique=(items,k)=>[...new Set(items.map(x=>x[k]).filter(Boolean))]
function refresh(){
 $('#calendar').innerHTML=schedule()
 for(const el of document.querySelectorAll('[data-act="view"]'))el.setAttribute('aria-pressed',el.dataset.val===(view==='day'?(sel===today()?'today':sel===add(today(),1)?'tomorrow':''):view))
 const p=menu(sel),avail=p.items
 if(!avail.length){
  $('#results').innerHTML=`<div class="closed"><h3>${p.open?t('ما في أصناف معلنة لهاليوم.','No items announced for this day.'):t('يوم راحة بالمطبخ.','The kitchen is closed.')}</h3>${btn('following',t('شوف أقرب يوم دوام','Next available menu'),'','action')}</div>`
  saved();return
 }
 const allowed=formats.filter(k=>avail.some(r=>r.family===k))
 const tabs=sections.filter(k=>k==='lunch'?allowed.length:avail.some(r=>r.family===k))
 section=selectOption(tabs,section)
 const lunch=section==='lunch'
 if(lunch)format=selectOption(allowed,format)
 const family=lunch?format:section
 let list=avail.filter(r=>r.family===family),controls=''
 if(lunch){
  const meats=unique(list,'proteinType')
  protein=selectOption(meats,protein)
  controls=optionSet('protein',meats,protein)
  list=list.filter(r=>r.proteinType===protein)
  if(format==='grains'){
   const grains=unique(list,'grain')
   grain=selectOption(grains,grain)
   controls+=optionSet('grain',grains,grain)
   list=list.filter(r=>r.grain===grain)
  }
 }
 const filterTypes=['all','veg','protein']
 if(filter!=='all')list=avail.filter(r=>meal(r)&&(filter==='veg'?r.tags.includes('veg'):r.protein>=25))
 const displayFormats=lunch&&filter==='all'?`<div class="formatBar">${allowed.map((k,i)=>`<button data-act="format" data-val="${k}" aria-pressed="${k===format}"><img alt="" src="${imageFor(k)}"><span>${label(k)}</span><b>0${i+1}</b></button>`).join('')}</div>`:''
 const additions=section==='special'?btn('vote',icon('star')+t('صوّت لصنف','Vote for a special'),'','outline'):''
 $('#results').innerHTML=`<div class="tabrow">${optionSet('section',tabs,filter==='all'?section:'','categories')}
 <label class="diet">${icon('adjust')}<select id="diet" aria-label="${t('فلترة كل الوجبات','Filter all meals')}">${filterTypes.map(k=>`<option value="${k}" ${k===filter?'selected':''}>${label(k)}</option>`).join('')}</select></label></div>
 ${displayFormats}
 <div class="dishgrid ${lunch&&filter==='all'?'lunch':''}"><div class="intro">
 ${family==='special'&&filter==='all'?`<div class="duoPhotos">${list.map(r=>'<img alt="'+name(r)+'" src="'+photo(r)+'">').join('')}</div>`:!lunch&&filter==='all'?`<img src="${imageFor(family)}" alt="${label(family)}">`:''}
 <div><h3>${label(filter==='all'?family:filter)}</h3>
 <p>${filter==='all'?familyDesc(family):t('من كل أقسام المنيو، حسب تقديرات الوصفات.','Across the menu, based on the proposed recipes.')}</p>
 <div class="inline options">${filter==='all'?controls+additions:btn('filter',t('رجوع للمنيو','Back to menu'),'all','outline')}</div></div></div>
 <div class="cards">${list.map(card).join('')||'<p>'+t('ما في تطابق بهاليوم.','No matches on this date.')+'</p>'}</div></div>
 <div class="row endnote"><small>${t('القيم تقديرية للحصّة. النباتي ممكن يحتوي بيض أو ألبان.','Values are estimates per portion. Vegetarian food may contain eggs or dairy.')}</small>${btn('builder',icon('plus')+t('ركّب وجبتك','Build a meal'),'','action')}</div>`
 saved()
}
function card(r){
 return `<article><button class="info" data-act="dish" data-val="${r.id}"><img loading="lazy" alt="" src="${photo(r)}">
 <span class="detail"><strong>${name(r)}</strong><small>${desc(r)}</small><bdi>${r.kcal} ${t('سعرة تقريباً','est. kcal')} · ${r.protein} ${t('غ بروتين','g protein')} ${E(r.price)}</bdi></span></button>
 <div class="edits">${circle('save',t('حفظ ','Save ')+name(r),r.id,'heart',favorites.includes(r.id))}${circle('builder',t('أضف للوجبة ','Build with ')+name(r),r.id,'plus')}</div></article>`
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
 <h3>${t('المكوّنات المقترحة','Proposed ingredients')}</h3><p>${r.ingredients.map(x=>E(x[+en])).join(t('، ', ', '))}</p>
 <h3>${t('تنبيه حساسية','Allergen notice')}</h3><p>${E(en?r.enAllergy:r.allergy)} • ${t('أدوات مشتركة، تأكّد من الشيف قبل الأكل.','Shared equipment. Check with the chef before eating.')}</p>
 <h3>${t('تقديرات للحصّة','Estimated per portion')}</h3>${nutrients([r])}
 <div class="inline">${btn('save','',r.id,'action')}${onMenu?btn('builder',t('كمّل وجبتك','Build around this'),r.id,'outline'):''}${matched?btn('quiz',t('من جديد','Retake'),'','outline'):''}</div>`)
 saved()
}
function choices(items){return items.map(r=>btn('dish',name(r)+icon('plus'),r.id,'choice')).join('')}
function noMenu(){
 dialog(t('ما في وجبات بهالتاريخ','No meals for this day'),btn('calendar',t('تغيير التاريخ','Pick a day'),'','action'))
}
function quiz(){
 const items=pool().filter(meal)
 if(!items.length)return noMenu()
 const [kind,base,flavour]=answers
 let list=items.filter(r=>(!kind||kind==='any'||r.family===kind)&&(!base||base==='any'||r.proteinType===base))
 if(answers.length===3){
  list.sort((a,b)=>Number(b.tags.includes(flavour))-Number(a.tags.includes(flavour)))
  if(list.length)return dish(list[0],true)
  return noMenu()
 }
 const n=answers.length
 const question=[t('شو عبالك تاكل؟','Choose a meal'),t('شو بتفضّل؟','Pick your protein'),t('شو النكهة الأقرب لذوقك؟','Which flavour sounds good?')][n]
 const tags={tangy:['حامض','Tangy'],smoky:['مشوي','Smoky'],spicy:['حرّ','Spicy'],herby:['أعشاب','Herby'],crunchy:['قرمشة','Crunchy'],sweet:['حلو','Sweet'],creamy:['كريمي','Creamy']}
 const options=n===2?Object.keys(tags).filter(k=>list.some(r=>r.tags.includes(k))):unique(list,n===0?'family':'proteinType')
 dialog(question,'<p>'+t('اقتراح حسب اختياراتك من منيو ','A match from the menu on ')+when(sel)+' · '+(n+1)+'/3</p>'+[...options,'any'].map(k=>btn('answer',tags[k]?t(...tags[k]):label(k),k,'choice')).join('')+(n?btn('back',t('السابق','Back'),'','outline'):''))
}
function builder(id){
 const meals=pool().filter(meal)
 if(!meals.length)return noMenu()
 const r=pool().find(x=>x.id===id)
 const primary=r&&meal(r)?r:meals.find(x=>x.family===(section==='lunch'?format:section)&&(!formats.includes(x.family)||x.proteinType===protein&&(format!=='grains'||grain===x.grain)))||meals[0]
 draft={family:primary.family,proteinType:primary.proteinType,grain:primary.grain,main:primary.id,sauce:'',sweet:'',drink:''}
 if(r&&!meal(r))draft[r.family]=r.id
 dialog(t('ركّب وجبتك','Build a meal'),'<p>'+when(sel)+t(' • معاينة بس، ما رح ينبعت طلب.',' • Preview only. No order is placed.')+'</p><div id="mix"></div><div id="combined" aria-live="polite"></div>')
 mix()
}
function mix(){
 const available=pool()
 let list=available.filter(meal)
 function select(field,title,keys,lab,optional=false){
  if(!keys.length){draft[field]='';return ''}
  draft[field]=keys.includes(draft[field])?draft[field]:optional?'':keys[0]
  return `<label>${title}<select class="mealChoice" data-field="${field}">${optional?'<option value="">'+t('بلا إضافة','None')+'</option>':''}${keys.map(k=>`<option value="${k}" ${k===draft[field]?'selected':''}>${lab(k)}</option>`).join('')}</select></label>`
 }
 const dishName=id=>name(map.get(id))
 let html=select('family',t('نوع الوجبة','Meal type'),unique(list,'family'),label)
 list=list.filter(r=>r.family===draft.family)
 if(formats.includes(draft.family)){
  html+=select('proteinType',t('البروتين','Protein'),unique(list,'proteinType'),label)
  list=list.filter(r=>r.proteinType===draft.proteinType)
  if(draft.family==='grains'){
   html+=select('grain',t('القاعدة','Base'),unique(list,'grain'),label)
   list=list.filter(r=>r.grain===draft.grain)
  }
 }
 html+=select('main',t('الاختيار','Recipe'),list.map(r=>r.id),dishName)
 for(const k of ['sauce','sweet','drink'])html+=select(k,label(k),available.filter(r=>r.family===k).map(r=>r.id),dishName,true)
 $('#mix').innerHTML=html
 const custom=['main','sauce','sweet','drink'].map(k=>map.get(draft[k])).filter(Boolean)
 $('#combined').innerHTML=`<h3>${t('مجموع الوجبة التقديري','Estimated meal totals')}</h3>${nutrients(custom)}<h3>${t('تنبيه حساسية','Allergen notice')}</h3><p>${custom.map(r=>name(r)+' · '+E(en?r.enAllergy:r.allergy)).join('<br>')}</p><small>${t('الأدوات مشتركة. تأكّد من الشيف قبل الأكل.','Shared equipment. Confirm allergens with the chef.')}</small>`
}
function vote(){
 let group=menu(sel).rotation
 if(!group.length)return dialog(t('ما في تصويت بهالتاريخ','No vote for this day'),btn('calendar',t('تغيير التاريخ','Pick a day'),'','action'))
 dialog(t('شو منرجّع؟','Bring it back'),'<p>'+t('صوت واحد لكل تاريخ، محفوظ هون بس. فيك تبدّله.','One choice per date, saved only here. You can change it.')+'</p>'+group.map(r=>btn('choose',name(r)+(votes[sel]===r.id?' ✓':''),r.id,'choice')).join(''))
}
function closeMenu(){ $('#nav').classList.remove('open');$('.navBtn').setAttribute('aria-expanded','false')}

function shift(i){
 slide=(slide+i+heroList.length)%heroList.length
 $('#home').innerHTML=hero()
}
function jump(k){
 section=formats.includes(k)?'lunch':k
 if(formats.includes(k))format=k
 filter='all'
 refresh()
 $('#menu').scrollIntoView()
}
function changeDate(d){
 sel=d;m=sel.slice(0,7);filter='all';refresh()
}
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
 case 'pick':section='special';changeDate(v);$('#results').scrollIntoView({block:'start'});break
 case 'calendar':modal.close();view='month';refresh();$('#menu').scrollIntoView();break
 case 'jump':jump(v);break
 case 'section':case 'format':case 'grain':case 'protein':
  if(act==='section'){section=v;filter='all'}else if(act==='format')format=v;else if(act==='grain')grain=v;else protein=v
  refresh();document.querySelector('[data-act="'+act+'"][data-val="'+v+'"]')?.focus({preventScroll:true});break

 case 'following':{
  let next=sel
  for(let i=0;i<60;i++){
   next=add(next,1)
   if(next>'2098-12-31')break
   if(menu(next).items.length){view='day';changeDate(next);return}
  }
  toast(t('ما في منيو قريب معلن','No upcoming menu yet'));break
 }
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
 if(e.target.matches('.mealChoice')){
  const k=e.target.dataset.field;draft[k]=e.target.value;mix()
  $('#mix [data-field="'+k+'"]')?.focus({preventScroll:true})
  return
 }
 if(e.target.id==='diet'){filter=e.target.value;refresh();$('#diet').focus({preventScroll:true});return}
 if(!e.target.validity?.valid||!e.target.value)return
 if(e.target.id==='mealDate'){sel=e.target.value;m=sel.slice(0,7);filter='all';refresh()}
 if(e.target.id==='monthDate'){m=e.target.value;sel=m+'-01';filter='all';refresh()}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
let start
app.addEventListener('touchstart',e=>{start=e.target.closest('#home')?e.touches[0]:null},{passive:true})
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
