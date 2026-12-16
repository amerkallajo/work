
'use strict';

// Self-contained portfolio edition. No account, payment, remote model or voice service.
const base = '/work/juzuri/';
const stage = document.querySelector('#stage');
const welcome = stage.innerHTML;
const ages = {'3-5':'٣ إلى ٥ سنوات','6-8':'٦ إلى ٨ سنوات','9-11':'٩ إلى ١١ سنة'};
const faces = {fox:'ثعلوب', panda:'باندا', astronaut:'رائد', robot:'آلي'};
const groups = {
  parents:['احترام الوالدين', 'heart'], honesty:['الصدق والأمانة', 'star'],
  speech:['الأدب في الكلام','chat'], prayer:['الصلاة','sun'], cleanliness:['النظافة','drop']
};
const paths = {
  heart:'M12 21 3.5 12C-2 5 7 0 12 7c5-7 14-2 8.5 5Z',
  star:'m12 2 3.1 6.5 7 .9-5.2 5 .9 7L12 18l-6 3.4 1-7-5-5 7-.9Z',
  chat:'M11 20H9l-6 2 1.5-6C-.5 9 5 3 12 3s10 4 10 8c0 5-4 9-11 9ZM8 10h8m-8 4h4',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m11 9h-2m-9 11v-2M1 12h2M4 4l1.5 1.5m14.5-1.5-1.5 1.5M4 20l1.5-1.5M20 20l-1.5-1.5',
  drop:'M12 2Q5 10 5 15a7 7 0 0 0 14 0Q19 10 12 2ZM9 15q0 3 3 3',
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  game:'M8 5h8q4 0 5 6l1 5c1 4-3 5-6 1l-1-1H9l-1 1c-3 4-7 3-6-1l1-5q1-6 5-6ZM8 9v4m-2-2h4m5 1h.3m2-2h.3',
  quiz:'M5 5h14v17H5ZM9 3h6v4H9Zm0 10 2 2 4-5m-6 8h6',
  check:'m4 12 5 5L20 6',
  next:'M21 12H3m8-8-8 8 8 8',
  back:'M3 12h18m-8-8 8 8-8 8',
  sound:'M11 3 5 8H2v8h3l6 5ZM15 8q4 4 0 8m3-11q7 7 0 14',
  muted:'M11 3 5 8H2v8h3l6 5ZM16 9l6 6m0-6-6 6',
  seed:'M12 21V10C10 1 22 2 22 2s0 10-10 10ZM12 18Q2 18 2 8q10 0 10 10Z'
};

// The ten original lesson IDs and age bands keep previous progress usable.
const lessons = [
  ['parents-1','طاعة الوالدين','طلبت أمّ مريم منها أن تضع كتبها في مكانها. وضعت مريم علامة في قصتها وقالت «حاضر يا أمي». رتّبت كتبها ثم عادت إلى الصفحة نفسها.'],
  ['parents-2','مساعدة الوالدين','رأى سامر أباه يرتّب مائدة العشاء. سأله «كيف أساعدك؟». أحضر المناديل والملاعق وجلسا معاً بعدما انتهيا.', '9-11'],
  ['honesty-1','قول الحقيقة','وقعت علبة الألوان من يد نور فتلوّن السجّاد. خافت قليلاً ثم قالت لأبيها «أسقطتها بالخطأ». شكرها على صدقها وساعدها في التنظيف.'],
  ['honesty-2','الأمانة','وجدت هدى مقلمة في ساحة المدرسة. حملتها إلى المعلّمة لتبحث عن صاحبتها. سرّت زميلتها حين وجدت أقلامها كاملة.', '3-5'],
  ['speech-1','الكلمة الطيبة','أراد يزن قلماً أزرق. قال لصديقه «هل تعيرني قلمك من فضلك؟». أعاده إليه بعد الرسم وقال «شكراً». ابتسم صديقه. الكلمة الطيّبة صدقة.'],
  ['speech-2','السلام عليكم','دخلت سلمى الصفّ وقالت «السلام عليكم». ردّ أصدقاؤها «وعليكم السلام». بدأ يومهم بتحية وابتسامة.', '9-11'],
  ['prayer-1','الوضوء','حان وقت الصلاة. بدأ كريم وضوءه بغسل كفّيه. وعندما أتمّ وضوءه أغلق صنبور الماء ووقف إلى جانب أبيه للصلاة.'],
  ['prayer-2','الصلوات الخمس','رسمت ياسمين في دفترها شمساً وقمراً، وكتبت أسماء الصلوات الخمس بالترتيب. الفجر والظهر والعصر والمغرب والعشاء.', '3-5'],
  ['cleanliness-1','غسل اليدين','عاد عمر من اللعب وأراد أن يأكل. تذكّر أن يغسل يديه بالماء والصابون، وفرك بين أصابعه ثم شطفهما وجفّفهما قبل الطعام.', '9-11'],
  ['cleanliness-2','نظافة البدن','لعبت لينا بالكرة وعادت متعرّقة. استحمّت ولبست ثياباً نظيفة ووضعت ثيابها الأخرى في سلّة الغسيل. شعرت بالانتعاش.']
].map(([id,title,story,exclude])=>({id,title,story,exclude,group:id.split('-')[0]}));

// Prompt, answer choices, index of the correct answer and the teaching point.
const quizzes = {
  'parents-1': [
    ['طلبت أمّ مريم أن ترتّب كتبها. ماذا تقول؟',['حاضر يا أمي','لن أرتّبها'],0,'نردّ على والدينا بلطف.'],
    ['كيف تذكّرت مريم صفحتها؟',['مزّقت الورقة','وضعت علامة في القصة','أغلقت الكتاب فقط'],1,'العلامة تعيننا على العودة إلى القصة.'],
    ['كيف يشعر والدانا عندما نساعدهما؟',['بالحزن','بالفرح','بالغضب'],1,'المساعدة تُدخل الفرح على قلوبهم.']
  ],
  'honesty-1': [
    ['هل الكذب تصرّف جيّد؟',['نعم','لا'],1,'الصدق يساعدنا في إصلاح الخطأ.'],
    ['ماذا يحبّ الله؟',['الصدق','الكذب'],0,'الله يحبّ الصادقين.'],
    ['إذا كسرت شيئاً بالخطأ، ماذا أفعل؟',['أخبّئه','أقول الحقيقة','ألوم غيري'],1,'نقول الحقيقة ونطلب المساعدة.']
  ],
  'speech-1': [
    ['الكلمة الطيبة صدقة.',['صح','خطأ'],0,'للكلمة الطيبة أثر جميل.'],
    ['أيّ كلمة أستخدمها عندما أطلب شيئاً؟',['ابتعد','من فضلك','لا أريدك'],1,'من فضلك تعبّر عن احترامنا للآخرين.']
  ],
  'prayer-1': [
    ['متى توضّأ كريم؟',['قبل الصلاة','بعد الصلاة'],0,'نتوضّأ استعداداً للصلاة.'],
    ['ماذا غسل كريم أولاً؟',['قدميه','وجهه','كفّيه'],2,'بدأ وضوءه بغسل كفّيه.']
  ],
  'cleanliness-1': [
    ['هل نغسل أيدينا قبل الأكل؟',['نعم','لا'],0,'نغسل أيدينا قبل تناول الطعام.'],
    ['بماذا غسل عمر يديه؟',['بالتراب','بالماء والصابون','بالرمل'],1,'نغسل بالماء والصابون ونفرك بين الأصابع.']
  ]
};
const game = [
  ['نسِي صديقك ألوانه. ماذا تفعل؟',['أشاركه ألواني','أضحك عليه'],0,'المشاركة تجعل اللعب أجمل.'],
  ['أوقعت كوب الماء. ماذا تقول؟',['لم أفعل شيئاً','أوقعته بالخطأ وسأساعد في التنظيف'],1,'الصدق شجاعة.'],
  ['وجدت لعبة في المدرسة. ماذا تفعل؟',['أحتفظ بها','أسلّمها للمعلّمة'],1,'الأمانة أن نعيد الأشياء إلى أصحابها.'],
  ['مدّ لك أخوك كتاباً. ماذا تقول؟',['شكراً لك','لا تتكلّم'],0,'الشكر يُسعد من ساعدنا.'],
  ['انتهيت من اللعب. أين تضع ألعابك؟',['على الأرض','في صندوق الألعاب'],1,'نرتّب ألعابنا ليبقى المكان جميلاً.']
];
const prompts = [
  ['كيف أجعل صديقي سعيداً؟','ابدأ بتحيّة وابتسامة. اسأله عن لعبته المفضّلة واقترح أن تلعبا معاً.'],
  ['كيف أعتذر؟','قل «أنا آسف لأنني أحزنتك». اسمع ما يقوله صديقك وفكّر معه في طريقة لإصلاح الخطأ.'],
  ['ما العمل الطيّب الذي أجرّبه اليوم؟','بعد أن تنتهي من طعامك، اسأل أهلك كيف يمكنك أن تساعد في ترتيب المائدة.']
];

const read = (key, storage) => {
  try { return JSON.parse(window[storage].getItem(key)) || {}; } catch { return {}; }
};
const saved = read('juzuri_progress','localStorage');
const profile = read('juzuri_avatar','sessionStorage');
const valid = (choices,key) => typeof key === 'string' && Object.hasOwn(choices,key);
const safe = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const score = value => Number.isSafeInteger(value) && value > 0 ? value : 0;
const ar = n => new Intl.NumberFormat('ar-EG').format(n);
const progress = {
  ...saved,
  ageGroup: valid(ages,saved.ageGroup) ? saved.ageGroup : null,
  totalStars: score(saved.totalStars),
  quizScores: {...saved.quizScores},
  completedLessons: lessons.filter(l=>Array.isArray(saved.completedLessons) && saved.completedLessons.includes(l.id)).map(l=>l.id)
};
let face = valid(faces,profile.face) ? profile.face : 'fox';
let nickname = typeof profile.nickname === 'string' ? profile.nickname.slice(0,15) : '';
let stored = true;
function save(){
  try {
    localStorage.setItem('juzuri_progress',JSON.stringify(progress));
    sessionStorage.setItem('juzuri_avatar',JSON.stringify({face,nickname}));
  } catch { stored = false; }
}

const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const tile = name => `<span class="tile">${icon(name)}</span>`;
const route = (to,text,cls='') => `<a href="${base}${to}" class="${cls}" data-route="${to}">${text}</a>`;
const button = (action,text,cls='primary') => `<button data-go="${action}" class="${cls}">${text}</button>`;
const home = () => progress.ageGroup ? 'home' : '';
const crumb = (label, to=home()) => `<div class="crumb"><a aria-label="العودة" data-route="${to}" class="return" href="${base}${to}">${icon('back')}</a>${label}<span>${icon('star')} ${ar(progress.totalStars)}</span></div>`;
const avatar = name => `<img src="${base}avatars/${name}.png" width="72" height="72" alt="">`;
const card = (to, symbol, title, caption) => route(to, `${tile(symbol)}<span>${title}<small>${caption}</small></span>${icon('next')}`, 'card');
const stats = () => `<div class="stats"><span>${icon('star')} النجوم ${ar(progress.totalStars)}</span><span>${icon('book')} الدروس المكتملة ${ar(progress.completedLessons.length)} من ${ar(lessons.length)}</span></div>`;

// Use on-device narration only when an Arabic voice is installed. Remain silent by default.
const listen = document.querySelector('#listen');
let voice, audible = false;
function updateVoice(){
  voice = window.speechSynthesis?.getVoices().find(v=>v.localService && /^ar\b/i.test(v.lang));
  listen.hidden = !voice;
  listen.setAttribute('aria-pressed',String(audible));
  listen.setAttribute('aria-label','القراءة بصوت عالٍ');
  listen.innerHTML = icon(audible ? 'sound' : 'muted');
}
function speak(){
  if(!voice) return;
  window.speechSynthesis.cancel();
  if(!audible) return;
  const text = [...stage.querySelectorAll('h1, .intro, .story, .answer, .feedback')].map(e=>e.innerText).join('. ');
  const message = new SpeechSynthesisUtterance(text);
  message.lang = voice.lang;
  message.voice = voice;
  message.rate = .9;
  window.speechSynthesis.speak(message);
}
window.speechSynthesis?.addEventListener('voiceschanged', updateVoice);
window.addEventListener('pagehide',()=>{ if (voice) window.speechSynthesis.cancel(); });
listen.addEventListener('click',()=>{audible = !audible;updateVoice();speak();});
updateVoice();

function show(content, wide=false){
  stage.innerHTML = `<section class="panel ${wide?'':'narrow'}">${content}</section>`;
  document.title = `${stage.querySelector('h1').innerText} | جذوري`;
  stage.focus({preventScroll:true});
  window.scrollTo(0,0);
  speak();
}
function chooseAge(){
  show(`${crumb('بداية الرحلة','')}<h1>كم عمرك؟</h1><p>اختر فئتك العمرية لنختار لك القصص المناسبة.</p>
    <div class="choices">${Object.entries(ages).map(([id,age],i)=>button('age/'+id,`${tile(['seed','sun','star'][i])}${age}${icon('next')}`,'card')).join('')}</div>`);
}
function chooseAvatar(){
  show(`${crumb('ملفّي')}<h1>اختر صديقك المفضّل</h1>
    <div class="faces">${Object.entries(faces).map(([id,name])=>`<button class="card" data-go="face/${id}" aria-pressed="${face===id}">${avatar(id)}${name}</button>`).join('')}</div>
    <label for="nickname">اسم مستعار (اختياري)</label>
    <input id="nickname" autocomplete="off" maxlength="15" placeholder="مثلاً، نجم" value="${safe(nickname)}">
    <p class="note">لا تكتب اسمك الحقيقي. يبقى الاسم المستعار في علامة التبويب هذه فقط.</p>
    <div class="actions">${button('save','جاهز للانطلاق '+icon('next'))}</div>`);
}
function dashboard(){
  show(`<div class="account">${avatar(face)}<div><h1>أهلاً يا ${safe(nickname)||'بطل جذوري'}!</h1>
    <p>${ages[progress.ageGroup]}</p></div></div>${stats()}
    <h2>ماذا تريد أن تفعل اليوم؟</h2>
    <div class="paths">
      ${card('lessons','book','اقرأ قصة','حكايات قصيرة من يومك')}
      ${card('game','game','العب','ماذا تفعل في هذه المواقف؟')}
      ${card('quiz-select','quiz','اختبر نفسك','أجب عن الأسئلة واجمع النجوم')}
      ${card('ai-friend','chat','صديقي الذكي','جرّب حواراً من أمثلة جاهزة')}
    </div><div class="row">${route('avatar-selection','ملفّي','subtle')}${button('age','تغيير العمر','subtle')}${route('subscription','الاشتراكات')}</div>`, true);
}
function catalog(test, filter=''){
  const available = lessons.filter(l=>(!test || quizzes[l.id]) && (!l.exclude || l.exclude!==progress.ageGroup));
  const options = Object.keys(groups).filter(g=>available.some(l=>l.group===g));
  const filters = ['',...options].map(g=>`<button class="subtle" data-go="filter/${g}" aria-pressed="${filter===g}">${g?groups[g][0]:'الكل'}</button>`).join('');
  show(`${crumb(test?'الاختبارات':'القصص')}<h1>${test?'اختبر نفسك':'ماذا نقرأ اليوم؟'}</h1>
    ${test?'':`<div class="filters" aria-label="مواضيع القصص">${filters}</div>`}
    <div class="paths">${available.filter(l=>!filter||l.group===filter).map(l=>{
      const done=progress.completedLessons.includes(l.id);
      const caption = test ? `${ar(score(progress.quizScores[l.id]))} من ${ar(quizzes[l.id].length)} نجوم` : `${groups[l.group][0]}${done?' · مكتمل':''}`;
      return card('lesson/'+l.id+(test?'?quiz=1':''),groups[l.group][1],l.title,caption);
    }).join('')}</div>`, true);
  if(filter) stage.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
}
function story(lesson){
  show(`${crumb(groups[lesson.group][0],'lessons')}<h1>${lesson.title}</h1>
    <div class="sheet"><div class="row">${avatar(face)}${tile(groups[lesson.group][1])}</div>
    <p class="story">${lesson.story}</p>
    ${quizzes[lesson.id]?route('lesson/'+lesson.id+'?quiz=1','لنبدأ الاختبار '+icon('next'),'primary'):button('finish/'+lesson.id,'أنهيت القصة '+icon('check'))}</div>`);
}
function complete(id){
  if (!progress.completedLessons.includes(id)) progress.completedLessons.push(id);
  save();
}
let round;
function start(id){
  const pool = id==='game' ? [...game] : quizzes[id];
  if(id==='game'){
    for(let i=pool.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [pool[i],pool[j]]=[pool[j],pool[i]];
    }
  }
  round = {id, pool, index:0, mistakes:0};
  question();
}
function question(){
  const {id,pool,index} = round;
  const [prompt, options] = pool[index];
  show(`${crumb(id==='game'?'ماذا تفعل؟':'اختبر نفسك',id==='game'?home():'quiz-select')}
    <div class="steps" aria-label="السؤال ${ar(index+1)} من ${ar(pool.length)}">${pool.map((_,i)=>`<i class="${i<index?'done':i===index?'now':''}"></i>`).join('')}</div>
    <h1>${prompt}</h1><div class="choices">${options.map((opt,i)=>button('answer/'+i,opt,'card answer')).join('')}</div>
    <div class="feedback" aria-live="polite"></div>`);
}
function answer(n,target){
  const [, , correct, tip] = round.pool[round.index];
  const feedback=stage.querySelector('.feedback');
  if(n!==correct){
    round.mistakes++;
    stage.querySelectorAll('.answer').forEach(b=>b.classList.toggle('wrong', b===target));
    feedback.textContent = 'حاول مرّة أخرى. '+tip;
  } else {
    stage.querySelectorAll('.answer').forEach(b=>{b.classList.remove('wrong'); b.disabled=true;});
    target.classList.add('good');
    feedback.innerHTML = `<p>أحسنت! ${tip}</p>${button('next',round.index+1===round.pool.length?'شاهد نتيجتك':'السؤال التالي '+icon('next'))}`;
    feedback.querySelector('button').focus();
  }
  speak();
}
function next(){
  const {id,pool,mistakes}=round;
  if(++round.index < pool.length) return question();
  const best = score(progress.quizScores[id]);
  const earned = Math.max(0, pool.length - best);
  progress.quizScores[id] = Math.max(pool.length,best);
  progress.totalStars += earned;
  if(id!=='game') complete(id); else save();
  show(`<div class="sheet result">${tile('star')}<h1>أحسنت يا بطل!</h1>
    <p>أجبت عن ${pool.length===2?"السؤالين":ar(pool.length)+" أسئلة"}${mistakes?' بعد المحاولة مرّة أخرى':' من المحاولة الأولى'}.</p>
    <p>${earned?'نجوم جديدة '+ar(earned):'حافظت على علامتك الكاملة.'}</p>${stats()}
    <div class="row">${route(home(),'العودة للرئيسية','primary')}${button('again','العب مرّة أخرى','subtle')}</div></div>`);
}


function parents(){
  show(`${crumb('للأهل')}<h1>لوحة تحكّم الوالدين</h1>
    <p>يتدرّب الأطفال على الاختيار في مواقف يومية، ويجمعون النجوم بإكمال الألعاب والاختبارات.</p>
    ${stats()}
    <div class="sheet"><h2>القصص المكتملة</h2>
      ${progress.completedLessons.length?`<ul>${lessons.filter(l=>progress.completedLessons.includes(l.id)).map(l=>`<li>${l.title}</li>`).join('')}</ul>`:'<p>ستظهر هنا القصص التي ينهيها طفلك.</p>'}
      <p class="note">${stored?'يُحفظ التقدّم في هذا المتصفّح فقط.':'تعذّر حفظ التقدّم على هذا المتصفّح.'} لا توجد حسابات حقيقية أو عمليات دفع في هذه التجربة.</p>
      <div class="row">${button('age',progress.ageGroup?'تغيير العمر':'اختيار العمر','subtle')}${route('avatar-selection','تعديل الملف')}${route('subscription','عرض الباقات')}</div>
    </div>`);
}
function plans(){
  const examples=[['مجاني','0','درسان مجانيان','لعبة يومياً','اختبار واحد'],['أساسي','2.99','جميع الدروس','ألعاب واختبارات بلا حدود','شهادات إنجاز'],['متميّز','9.99','كل مزايا الأساسي','محتوى حصري ودروس أسبوعية','تقارير تقدّم مفصّلة ودعم للوالدين']];
  show(`${crumb('عرض تجريبي','parent')}<h1>باقات جذوري</h1>
    <p>هذه معاينة للتصميم. جميع أنشطة هذه النسخة متاحة مجاناً من دون اشتراك أو دفع.</p>
    <div class="types">${examples.map(([name,price,...benefits])=>`<section class="sheet"><h2>${name}</h2><b dir="ltr">$${price}</b><ul>${benefits.map(b=>`<li>${b}</li>`).join('')}</ul></section>`).join('')}</div>
    ${route(home(),'العودة للتطبيق','primary')}`,true);
}
function buddy(index){
  show(`${crumb('صديقي الذكي')}<h1>بماذا تفكّر اليوم؟</h1>
    <p class="note">جرّب هذه الأسئلة والأجوبة الجاهزة. المحادثة المباشرة والميكروفون معطّلان في العرض التجريبي.</p>
    <div class="sheet"><div class="row">${avatar('robot')}<b>${index==null?'اختر سؤالاً من الأسئلة أدناه':prompts[index][0]}</b></div>
    ${index==null?'':`<p class="story">${prompts[index][1]}</p>`}</div>
    <div class="choices">${prompts.map(([message],i)=>button('ask/'+i,message,'card')).join('')}</div>`);
}
function render(){
  const path = location.pathname.slice(base.length).replace(/\/$/,'');
  if(path===''){
    stage.innerHTML=welcome;
    document.title='جذوري | قصص وألعاب عن الأخلاق الإسلامية';
    if(progress.ageGroup) stage.querySelector('[data-go=age]').outerHTML=route('home','أكمل الرحلة '+icon('next'),'primary');
    window.scrollTo(0,0);
    speak();
    return;
  }
  switch(path){
    case 'age': return chooseAge();
    case 'avatar-selection': return chooseAvatar();
    case 'home': return progress.ageGroup?dashboard():chooseAge();
    case 'lessons': return catalog(false);
    case 'quiz-select': return catalog(true);
    case 'game': return start('game');
    case 'parent': return parents();
    case 'subscription': return plans();
    case 'ai-friend': return buddy();
    case 'auth': return show(`${crumb('للأهل')}<h1>جرّب جذوري بلا حساب</h1><p>تسجيل الدخول غير متاح في النسخة التجريبية. يمكنك متابعة التقدّم محلياً من لوحة الوالدين.</p>${route('parent','لوحة الوالدين','primary')}`);
    default: {
      const current = lessons.find(l=>path==='lesson/'+l.id);
      if(!current) return show(`<h1>الصفحة غير موجودة</h1>${route(home(),'العودة للرئيسية','primary')}`);
      if(new URLSearchParams(location.search).has('quiz') && quizzes[current.id]) return start(current.id);
      return story(current);
    }
  }
}
function go(path){
  history.pushState(null,'',base+path);
  render();
  if(!path) stage.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[data-route]');
  if(link && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey){
    e.preventDefault();
    go(link.dataset.route);
    return;
  }
  const action=e.target.closest('button[data-go]');
  if(!action) return;
  const [type,id] = action.dataset.go.split('/');
  switch(type){
    case 'age':
      if(!id) return go('age');
      progress.ageGroup=id;
      save();
      return go('avatar-selection');
    case 'face':
      face=id;
      stage.querySelectorAll('.faces button').forEach(b=>b.setAttribute('aria-pressed',String(b===action)));
      return;
    case 'save':
      nickname = stage.querySelector('#nickname').value.trim().slice(0,15);
      save();
      return go(progress.ageGroup?'home':'age');
    case 'filter': return catalog(false,id);
    case 'finish':
      complete(id);
      return show(`<div class="sheet result">${tile('check')}<h1>أنهيت القصة!</h1>${stats()}<div class="row">${route('lessons','اختر قصة أخرى','primary')}${route(home(),'الرئيسية')}</div></div>`);
    case 'answer': return answer(Number(id),action);
    case 'next': return next();
    case 'again': return start(round.id);
    case 'ask': return buddy(Number(id));
  }
});
window.addEventListener('popstate',render);
render();

