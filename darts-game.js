/* AYLA darts: five real skill-based throws, oscillating breath aim and standard dart scoring. */
(function(){
'use strict';
if(window.AYLADarts)return;
const root=document.getElementById('app');if(!root)return;
const shell=document.createElement('section');shell.id='dartsScreen';shell.className='ayla-tabletop-screen hidden';
shell.innerHTML='<div class="ayla-tabletop-card ayla-darts-card"><header><div><small>AYLA / CENTRAL / DARDOS</small><h2 id="aylaDartsTitle">DARDOS · 5 ARREMESSOS</h2></div><button type="button" id="aylaDartsClose" aria-label="Fechar">✕</button></header><div class="ayla-darts-controls"><label id="aylaDartsDistanceLabel" for="aylaDartsDistance">DISTÂNCIA</label><select id="aylaDartsDistance"><option value="2.37">2,37 m · padrão</option><option value="3.5">3,5 m · intermediária</option><option value="5">5 m · difícil</option></select><button type="button" id="aylaDartsReset">NOVA PARTIDA</button></div><p class="ayla-tabletop-info" id="aylaDartsStatus" aria-live="polite"></p><div class="ayla-darts-stage"><canvas id="aylaDartsCanvas" width="660" height="540" aria-label="Alvo de dardos com mira oscilante"></canvas></div><footer><span id="aylaDartsScore">0 PONTOS</span><span id="aylaDartsShots">0 / 5</span><button type="button" id="aylaDartsThrow">ARREMESSAR</button></footer></div>';
root.appendChild(shell);
const $=id=>document.getElementById(id);
const canvas=$('aylaDartsCanvas'),ctx=canvas.getContext('2d');
const sectors=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
let open=false,onClose=null,locale='pt',shots=[],distance=2.37,clock=0,frame=0,anchor={x:0,y:0},aim={x:0,y:0},finished=false;
const t=()=>({
 pt:{title:'DARDOS · 5 ARREMESSOS',distance:'DISTÂNCIA',reset:'NOVA PARTIDA',throw:'ARREMESSAR',ready:'Mova o mouse ou toque no alvo para posicionar a mira. Respire com a oscilação e arremesse.',end:'Partida encerrada · total: ',points:'PONTOS',options:['2,37 m · padrão','3,5 m · intermediária','5 m · difícil'],board:'Alvo de dardos com mira oscilante',close:'Fechar'},
 en:{title:'DARTS · 5 THROWS',distance:'DISTANCE',reset:'NEW GAME',throw:'THROW',ready:'Move the mouse or tap the board to aim. Time each throw with the breathing motion.',end:'Game complete · total: ',points:'POINTS',options:['2.37 m · standard','3.5 m · intermediate','5 m · difficult'],board:'Dartboard with moving breathing aim',close:'Close'},
 es:{title:'DARDOS · 5 LANZAMIENTOS',distance:'DISTANCIA',reset:'NUEVA PARTIDA',throw:'LANZAR',ready:'Mueve el cursor o toca el blanco para apuntar. Ajusta el lanzamiento a la respiración.',end:'Partida terminada · total: ',points:'PUNTOS',options:['2,37 m · estándar','3,5 m · intermedia','5 m · difícil'],board:'Diana de dardos con mira oscilante',close:'Cerrar'}
})[locale];
function score(x,y){
 const radius=Math.hypot(x,y),angle=(Math.atan2(x,-y)+Math.PI*2)%(Math.PI*2);
 if(radius>1)return 0;
 if(radius<=.037)return 50;
 if(radius<=.09)return 25;
 const sector=sectors[Math.round(angle/(Math.PI/10))%20];
 if(radius>=.88&&radius<=1)return sector*2;
 if(radius>=.53&&radius<=.61)return sector*3;
 return sector;
}
function breathing(now){
 // Explicit difficulty progression: greater distance creates substantially
 // more pronounced breathing sway, not only a larger random throw scatter.
 const scaled=Math.pow(distance/2.37,1.75);
 const swayX=Math.sin(now*.0019)*.050+Math.sin(now*.0041)*.021;
 const swayY=Math.cos(now*.0015)*.056+Math.sin(now*.0035)*.025;
 return {x:anchor.x+swayX*scaled,y:anchor.y+swayY*scaled};
}
function draw(){
 if(!ctx)return;
 const w=canvas.width,h=canvas.height,cx=w/2,cy=h/2,rad=226;
 ctx.clearRect(0,0,w,h);
 ctx.fillStyle='#071915';ctx.fillRect(0,0,w,h);
 ctx.save();ctx.translate(cx,cy);
 ctx.fillStyle='#29211a';ctx.beginPath();ctx.arc(0,0,rad+18,0,Math.PI*2);ctx.fill();
 const colors=['#dfdbc7','#30312b'];
 for(let i=0;i<20;i++){
  const a0=-Math.PI/2+(i-.5)*Math.PI/10,a1=a0+Math.PI/10;
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,rad,a0,a1);ctx.closePath();
  ctx.fillStyle=colors[i%2];ctx.fill();
  for(const [low,high] of [[.53,.61],[.88,1]]){
   ctx.beginPath();ctx.arc(0,0,rad*high,a0,a1);ctx.arc(0,0,rad*low,a1,a0,true);ctx.closePath();
   ctx.fillStyle=i%2?'#2c8f68':'#bb4f4a';ctx.fill();
  }
 }
 ctx.beginPath();ctx.arc(0,0,rad*.09,0,Math.PI*2);ctx.fillStyle='#278f68';ctx.fill();
 ctx.beginPath();ctx.arc(0,0,rad*.037,0,Math.PI*2);ctx.fillStyle='#ba4341';ctx.fill();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ead9b1';ctx.font='bold 17px sans-serif';
 sectors.forEach((v,i)=>{const a=-Math.PI/2+i*Math.PI/10;ctx.fillText(String(v),Math.cos(a)*(rad+33),Math.sin(a)*(rad+33));});
 for(const shot of shots){
  const x=shot.x*rad,y=shot.y*rad;
  ctx.fillStyle='#f3d48c';ctx.strokeStyle='#171f18';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#18281f';ctx.font='bold 9px sans-serif';ctx.fillText(String(shot.index),x,y);
 }
 if(!finished){
  const p=breathing(performance.now());aim=p;
  const x=p.x*rad,y=p.y*rad;
  ctx.lineWidth=2;ctx.strokeStyle='#a5f3d0';
  ctx.beginPath();ctx.arc(x,y,15,0,Math.PI*2);ctx.moveTo(x-26,y);ctx.lineTo(x-7,y);ctx.moveTo(x+7,y);ctx.lineTo(x+26,y);
  ctx.moveTo(x,y-26);ctx.lineTo(x,y-7);ctx.moveTo(x,y+7);ctx.lineTo(x,y+26);ctx.stroke();
 }
 ctx.restore();
}
function update(){
 const total=shots.reduce((n,s)=>n+s.points,0);
 $('aylaDartsShots').textContent=shots.length+' / 5';
 $('aylaDartsScore').textContent=total+' '+t().points;
 $('aylaDartsStatus').textContent=finished?t().end+total:t().ready;
 $('aylaDartsThrow').disabled=finished;
}
function reset(){shots=[];finished=false;anchor={x:0,y:0};distance=Number($('aylaDartsDistance').value);update();draw();}
function throwDart(){
 if(!open||finished)return;
 const scatter=.015*Math.pow(distance/2.37,1.65);
 const x=aim.x+(Math.random()-.5)*scatter,y=aim.y+(Math.random()-.5)*scatter;
 shots.push({x,y,points:score(x,y),index:shots.length+1});
 window.AYLAArcadeSounds?.play('throw');
 if(shots[shots.length-1].points>=50)window.AYLAArcadeSounds?.play('bull');
 if(shots.length===5)finished=true;update();draw();
}
function loop(t){if(!open){frame=0;return;}clock=t;draw();frame=requestAnimationFrame(loop);}
canvas.addEventListener('pointerdown',e=>{
 if(!open||finished)return;
 const rect=canvas.getBoundingClientRect(),sx=canvas.width/rect.width,sy=canvas.height/rect.height;
 const x=(e.clientX-rect.left)*sx-canvas.width/2,y=(e.clientY-rect.top)*sy-canvas.height/2;
 anchor={x:Math.max(-1.1,Math.min(1.1,x/226)),y:Math.max(-1.1,Math.min(1.1,y/226))};
});
$('aylaDartsThrow').addEventListener('click',throwDart);
$('aylaDartsReset').addEventListener('click',reset);
$('aylaDartsDistance').addEventListener('change',reset);
$('aylaDartsClose').addEventListener('click',()=>window.AYLADarts.close());
window.addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();window.AYLADarts.close();}if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();throwDart();}},true);
window.AYLADarts={
 setLanguage(lang){
   if(['pt','en','es'].includes(lang))locale=lang;
   const d=t();
   $('aylaDartsTitle').textContent=d.title;
   $('aylaDartsDistanceLabel').textContent=d.distance;
   $('aylaDartsReset').textContent=d.reset;
   $('aylaDartsThrow').textContent=d.throw;
   $('aylaDartsClose').setAttribute('aria-label',d.close);
   canvas.setAttribute('aria-label',d.board);
   [...$('aylaDartsDistance').options].forEach((option,i)=>{option.textContent=d.options[i]||option.textContent;});
   if(open)update();
 },
 open(lang,callback){open=true;onClose=callback;shell.classList.remove('hidden');this.setLanguage(lang);reset();if(!frame)frame=requestAnimationFrame(loop);},
 close(notify=true){open=false;shell.classList.add('hidden');if(frame){cancelAnimationFrame(frame);frame=0;}const fn=onClose;onClose=null;if(notify)fn?.();},
 isOpen:()=>open
};
})();
