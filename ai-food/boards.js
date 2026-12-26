function board(i){let d=dishes[i];return `<div class="board"><img src="${d.img}" alt=""><div><img src="assets/logo.svg" alt="AI FOOD"><h3>${d.name}</h3><p>${d.tag}</p></div></div>`}
const displayEl=$('#show'),seq=[[0,2],[4,3],[1,5]],screen=+(new URLSearchParams(location.search).get('screen')==='right')
let paused=false,last=-1
function screens(){let slide=Math.floor(Date.now()/8000)%3;if(slide===last||paused)return;last=slide;displayEl.innerHTML=board(seq[slide][screen])}
screens();setInterval(screens,500)
displayEl.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(displayEl.requestFullscreen)await displayEl.requestFullscreen()}catch{}};document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='p'){paused=!paused;screens()}})