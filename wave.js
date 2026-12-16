const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
ctx.scale(2,2);
const motion=document.querySelector('#motion');
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches, phase=0,last=0;
function draw(){
 ctx.clearRect(0,0,600,480);
 const fill=ctx.createLinearGradient(0,80,0,405);
 fill.addColorStop(0,'#f4c78a');fill.addColorStop(.42,'#367e7b');fill.addColorStop(1,'#0c3540');
 ctx.strokeStyle='#80b8ba';ctx.lineWidth=.8;
 ctx.beginPath();ctx.moveTo(46,282);ctx.lineTo(46,95);ctx.moveTo(46,282);ctx.lineTo(289,431);ctx.lineTo(554,276);ctx.stroke();
 ctx.font='italic 14px Georgia';ctx.fillStyle='#aeddd8';
 ctx.fillText('z',42,84);ctx.fillText('x',435,366);ctx.fillText('y',136,359);
 for(let i=0;i<=20;i++){
  ctx.beginPath();ctx.moveTo(46,282-i*9);ctx.lineTo(41,282-i*9);
  ctx.moveTo(46+i*12.15,282+i*7.45);ctx.lineTo(42+i*12.15,285+i*7.45);
  ctx.moveTo(289+i*13.25,431-i*7.75);ctx.lineTo(293+i*13.25,434-i*7.75);ctx.stroke();
 }
 let prev;
 const N=96;
 for(let j=0;j<=N;j++){
  const row=[];
  for(let i=0;i<=N;i++){
   const a=i*2/N-1,b=j*2/N-1,x=a-b*.32,y=b+a*.32,r=Math.sqrt(x*x+y*y);
   const h=115*Math.cos(12*r-phase)*Math.exp(-2.1*r*r)+34*Math.cos(6*x+3*y-phase)*Math.exp(-1.4*r*r);
   row.push([302+132*a-122*b,247+72*a+75*b-h]);
  }
  if(prev){
   ctx.beginPath();ctx.moveTo(...prev[0]);
   for(const pt of prev)ctx.lineTo(...pt);
   for(let i=N;i>=0;i--)ctx.lineTo(...row[i]);
   ctx.closePath();ctx.fillStyle=fill;ctx.fill();
   ctx.beginPath();for(let i=0;i<=N;i++){ctx.moveTo(...prev[i]);ctx.lineTo(...row[i])}
   ctx.strokeStyle='#86d6c9';ctx.lineWidth=.62;ctx.stroke();
  }
  ctx.beginPath();for(const pt of row)ctx.lineTo(...pt);
  ctx.strokeStyle='#a6e2d4';ctx.lineWidth=.95;ctx.stroke();prev=row;
 }
}
function frame(t){
 if(playing && t-last>48 && canvas.getBoundingClientRect().bottom>0){
 phase+=.039;last=t;draw();
 }
 if(playing)requestAnimationFrame(frame);
}
function sync(){
 motion.textContent=playing?'Ⅱ':'▶';
 motion.setAttribute('aria-label',(playing?'Pause':'Play')+' animation');
 if(playing)requestAnimationFrame(frame);
}
motion.onclick=()=>{playing=!playing;sync()};
draw();sync();
