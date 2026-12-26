let faves=loadValue('favorites',[]),filter='الكل',slide=0
function cards(){
$('#filters').innerHTML=['الكل','برغر','لفّات','فطور','جانبيات'].map(c=>`<button class="tab ${c===filter?'active':''}" aria-pressed="${c===filter}" data-cat="${c}">${c}</button>`).join('')
$('#meals').innerHTML=dishes.filter(d=>filter==='الكل'||d.cat===filter).map(d=>`<article class="meal"><button class="mealView" data-item="${d.i}"><img loading="lazy" width="512" height="512" alt="" src="${d.img}"><div><h3>${d.name} ${icon('plus')}</h3><p>${d.tag}</p></div></button><button class="icon heart" data-save="${d.i}" aria-label="حفظ ${d.name} في المفضلة">${icon('heart')}</button></article>`).join('');refreshSaves()}
function refreshSaves(){$('#faveCount').hidden=!faves.length;$('#faveCount').textContent=faves.length;$$('[data-save]').forEach(el=>{const saved=faves.includes(+el.dataset.save);el.setAttribute('aria-pressed',saved);if(!el.classList.contains('icon'))el.innerHTML=icon('heart')+(saved?'إزالة من المفضلة':'حفظ بالمفضلة')})}
function favorites(){dialog(`<div class="inside"><div class="kicker">على هالجهاز</div><h2 id="dialogTitle">وجباتك المفضّلة</h2><div class="saveList">${faves.length?faves.map(i=>`<button data-item="${i}"><img src="${dishes[i].img}" alt="">${dishes[i].name}</button>`).join(''):'<p>ما حفظت أي وجبة لسه. اضغط على القلب فوق صورة الصنف لتحفظه هون.</p>'}</div><button class="button outline sm" data-explore>تصفّح المنيو</button></div>`)}
function showDish(i,quiz=false){let d=dishes[i];dialog(`<img class="mealPortrait" src="${d.img}" alt="${d.name}"><div class="inside"><div class="kicker">${quiz?'أقرب وجبة لذوقك':d.cat}</div><h2 id="dialogTitle">${d.name}</h2><p>${d.ingredients}</p><h3>مسبّبات حساسية محتملة</h3><p class="mini">${d.allergy}. راجع الشيف قبل الطلب لتأكيد المكوّنات والتحضير المشترك.</p><div class="inline"><button class="button lime sm" data-save="${i}"></button>${quiz?'<button class="button outline sm" data-quiz>جرّب من جديد</button>':''}</div></div>`);refreshSaves()}
const qs=[['شو بتحب تاكل؟',['لحم بقري','دجاج','شي بلا لحمة','كل الخيارات بتناسبني']],['أي نكهة بتشدّك؟',['حلوة وحامضة','حارّة ومقرمشة','زعتر وأعشاب','سماق وليمون']],['شو عبالك هلأ؟',['سندويشة مشبعة','عجينة أو لفّة','نقنقة سريعة']]]
let answers=[]
function quiz(){
const step=answers.length
if(step===3){
const [protein,flavor,type]=answers
const allowed=[[0],[1,2],[3,4,5],[0,1,2,3,4,5]][protein]
const score=i=>[[4,0,2,2,0,0],[0,4,0,3,0,1],[0,0,1,1,4,0],[0,0,4,0,1,4]][flavor][i]+[[3,3,1,0,3,0],[0,0,3,3,0,0],[0,0,0,0,0,4]][type][i]
return showDish(allowed.sort((a,b)=>score(b)-score(a))[0],true)}
let [title,opts]=qs[step]
dialog(`<div class="inside"><div class="kicker">مختبر النكهة · سؤال ${step+1} من 3</div><h2 id="dialogTitle">${title}</h2>${opts.map((o,i)=>`<button class="choice" data-answer="${i}">${o}</button>`).join('')}<p class="fine">اختبار بسيط يطابق أجوبتك مع المنيو على جهازك.</p>${step?'<button class="button outline sm" data-prev>السؤال السابق</button>':''}</div>`)}
function change(n){slide=(slide+n+3)%3;const pic=$('#heroPic');pic.src=slide?dishes[slide].img:'assets/burger.webp';pic.alt=dishes[slide].name;pic.classList.toggle('alt',!!slide);$('#heroDish').textContent=pic.alt;$('#slideMarks').innerHTML=[0,1,2].map(i=>'<b class="'+(i===slide?'active':'')+'"></b>').join('')}
document.addEventListener('click',e=>{let el=e.target.closest('button');if(!el)return;let a=el.dataset
if('cat' in a){filter=a.cat;cards();$('#filters .active').focus({preventScroll:true})}
if('item' in a)showDish(+a.item)
if('save' in a){let i=+a.save;faves=faves.includes(i)?faves.filter(v=>v!==i):[...faves,i];if(!saveValue('favorites',faves))toast('الحفظ متاح خلال هالجلسة فقط');refreshSaves()}
if('faves' in a)favorites()
if('explore' in a){modal.close();filter='الكل';cards();$('#menu').scrollIntoView()}
if('quiz' in a){answers=[];quiz()}
if('prev' in a){answers.pop();quiz()}
if('answer' in a){answers.push(+a.answer);quiz()}
if('photo' in a)dialog('<img src="assets/shop.webp" alt="واجهة AI FOOD مع الشاشتين"><p id="dialogTitle">تصوّر معماري للواجهة المقترحة في دمشق</p>',true)
if('slide' in a)change(+a.slide)
if(el.id==='heroDish')showDish(slide)
})
let startX=0,startY=0;$('.feature').addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});$('.feature').addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-startX,y=e.changedTouches[0].clientY-startY;if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)*1.6)change(x>0?-1:1)},{passive:true})
function activeNav(){let a=$$('nav a[href^="#"]'),link=a.filter(i=>$(i.hash).getBoundingClientRect().top<window.innerHeight*.4).pop()||a[0];a.forEach(i=>i.classList.toggle('on',i===link))}
window.addEventListener('scroll',activeNav,{passive:true});activeNav();cards();change(0)
