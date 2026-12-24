const $=s=>document.querySelector(s),home=$('#home'),page=$('#page'),menu=$('#menu'),stage=$('#stage'),zoom=$('#zoom'),prev=$('#prev'),next=$('#next')
const groups=[
['Профиль','profile',[0,1,2,3],'M6 1h5v2h2v6h-2v2H6V9H4V3h2zM3 12h11v2h2v3H1v-3h2z','#83e5ed'],
['Работа','work',[4,5,6],'M5 2h7v3h5v10H0V5h5zM7 4v1h3V4zM1 8v2h6v1h3v-1h6V8z','#f8ca75'],
['Хобби','hobby',[7],'M2 3h5v1h3V3h5v1h2v11h-7v1H7v-1H0V4h2zM8 6v8h1V6z','#ffa266'],
['Скрытые таланты','skills',[8,13],'M7 0h3v4h2v2h4v3h-4v2h-2v5H7v-5H5V9H1V6h4V4h2zM13 13h2v-2h1v2h2v1h-2v2h-1v-2h-2z','#db9afd'],
['Музыка','music',[9,10,11,12],'M4 3l12-2v12h-2v2h-4v-4h2V9h2V5L6 7v8H4v2H0v-4h2v-2h2z','#ff91bc'],
['Дефекты','defects',[14],'M3 1h11v2h2v14H1V3h2zM7 4v7h3V4zM7 13v2h3v-2z','#ff8269'],
['Заключение','coffee',[15],'M1 5h15v1h2v5h-2v1h-4v2H3v-2H1zM13 7v3h3V7zM0 16h15v1H0zM4 0h2v3H4zM9 0h2v3H9z','#92f2db']]
let g=-1,i=0
const pad=n=>String(n).padStart(2,'0')
const srcFor=n=>n>=9&&n<=12?wrapped[n-9][1]+'.jpg':'page-'+pad(n>12?n-2:n+1)+'.jpg'
function go(n,k=0,push=true){
 const dest=n<0?'#menu':'#page/'+(k+1)
 if(push)history[g<0&&n>=0?'pushState':'replaceState']({},'',dest)
 g=n;i=k;home.hidden=g>=0;page.hidden=g<0
 if(n>=0)$('header').append(speaker)
 else if(speaker.parentElement!==document.body)document.body.insertBefore(speaker,gate)
 if(n<0){document.title='Михаил • Меню персонажа';return}
 document.title='Михаил • Страница '+(i+1)
 menu.children[g].classList.add('seen')
 const [title,,ids]=groups[g],pos=ids.indexOf(i)
 $('#section').textContent=title
 $('#count').textContent=pad(pos+1)+' / '+pad(ids.length)
 const btn=document.createElement('button'),im=new Image()
 btn.className='sheet'
 btn.setAttribute('aria-label','Увеличить страницу '+(i+1))
 im.alt=captions[i];im.src=srcFor(i);btn.append(im)
 if(i===5||i===8){
  const cat=i===8,frame=document.createElement('span'),sticker=new Image()
  frame.className='sticker-frame'
  sticker.className=cat?'dessert-cat':'palace-baboon'
  sticker.src=cat?'cat.gif':'baboon.webp'
  sticker.alt=cat?'Кот с угощением':'Бабуин'
  frame.append(im,sticker)
  btn.append(frame)
 }
 btn.onclick=()=>{const big=zoom.querySelector('img');big.src=im.src;big.alt=im.alt;zoom.showModal();zoom.scrollTop=0}
 if(i>=9&&i<=12){
  const fig=document.createElement('figure'),copy=wrapped[i-9][3]
  btn.className='';btn.style.setProperty('--ratio','9/16');fig.append(btn)
  if(copy){const cap=document.createElement('figcaption');cap.innerHTML=copy;fig.append(cap)}
  else btn.style.marginBottom='auto'
  stage.replaceChildren(fig)
 }else stage.replaceChildren(btn)
 stage.scrollTop=0
 $('#dots').style.setProperty('--progress',((pos+1)/ids.length*100)+'%')
 prev.disabled=pos===0
 next.textContent=pos===ids.length-1?'В меню':'Дальше'
 if(pos+1<ids.length)new Image().src=srcFor(ids[pos+1])
}
function jump(k,push=true){
 if(k<0||k>=captions.length)return
 const group=groups.findIndex(row=>row[2].includes(k))
 go(group,k,push)
}
groups.forEach(([label,slug,ids,path,color],n)=>{let b=document.createElement('button');b.style.animationDelay=n*45+'ms';b.innerHTML='<svg viewBox="0 0 18 18" shape-rendering="crispEdges"><path fill-rule="evenodd" fill="'+color+'" stroke="#110f29" stroke-width=".55" d="'+path+'"/></svg>'+label;b.onclick=()=>jump(ids[0]);menu.append(b)})
function route(){
 const [slug,num]=location.hash.slice(1).split('/'),idx=Number(num)-1
 if(slug==='page'&&Number.isInteger(idx)&&idx>=0&&idx<captions.length)return jump(idx,false)
 const row=groups.find(r=>r[1]===slug)
 if(!row)return go(-1,0,false)
 if(slug==='hobby'&&idx>=1)return jump(4,false)
 jump(row[2][idx]??row[2][0],false)
}
window.addEventListener('popstate',route);$('#hero').onclick=()=>go(0)
$('#back').onclick=()=>go(-1)
function step(delta){
 if(g<0)return
 const ids=groups[g][2],pos=ids.indexOf(i)+delta
 if(pos>=ids.length)go(-1)
 else if(pos>=0)jump(ids[pos])
}
prev.onclick=()=>step(-1)
next.onclick=()=>step(1)
zoom.onclick=()=>zoom.close()
document.addEventListener('keydown',e=>{if(zoom.open||g<0)return;if(e.key==='Escape')go(-1);if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()})
let point
stage.ontouchstart=e=>point=e.touches.length===1?e.touches[0]:null
stage.addEventListener('touchend',e=>{if(!point||e.touches.length)return;const t=e.changedTouches[0],x=t.clientX-point.clientX,y=t.clientY-point.clientY;point=null;if(Math.abs(x)>46&&Math.abs(x)>Math.abs(y)*1.35){e.preventDefault();if(x<0)next.click();else prev.click()}},{passive:false})
const gate=$('#gate'),enter=$('#enter')
let entering=false
function allow(on){
 gate.classList.toggle('allowed',on)
 enter.firstElementChild.textContent=on?'разрешен':'воспрещен'
}
function refreshGate(){
 if(!entering) allow(enter.matches(':focus-visible') || (matchMedia('(hover:hover)').matches && enter.matches(':hover')))
}
for(const event of ['pointerenter','pointerleave','focus','blur','pointercancel'])enter.addEventListener(event,refreshGate)
enter.onpointerdown=()=>allow(true)
enter.onclick=()=>{
 if(entering)return
 entering=true
 enterPassport()
 allow(true)
 setTimeout(()=>{
 gate.hidden=true
 go(-1)
 menu.firstElementChild.focus({preventScroll:true})
 },matchMedia('(hover:hover)').matches?180:580)
}
if(location.hash.length>1){gate.hidden=true;route()}
else document.title='Михаил • Вход'
