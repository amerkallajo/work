(() => {
const d=MenuData, map=new Map(d.items.map(x=>[x.id,x]))
const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Damascus',year:'numeric',month:'2-digit',day:'2-digit'})
const today=(now=new Date())=>fmt.format(now)
const date=s=>new Date(s+'T00:00:00Z'),add=(s,i)=>new Date(+date(s)+86400000*i).toISOString().slice(0,10)
const day=s=>date(s).getUTCDay(),open=s=>(d.preview||s>=d.opening)&&d.days.includes(day(s))&&!d.adjustments[s]?.closed
function calendar(month){
 const first=month+'-01'
 const length=new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate()
 return Array.from({length},(_,i)=>add(first,i))
}
function servingIndex(s){
 const a=s<d.opening?s:d.opening, b=s<d.opening?d.opening:s
 const days=Math.round((date(b)-date(a))/86400000)
 let n=Math.floor(days/7)*d.days.length
 for(let k=0;k<days%7;k++)if(d.days.includes(day(add(a,k))))n++
 for(const [stamp,rule] of Object.entries(d.adjustments)){
  if(rule.closed&&stamp>=a&&stamp<b&&d.days.includes(day(stamp)))n--
 }
 return s<d.opening?-n:n
}
function menu(s,board=false){
 const cycle=d.rotationDays||6,index=servingIndex(s),m=+s.slice(5,7)
 const ids=[...(d.schedule[m+'-'+((index%cycle+cycle)%cycle)]||[])]
 const manual=d.adjustments[s]?.feature
 if(manual&&!ids.includes(manual)){if(ids.filter(id=>!d.core.includes(id)).length>=2)ids.pop();ids.push(manual)}
 const items=open(s)?ids.map(id=>map.get(id)).filter(x=>x&&(!x.season.length||x.season.includes(m))&&((!board&&d.preview)||(x.approved&&x.available))):[]
 const base=items.filter(x=>d.core.includes(x.id)),rotation=items.filter(x=>!d.core.includes(x.id))
 return {items,base,rotation,featured:items.find(x=>x.id===manual)||rotation[0]||base.find(isMeal)||items[0],open:open(s)}
}
const isMeal=r=>!['drink','side','sweet','sauce'].includes(r.cat)
const photos={R66:'lab-egg',R67:'lab-labneh',R68:'lab-halloumi',R69:'saj',R72:'r8',R100:'lab-cookie',R101:'lab-brownie',R102:'lab-balls',R103:'lab-bar',R104:'lab-104',R75:'lab-salad',R105:'lab-hibiscus',R106:'lab-apple'}
const families={sandwich:'sandwich',breakfast:'breakfast',salad:'salad',grains:'grains',sauce:'sauces',sweet:'sweets',drink:'drinks',special:'daily'}
function photo(r){
 const n=Number(r.id.slice(1))
 const f=photos[r.id]||(n>=66&&n<=118?'lab-'+n:'')||(families[r.family]?'lab-'+families[r.family]:'')
 return f?'assets/'+f+'.webp':''
}
function slot(now){
 const hour=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Damascus',hour:'2-digit',hourCycle:'h23'}).format(now)
 return hour<11?'breakfast':hour>=18&&d.evening?'evening':'lunch'
}
function display(now,side,override='auto'){
 const data=menu(today(now),true),period=override==='auto'?slot(now):override
 if(period==='brand')return {period}
 const items=[...data.rotation,...data.base].filter(x=>period==='breakfast'?['breakfast','drink','sweet'].includes(x.cat):x.cat!=='breakfast')
 const tick=Math.floor(+now/8000)
 return {period,item:items.length?items[(tick*2+Number(side==='right'))%items.length]:null,weekly:data.rotation.map(x=>x.id),tick}
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
globalThis.Menu={servingIndex,isMeal,map,today,add,date,day,calendar,menu,display,photo,esc}
})()
