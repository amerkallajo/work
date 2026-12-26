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
function menu(s,board=false){
 const delta=(date(s)-date(d.opening))/86400000
 const week=Math.floor(delta/7),m=+s.slice(5,7),ids=[...d.schedule[m+'-'+((week%20+20)%20)]]
 const manual=d.adjustments[s]?.feature
 if(manual&&!ids.includes(manual)){if(ids.filter(id=>!d.core.includes(id)).length>=2)ids.pop();ids.push(manual)}
 const items=open(s)?ids.map(id=>map.get(id)).filter(x=>x&&(!x.season.length||x.season.includes(m))&&((!board&&d.preview)||(x.approved&&x.available))):[]
 const base=items.filter(x=>d.core.includes(x.id)),rotation=items.filter(x=>!d.core.includes(x.id))
 const dishes=[...rotation,...base].filter(r=>!['drink','side','sweet'].includes(r.cat))
 const count=Array.from({length:delta-week*7},(_,i)=>add(s,i-delta+week*7)).filter(open).length
 return {items,base,rotation,featured:items.find(x=>x.id===manual)||dishes[count%dishes.length]||items[0],open:open(s)}
}
const photos={R01:'saj',R02:'r2',R03:'r3',R04:'r4',R05:'r5',R06:'r6',R07:'r7',R08:'r8',R09:'r9',R10:'r10'}
const photo=r=>photos[r.id]?'assets/'+photos[r.id]+'.webp':''
function slot(now){
 const hour=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Damascus',hour:'2-digit',hourCycle:'h23'}).format(now)
 return hour<11?'breakfast':hour>=18&&d.evening?'evening':'lunch'
}
function display(now,side,override='auto'){
 const data=menu(today(now),true),period=override==='auto'?slot(now):override
 if(period==='brand')return {period}
 const items=[...data.rotation,...data.base].filter(x=>period==='breakfast'?['breakfast','drink'].includes(x.cat):x.cat!=='breakfast')
 const tick=Math.floor(+now/8000)
 return {period,item:items.length?items[(tick*2+Number(side==='right'))%items.length]:null,weekly:data.rotation.map(x=>x.id),tick}
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
globalThis.Menu={map,today,add,date,day,calendar,menu,display,photo,esc}
})()
