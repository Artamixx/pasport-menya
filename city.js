const title=document.querySelector('#letters').getContext('2d')
const glyphs=[[65,99,85,73,65,65,65],[33,35,37,41,49,33,33],[33,33,18,12,18,33,33],[30,33,33,63,33,33,33],[33,35,37,41,49,33,33],[15,17,17,17,17,17,33]]
let x0=1
glyphs.forEach((g,i)=>{let width=i?6:7;g.forEach((r,y)=>{for(let k=0;k<width;k++)if(r>>k&1){title.fillStyle='#be683c';title.fillRect(x0+width-k-1,y+1,1,1);title.fillStyle=y<4?'#fff5cf':'#ffd584';title.fillRect(x0+width-k-1,y,1,1)}});x0+=width+1})
function paint(){
const cv=document.querySelector('#city'),W=cv.width=Math.round(300*innerWidth/innerHeight),H=cv.height=300,g=cv.getContext('2d')
let seed=39;const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function disk(x,y,r,c){for(let j=-r;j<=r;j++){let a=Math.round(Math.sqrt(r*r-j*j));box(x-a,y+j,2*a+1,1,c)}}
let sky=g.createLinearGradient(0,0,0,225);['#101734','#282962','#644790','#d77191','#ffbb77'].forEach((c,i)=>sky.addColorStop(i/4,c));box(0,0,W,230,sky)
for(let i=0;i<W*.45;i++){let x=rand(W),y=rand(134);box(x,y,1,1,'#fff6da99');if(i%14===0){box(x-1,y,3,1,'#ffe9be99');box(x,y-1,1,3,'#ffe9be99')}}
let m=W*.865;disk(m,58,26,'#ffe9b219');disk(m,58,21,'#ffe9b222');disk(m,58,17,'#ffe5ac')
for(let i=0;i<W*.18;i++){let x=rand(W),y=65+rand(120);for(let j=0;j<4;j++)box(x+rand(20),y+rand(6),rand(35)+2,rand(3)+1,'#ffb19b33')}
for(let n=0;n<2;n++){let col=['#533968','#28264b'][n];for(let x=0;x<W;){let w=10+rand(28),h=10+rand(24)+20*(1-n),y=217-h;box(x,y,w,h,col);box(x+2,y-3,w-4,4,col);box(x+4,y-8,3,7,col);box(x,y,w,1,'#b76774');for(let j=x+3;j<x+w-2;j+=5)for(let k=y+4;k<216;k+=7)box(j,k,2,3,rand(4)?'#433763':'#ffb067');x+=w}}
let c=W*.5
disk(c,160,20,'#302655');box(c-22,159,45,38,'#302655');box(c-4,132,9,10,'#302655');box(c,122,1,11,'#fac482');box(c-2,125,5,1,'#fac482');for(let i=-18;i<21;i+=5)box(c+i,163,2,15,'#cb796f')
for(let i of [159,179,184])box(c-24,i,49,2,'#191a3e')
box(0,216,W,60,'#2c3665');for(let i=0;i<W*3;i++)box(rand(W),217+rand(48),rand(12)+1,1,['#ea8b84','#ffd790','#59589e','#86669a'][rand(4)]+'88')
box(0,251,W,50,'#17192f');for(let y=252;y<300;y+=7)for(let x=-rand(23);x<W;x+=25){box(x,y,24,6,'#262445');box(x,y,24,1,'#534066')}
for(let x=3;x<W;x+=40){box(x,237,2,15,'#13152c');box(x-1,236,4,3,'#181935')}box(0,239,W,2,'#151834')
}
paint();window.addEventListener('resize',paint)
