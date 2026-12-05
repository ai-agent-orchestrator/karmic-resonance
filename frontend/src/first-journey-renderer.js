// Original first teaser artwork, reused as a transparent, silent 16-second loop.
export const JOURNEY_DURATION=16;
export const JOURNEY_CHAPTERS=[
 {id:'hermit',label:'IX / THE HERMIT',title:'The light was always within.'},
 {id:'tower',label:'XVI / THE TOWER',title:'Let what was fall away.'},
 {id:'star',label:'XVII / THE STAR',title:'From the ruins, we begin.'},
 {id:'unfolding',label:'KARMIC RESONANCE',title:'Your story is still unfolding.'},
];
export function createFirstJourneyRenderer(canvas){
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 let w=1,h=1,t=0,dpr=1;
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)},mix=(a,b,v)=>a+(b-a)*v;
 const rand=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
function glow(x,y,r,color){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function line(points,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke()}
function star(x,y,r,a=1){ctx.save();ctx.translate(x,y);ctx.globalAlpha*=a;ctx.fillStyle='#e9d5a4';ctx.beginPath();for(let i=0;i<16;i++){let ang=i*Math.PI/8-Math.PI/2,rr=i%2?r*.18:r;ctx.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr)}ctx.closePath();ctx.fill();ctx.restore()}
function hermit(v){ctx.save();ctx.globalAlpha=v;const x=w*.5,y=h*.44,s=Math.min(w/620,h/540);ctx.translate(x,y);ctx.scale(s,s);glow(0,15,260,'#59677b25');line([[-330,155],[-220,92],[-135,135],[-70,70],[45,146],[175,99],[330,160]],'#8190a03b');ctx.fillStyle='#10141e';ctx.beginPath();ctx.moveTo(-48,117);ctx.lineTo(-32,-30);ctx.quadraticCurveTo(-28,-97,8,-107);ctx.quadraticCurveTo(49,-90,37,-46);ctx.lineTo(60,117);ctx.closePath();ctx.fill();line([[-48,117],[-32,-30],[-22,-78],[8,-107],[37,-82],[37,-46],[60,117]],'#d6bd8faa',1.4);line([[-20,-60],[6,-77],[26,-58],[10,-25],[-20,-60]],'#d9c9a080');line([[30,-24],[67,-17],[84,-49]],'#a9a38c',2);line([[-21,0],[-68,29],[-71,121]],'#8e8b7b',2);const ly=-68+Math.sin(t*1.5)*2;glow(85,ly,110,'#d3ac5848');glow(85,ly,40,'#efd39166');ctx.strokeStyle='#d5be84';ctx.strokeRect(75,ly-12,20,28);line([[75,ly-12],[85,ly-24],[95,ly-12]],'#cdb67e');star(85,ly+2,8);ctx.restore()}
function tower(v){ctx.save();ctx.globalAlpha=v;const s=Math.min(w/620,h/540),collapse=smooth((t-10.4)/3.3),shake=Math.sin(t*2)*.5;ctx.translate(w*.5+shake,h*.43);ctx.scale(s,s);glow(0,-30,270,'#8f596d30');line([[-330,145],[-200,125],[-100,160],[0,100],[120,150],[300,126]],'#8c8fa341');for(let row=0;row<9;row++){for(let col=0;col<5;col++){let n=row*5+col,rx=(col-2)*25,ry=110-row*26,move=collapse*(.3+row/8);ctx.save();ctx.translate(rx+(rand(n)-.5)*move*380,ry+move*move*180);ctx.rotate((rand(n+100)-.5)*move*3);ctx.fillStyle=`rgba(${45+row*3},${43+row*2},${53+row*2},${1-collapse*.7})`;ctx.fillRect(-12,-12,24,25);ctx.strokeStyle='#bb9c7940';ctx.strokeRect(-12,-12,24,25);ctx.restore()}}ctx.globalAlpha*=1-collapse;line([[-63,-112],[-63,-143],[-38,-143],[-38,-123],[-12,-123],[-12,-143],[13,-143],[13,-123],[38,-123],[38,-143],[63,-143],[63,-112]],'#c2a789',2);ctx.fillStyle='#e7bb7360';ctx.fillRect(-10,-49,20,31);ctx.restore();if(t>=10.3&&t<11.1){let a=1-clamp((t-10.3)/.8);ctx.save();ctx.globalAlpha=a;glow(w*.5,h*.24,h*.35,'#b7a4cf25');line([[w*.59,0],[w*.51,h*.16],[w*.55,h*.16],[w*.49,h*.31],[w*.53,h*.28],[w*.5,h*.4]],'#efd7a3',2.5);ctx.restore()}}
function stars(v){ctx.save();ctx.globalAlpha=v;const appear=smooth((t-14)/3);for(let i=0;i<72;i++){let startX=w*.5+(rand(i+7)-.5)*w*.25,startY=h*.48+rand(i+3)*h*.15,x=mix(startX,rand(i+1)*w,appear),y=mix(startY,rand(i+90)*h*.61,appear);let a=(.3+.7*rand(i+88))*(.75+.25*Math.sin(t*.7+i));glow(x,y,5+rand(i)*9,'#a4b8df25');ctx.fillStyle=`rgba(206,216,244,${a})`;ctx.beginPath();ctx.arc(x,y,.6+rand(i+5)*1.1,0,Math.PI*2);ctx.fill()}glow(w*.5,h*.34,h*.3,'#87abd42a');star(w*.5,h*.31,Math.min(w,h)*.055,1);for(let i=0;i<7;i++){let a=i*Math.PI*2/7-.5;star(w*.5+Math.cos(a)*Math.min(w,h)*.2,h*.31+Math.sin(a)*Math.min(w,h)*.13,4+rand(i)*3,.65)}for(let i=0;i<10;i++){ctx.strokeStyle=`rgba(156,188,208,${.12-i*.009})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(w*.5,h*.57+i*3,25+i*19+Math.sin(t*.6+i)*3,2+i*1.4,0,0,Math.PI*2);ctx.stroke()}ctx.restore()}

 function resize(width,height,pixelRatio=1){
  w=Math.max(1,width);h=Math.max(1,height);dpr=Math.min(2,pixelRatio);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 function render(time){
  const playhead=((time%JOURNEY_DURATION)+JOURNEY_DURATION)%JOURNEY_DURATION;
  t=playhead<3?playhead/3*7.8:playhead<7?7.8+(playhead-3)/4*6.2:playhead<12?14+(playhead-7)/5*6.5:20.5+(playhead-12)/4*3.5;
  const veil=smooth(playhead/.65)*(1-smooth((playhead-15.3)/.7));
  ctx.clearRect(0,0,w,h);ctx.globalAlpha=1;
  for(let i=0;i<76;i++){
   const x=(rand(i)*w+Math.sin(time*.12+i)*8+w)%w;
   const y=(rand(i+200)*h-time*(1+rand(i+400)*2)+h*100)%h;
   ctx.fillStyle=`rgba(216,198,157,${.08+rand(i)*.2})`;ctx.fillRect(x,y,1,1);
  }
  glow(w*.5,h*.41,Math.min(w,h)*.47,'#b18b5020');
  const hv=smooth(t/1.5)*(1-smooth((t-7)/2));
  const tv=smooth((t-7)/2)*(1-smooth((t-13.5)/2.3));
  const sv=smooth((t-13.8)/2)*(1-smooth((t-21)/2));
  hermit(hv*veil);tower(tv*veil);stars(sv*veil);
  if(t>20){
   ctx.save();ctx.globalAlpha=smooth((t-20)/2)*veil;
   glow(w*.5,h*.35,Math.min(w,h)*.25,'#a2b4cf18');
   ctx.strokeStyle='#c7ad7960';ctx.beginPath();ctx.arc(w*.5,h*.35,Math.min(w,h)*.095,0,Math.PI*2);ctx.stroke();
   star(w*.5,h*.35,Math.min(w,h)*.035);ctx.restore();
  }
  const index=playhead<3?0:playhead<7?1:playhead<12?2:3;
  const begin=[0,3,7,12][index],end=[3,7,12,16][index];
  const opacity=smooth((playhead-begin)/.65)*(1-smooth((playhead-(end-.55))/.55));
  return {chapter:JOURNEY_CHAPTERS[index],opacity,playhead};
 }
 return {resize,render};
}
