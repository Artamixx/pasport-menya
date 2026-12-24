const speaker=document.getElementById('sound')
const effects={click:new Audio('click.wav'),unlock:new Audio('unlock.wav')}
const backgroundMusic=new Audio('background.m4a')
backgroundMusic.loop=true
backgroundMusic.preload='auto'
backgroundMusic.playsInline=true
function startBackground(){
 if(entered && enabled && backgroundMusic.paused)backgroundMusic.play().catch(()=>{})
}
let entered=location.hash.length>1
let enabled=true
if(entered)try{enabled=localStorage.getItem('passport.sound')!=='off'}catch{}
function showSound(){
 speaker.setAttribute('aria-pressed',String(enabled))
 speaker.title=enabled?'Выключить звук':'Включить звук'
}
function playEffect(key){
 if(!enabled)return
 const clip=effects[key]
 try{clip.currentTime=0;clip.play().catch(()=>{})}catch{}
}
showSound()
speaker.onclick=()=>{
 enabled=!enabled
 showSound()
 try{localStorage.setItem('passport.sound',enabled?'on':'off')}catch{}
 if(enabled){
  startBackground()
  playEffect('click')
 }else{
  backgroundMusic.pause()
  Object.values(effects).forEach(a=>a.pause())
 }
}
document.addEventListener('click',event=>{
 const target=event.target.closest('button')
 if(target===speaker || !entered || target?.id==='enter')return
 startBackground()
 if(target)playEffect('click')
},true)
document.addEventListener('keydown',e=>{
 if(e.target!==speaker && ['ArrowRight','ArrowLeft','Enter',' '].includes(e.key))startBackground()
})

function enterPassport(){
 entered=true
 playEffect('unlock')
 startBackground()
}
