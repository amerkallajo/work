/* Paired displays share a Damascus day and wall-clock tick. Content permission is in MenuData only. */
(() => {
'use strict';
const el=id=>document.getElementById(id);
const show=el('show'),settings=el('settings'),panel=el('control'),form=el('choose');
const side=new URLSearchParams(location.search).get('screen')==='right'?'right':'left';
const isRight=side==='right', key='ai-food-lab-displays-1', legacy='sumaqo-displays-1';
const labels={breakfast:'فطور',lunch:'غداء',evening:'مساء',brand:'آي فود لاب'};
const lines={
 flavor:['الذكاء الاصطناعي<br><em>صار إلو طعمة.</em>','اقتراح من المساعد، وتجربة بالمطبخ، والقرار للشيف.','أفكار جديدة بإيد الشيف','sandwich'],
 breakfast:['قبل ما يبلّش<br><em>نهارك.</em>','بيض، لبنة أو حلّوم؟ شو بتختار عالفطور؟','شو فطورك اليوم؟','breakfast'],
 sandwich:['لفّة صاج<br><em>ولا برغر؟</em>','بدجاج أو بلحم بقر. لقمة بتاخدها معك بين المحاضرات.','لفّة ولا برغر؟','sandwich'],
 salad:['غدا المكتب<br><em>بالشوكة.</em>','خضرة مع ليمون، ملفوف وتفاح، أو حمّص بطحينة. مع دجاج أو لحم بقر.','شو بتحطّ بسلطتك؟','salad'],
 grains:['رزّ أو برغل؟<br><em>إنت اختار.</em>','دجاج أو لحم بقر، ومعهن خلطة من تلاتة. أي نكهة بتحب تجرّب؟','أي خلطة بتختار؟','grains'],
 daily:['تجربتين<br><em>كل يوم.</em>','كل يوم منفتح فيه منبدّل الوصفتين. شو بتحب نجرّب بكرا؟','تجربتين بكل يوم منفتح فيه','daily'],
 sauces:['الصوص<br><em>ع جنب؟</em>','من طحينة بالنعنع لفليفلة بالجوز. سبع صلصات لتغيّر طعم اللقمة.','شو صوصك المفضّل؟','sauces'],
 sweets:['شي حلو<br><em>عالطريق.</em>','كوكيز شوفان أو براوني كاكاو؟ اختار شي تاخده معك عالجامعة.','شو بتحب مع القهوة؟','sweets'],
 drinks:['شو منشرب<br><em>مع الغدا؟</em>','ليمون ونعنع، كركديه ورمّان، أو تفّاح وزنجبيل.','شو مشروبك؟','drinks'],
 vote:['شو منرجّع<br><em>عالمنيو؟</em>','استكشف التجارب ع موقعنا واختار نكهتك المفضّلة.','شو منرجّع عالمنيو؟','daily'],
 story:['من شباك<br><em>بالشام.</em>','وصفة من الشيف، ونكهة من الحارة، ولقمة عالماشي.','من شباك بالشام','breakfast']
};
const sequences={
 breakfast:['breakfast','drinks','sweets','story'],
 lunch:['sandwich','grains','daily','sauces','salad','drinks','flavor','vote','sweets','grains'],
 brand:['flavor','breakfast','salad','daily','sauces','story','grains','sweets','vote','drinks']
};
const families={breakfast:'فطور',sandwich:'ساندويش وبرغر',salad:'سلطات',grains:'رزّ أو برغل',sauce:'صلصات',sweet:'حلو سفري',drink:'مشروبات',special:'تجربة اليوم'};
const defaults={mode:'auto',copy:'auto',hold:0};
const todayLabel=new Intl.DateTimeFormat('ar-SY',{timeZone:'Asia/Damascus',weekday:'long',day:'numeric',month:'long'});
const label=now=>todayLabel.format(now);
let config=read(),last='',toastTimer;
show.classList.add(side);
document.title+=' · '+(isRight?'اليمين':'اليسار');
function read(){
  try{
    const a=JSON.parse(localStorage.getItem(key)??localStorage.getItem(legacy));
    if(!a)return {...defaults};
    return {mode:['auto',...Object.keys(labels)].includes(a.mode)?a.mode:'auto',
      copy:a.copy==='weekly'?'daily':['auto',...Object.keys(lines)].includes(a.copy)?a.copy:'auto',
      hold:Number.isSafeInteger(a.hold)&&a.hold>0&&a.hold<=Date.now()?a.hold:0};
  }catch{return {...defaults};}
}
function toast(text){
  clearTimeout(toastTimer);
  el('info').textContent=text;
  toastTimer=setTimeout(()=>el('info').textContent='',3000);
}
function update(next,note){
  config=next;
  try{localStorage.setItem(key,JSON.stringify(next));toast(note);}
  catch{toast('التغيير ضمن هذا التبويب فقط');}
  paint();
}
function paint(){
  const now=new Date(),time=+now,slot=Menu.display(now,side,config.mode);
  const period=slot.period, date=Menu.today(now);
  let chosen=slot,stamp=time;
  if(config.hold){
    const held=new Date(config.hold);
    const previous=Menu.display(held,side,config.mode);
    if(config.hold<=time&&Menu.today(held)===date&&previous.period===period){chosen=previous;stamp=config.hold;}
    else config.hold=0;
  }
  const offline=!navigator.onLine||!!MenuData.offline;
  const item=(!offline&&!MenuData.preview&&chosen.item?.approved===true&&chosen.item.available===true)?chosen.item:null;
  const special=item&&chosen.weekly?.includes(item.id);
  const loop=sequences[period]||sequences.lunch;
  const campaign=config.copy==='auto'?loop[(Math.floor(stamp/16000)+(isRight?(period==='breakfast'?2:4):0))%loop.length]:config.copy;
  const [title,desc,motto,photo]=lines[campaign];
  const identity=[date,period,campaign,offline,item?.id,item?.price,item?.calories,item?.kcal,item?.ar,item?.desc,special,MenuData.preview].join('|');
  if(identity===last)return;
  last=identity;
  const esc=Menu.esc;
  const dishPhoto=item&&Menu.photo(item);
  const src=dishPhoto||'assets/lab-'+photo+'.webp';
  const kicker=item?labels[period]+' · '+(special?'تجربة اليوم':families[item.family]||'من المنيو'):offline?'دمشق · عرض تعريفي':MenuData.preview?'دمشق · قبل الافتتاح':'آي فود لاب · دمشق';
  const photoLabel=dishPhoto?'تصوّر للتقديم':'صورة توضيحية';
  const badge=item?'LAB '+item.id.slice(1):isRight?'CHEF-MADE':'AI IDEAS';
  const amount=item?.price?'<bdi>'+esc(item.price)+'</bdi>':'';
  const calories=item?.calories===true&&Number.isFinite(item.kcal)?'<span>'+esc(item.kcal)+' سعرة حرارية</span>':'';
  show.dataset.period=period;
  show.dataset.message=campaign;
  show.dataset.product=item?.id||'';
  show.innerHTML=`<span class="poster ${item?'meal-type':'campaign'}">
    <span class="copy">
      <span class="mast"><img class="brand-mark" src="assets/logo.svg" alt="آي فود لاب • AI FOOD LAB"><time datetime="${date}">${esc(label(now))}</time></span>
      <span id="poster-content" class="verse">
        <small>${esc(kicker)}</small>
        <strong class="headline${item?.ar.length>25?' compact':''}">${item?esc(item.ar):title}</strong>
        <span class="subline">${item?esc(item.desc):esc(desc)}</span>
        ${amount||calories?'<span class="figures">'+amount+calories+'</span>':''}
      </span>
      <span class="ribbon"><span>${offline?'عرض دون اتصال':item?esc(config.copy==='auto'?lines.flavor[2]:motto):'<bdi>AI ideas. Chef-made food.</bdi>'}</span><span class="pulse" aria-hidden="true"><i></i><i></i><i></i></span></span>
    </span>
    <span class="visual">
      <span class="arch"><img src="${esc(src)}" alt="${esc(item?.ar||title.replace(/<[^>]+>/g,' '))}"></span>
      <span class="label">${photoLabel}</span>
      <span class="lab-code" dir="ltr">${esc(badge)}</span>
    </span>
  </span>`;
  const pic=show.querySelector('.arch img');
  pic.onerror=()=>{pic.hidden=true;pic.style.display='none';show.querySelector('.label').hidden=true;};
}
function options(){
  form.elements.mode.value=config.mode;
  form.elements.copy.value=config.copy;
  el('context').textContent=(isRight?'الشاشة اليمنى':'الشاشة اليسرى')+' · '+(config.hold?'العرض مثبّت':'العرض يدور')+' · '+(navigator.onLine&&!MenuData.offline?'متصل':'دون اتصال');
  panel.showModal();
}
settings.onclick=options;
el('close').onclick=()=>panel.close();
el('reset').onclick=()=>{panel.close();update({...defaults},'عاد العرض التلقائي');};
form.onsubmit=e=>{
  e.preventDefault();
  const next={mode:form.elements.mode.value,copy:form.elements.copy.value,hold:0};
  panel.close();update(next,'حُفظ اختيار العرض');
};
show.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
    else toast('استخدم ملء الشاشة في المتصفح');
  }catch{toast('تعذّر ملء الشاشة. جرّب من قائمة المتصفح.');}
};
document.addEventListener('keydown',e=>{
  if(panel.open||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.code==='KeyO'||e.key.toLowerCase()==='o'){e.preventDefault();options();}
  if(e.code==='KeyP'||e.key.toLowerCase()==='p'){
    e.preventDefault();update({...config,hold:config.hold?0:Date.now()},config.hold?'استؤنف العرض':'ثُبّتت اللقطة حتى تغيّر الفترة');
  }
});
window.addEventListener('storage',e=>{if(e.key===key||e.key===legacy||!e.key){config=read();paint();}});
window.addEventListener('pageshow',paint);
// An offline session must receive fresh approvals before it can show prices again.
async function reconnect(){
  if(!navigator.onLine||!MenuData.offline||location.protocol==='file:')return;
  try{
    const r=await fetch('./menu-data.js',{cache:'no-store'});
    if(r.ok&&!r.headers.has('X-Sumaqo-Cached')&&!r.headers.has('X-AI-Food-Lab-Cached')&&/javascript|ecmascript/i.test(r.headers.get('content-type')||''))location.reload();
  }catch{/* Keep showing the campaign until the connection is usable. */}
}
window.addEventListener('online',reconnect);
window.addEventListener('offline',()=>{MenuData.offline=true;paint();});
setInterval(reconnect,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)paint();});
settings.classList.add('hint');
setTimeout(()=>settings.classList.remove('hint'),5200);
paint();setInterval(paint,500);
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  const worker=navigator.serviceWorker;
  if(worker.controller)worker.addEventListener('controllerchange',()=>location.reload(),{once:true});
  worker.register('./sw.js').catch(()=>{});
}
})();
