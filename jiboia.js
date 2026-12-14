/* AYLA / JIBOIA — original snake arcade game, with persistent progress. */
(function(){
'use strict';
if(window.AYLAJiboia)return;
const root=document.getElementById('app'), KEY='ayla-arcade-jiboia-v1', W=24,H=18,C=26;
if(!root)return;
const localeText={
 pt:{back:'VOLTAR AOS JOGOS',start:'INICIAR',resume:'CONTINUAR',restart:'NOVA PARTIDA',pause:'PAUSAR',score:'PONTOS',best:'RECORDE',level:'FASE',length:'TAMANHO',ready:'JIBOIA',readyBody:'Colete os alimentos e aumente o tamanho da jiboia. Evite as paredes e o próprio corpo. A velocidade aumenta progressivamente.',paused:'JOGO PAUSADO',pausedBody:'Seu progresso está salvo neste dispositivo.',over:'FIM DE JOGO',overBody:'A jiboia encontrou um obstáculo. Seu recorde foi registrado.',win:'TABULEIRO COMPLETO',winBody:'Você ocupou todo o espaço disponível.',controls:'Setas ou WASD para mudar de direção · P pausar · Esc voltar',progress:'Progresso salvo neste navegador.'},
 en:{back:'BACK TO GAMES',start:'START',resume:'RESUME',restart:'NEW GAME',pause:'PAUSE',score:'SCORE',best:'BEST',level:'LEVEL',length:'LENGTH',ready:'JIBOIA',readyBody:'Eat food and grow longer. Avoid walls and your own body. Speed increases progressively.',paused:'PAUSED',pausedBody:'Your progress is saved on this device.',over:'GAME OVER',overBody:'The snake hit an obstacle. Your high score has been recorded.',win:'BOARD COMPLETED',winBody:'You filled the entire board.',controls:'Arrow keys or WASD to steer · P pause · Esc back',progress:'Progress saved in this browser.'},
 es:{back:'VOLVER A LOS JUEGOS',start:'EMPEZAR',resume:'CONTINUAR',restart:'PARTIDA NUEVA',pause:'PAUSAR',score:'PUNTOS',best:'RÉCORD',level:'NIVEL',length:'LONGITUD',ready:'JIBOIA',readyBody:'Come alimentos y haz crecer la boa. Evita los muros y tu propio cuerpo. La velocidad aumenta progresivamente.',paused:'PAUSADO',pausedBody:'Tu progreso se guarda en este dispositivo.',over:'FIN DEL JUEGO',overBody:'La boa encontró un obstáculo. Tu récord fue registrado.',win:'TABLERO COMPLETO',winBody:'Has ocupado todo el tablero.',controls:'Flechas o WASD para girar · P pausa · Esc volver',progress:'Progreso guardado en este navegador.'}
};
const screen=document.createElement('section');screen.id='arcadeJiboiaScreen';screen.className='arcade-suite-screen hidden';screen.setAttribute('role','dialog');screen.setAttribute('aria-modal','true');
screen.innerHTML='<div class="arcade-suite-shell"><header class="arcade-suite-header"><div><small>AYLA / ARCADE / 03</small><h2>JIBOIA</h2></div><button id="jiboiaBack" type="button" class="arcade-suite-back"></button></header>'+
'<div class="arcade-suite-stats"><div><small id="jiboiaScoreLabel"></small><strong id="jiboiaScore">0</strong></div><div><small id="jiboiaBestLabel"></small><strong id="jiboiaBest">0</strong></div><div><small id="jiboiaLevelLabel"></small><strong id="jiboiaLevel">1</strong></div><div><small id="jiboiaLengthLabel"></small><strong id="jiboiaLength">4</strong></div></div>'+
'<div class="arcade-suite-body"><div class="arcade-suite-stage jiboia-stage"><canvas id="jiboiaCanvas" width="624" height="468" aria-label="JIBOIA: snake board"></canvas><div id="jiboiaCurtain" class="arcade-suite-curtain"><div class="arcade-suite-curtain-card"><small>AYLA / JIBOIA</small><h3 id="jiboiaCurtainTitle"></h3><p id="jiboiaCurtainText"></p><button id="jiboiaStart" type="button" class="arcade-suite-primary"></button></div></div></div>'+
'<aside class="arcade-suite-sidebar"><p id="jiboiaHow"></p><div class="arcade-suite-controls jiboia-pad"><button data-jiboia="up" type="button" aria-label="Up">▲</button><button data-jiboia="left" type="button" aria-label="Left">◀</button><button data-jiboia="down" type="button" aria-label="Down">▼</button><button data-jiboia="right" type="button" aria-label="Right">▶</button></div><div class="arcade-suite-actions"><button id="jiboiaPause" type="button"></button><button id="jiboiaRestart" type="button"></button></div><small id="jiboiaProgress"></small></aside></div></div>';
root.appendChild(screen);
const $=id=>document.getElementById(id),canvas=$('jiboiaCanvas'),ctx=canvas.getContext('2d');
const dirs={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};
const opposite={up:'down',down:'up',left:'right',right:'left'};
let locale='pt',open=false,onBack=null,frameId=0,last=0,acc=0,body=[],food=null,dir='right',nextDir='right',turnQueued=false;
let score=0,best=0,level=1,eaten=0,mode='ready';
function randFood(){
 const occupied=new Set(body.map(p=>p.x+','+p.y)),free=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!occupied.has(x+','+y))free.push({x,y});
 return free.length?free[Math.floor(Math.random()*free.length)]:null;
}
function init(){body=[{x:6,y:9},{x:5,y:9},{x:4,y:9},{x:3,y:9}];dir=nextDir='right';turnQueued=false;food=randFood();score=0;eaten=0;level=1;mode='ready';acc=0;}
function load(){
 try{
  const d=JSON.parse(localStorage.getItem(KEY)||'null');if(!d||d.v!==1)throw 0;
  best=Math.max(0,Math.floor(Number(d.best)||0));
  if(!Array.isArray(d.body)||d.body.length<2||d.body.length>W*H)throw 0;
  if(!d.body.every(p=>Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.x<W&&p.y>=0&&p.y<H))throw 0;
  if(!d.food||!Number.isInteger(d.food.x)||!Number.isInteger(d.food.y)||d.food.x<0||d.food.x>=W||d.food.y<0||d.food.y>=H)throw 0;
  if(!dirs[d.dir])throw 0;
  body=d.body.map(p=>({x:p.x,y:p.y}));food={x:d.food.x,y:d.food.y};dir=nextDir=d.dir;
  score=Math.max(0,Number(d.score)||0);eaten=Math.max(0,Number(d.eaten)||0);
  level=1+Math.floor(eaten/5);mode=['ready','gameover','win'].includes(d.mode)?d.mode:'paused';
 }catch(e){init();}
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify({v:1,body,food,dir,score,best,level,eaten,mode:mode==='playing'?'paused':mode}));}catch(e){}
 window.dispatchEvent(new Event('ayla-arcade-changed'));
}
function turn(d){
 if(!dirs[d]||mode!=='playing'||turnQueued||opposite[dir]===d)return;
 nextDir=d;turnQueued=true;window.AYLAArcadeSounds?.play('turn',.012);
}
function step(){
 dir=nextDir;turnQueued=false;
 const n={x:body[0].x+dirs[dir].x,y:body[0].y+dirs[dir].y};
 const eats=food&&n.x===food.x&&n.y===food.y;
 // Moving into the tail's vacated position is legal unless eating.
 const relevant=body.slice(0,body.length-(eats?0:1));
 if(n.x<0||n.x>=W||n.y<0||n.y>=H||relevant.some(p=>p.x===n.x&&p.y===n.y)){
  mode='gameover';window.AYLAArcadeSounds?.play('fail');window.AYLAAudioV9?.resumeAfterGame?.();save();draw();return;
 }
 body.unshift(n);
 if(eats){
  const previousLevel=level;eaten++;level=1+Math.floor(eaten/5);score+=10*level;best=Math.max(best,score);
  window.AYLAArcadeSounds?.play(level>previousLevel?'level':'eat');
  food=randFood();
  if(!food){mode='win';window.AYLAAudioV9?.resumeAfterGame?.();}
 }else body.pop();
 save();draw();
}
function start(){
 if(mode==='gameover'||mode==='win')init();
 mode='playing';acc=0;last=0;window.AYLAArcadeSounds?.play('start');window.AYLAAudioV9?.suspendForGame?.();save();draw();
}
function pause(){
 if(mode==='playing'){mode='paused';window.AYLAAudioV9?.resumeAfterGame?.();}
 else if(mode==='paused'){start();return;}
 save();draw();
}
function newGame(){init();window.AYLAAudioV9?.resumeAfterGame?.();save();draw();}
function fmt(n){return Number(n||0).toLocaleString(locale==='pt'?'pt-BR':locale==='es'?'es-ES':'en-US');}
function curtain(){
 const t=localeText[locale],key=mode==='gameover'?'over':mode==='paused'?'paused':mode==='win'?'win':'ready';
 $('jiboiaCurtain').classList.toggle('hidden',mode==='playing');
 $('jiboiaCurtainTitle').textContent=t[key];
 $('jiboiaCurtainText').textContent=t[key==='ready'?'readyBody':key==='paused'?'pausedBody':key==='win'?'winBody':'overBody'];
 $('jiboiaStart').textContent=t[mode==='paused'?'resume':'start'];
 $('jiboiaPause').textContent=t[mode==='paused'?'resume':'pause'];
 $('jiboiaPause').disabled=!['playing','paused'].includes(mode);
 $('jiboiaScore').textContent=fmt(score);$('jiboiaBest').textContent=fmt(best);
 $('jiboiaLevel').textContent=level;$('jiboiaLength').textContent=body.length;
}
function draw(){
 if(!ctx)return;
 ctx.fillStyle='#061b18';ctx.fillRect(0,0,W*C,H*C);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  ctx.fillStyle=(x+y)%2?'#0c2922':'#0b241f';ctx.fillRect(x*C,y*C,C-1,C-1);
 }
 if(food){
  const x=(food.x+.5)*C,y=(food.y+.5)*C;
  ctx.fillStyle='#edb860';ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffe9b5';ctx.beginPath();ctx.arc(x-2,y-2,2,0,Math.PI*2);ctx.fill();
 }
 for(let i=body.length-1;i>=0;i--){
  const p=body[i],head=i===0,x=p.x*C,y=p.y*C;
  ctx.fillStyle=head?'#b8f184':i%3===0?'#548c66':'#71ae76';
  ctx.beginPath();ctx.roundRect(x+2,y+2,C-4,C-4,head?9:7);ctx.fill();
  if(head){
   const face={up:[[-5,-4],[5,-4]],down:[[-5,4],[5,4]],left:[[-4,-5],[-4,5]],right:[[4,-5],[4,5]]}[dir];
   ctx.fillStyle='#102b23';
   for(const [dx,dy] of face){ctx.beginPath();ctx.arc(x+C/2+dx,y+C/2+dy,2.1,0,Math.PI*2);ctx.fill();}
  }
 }
 curtain();
}
function loop(now){
 if(!open){frameId=0;return;}
 const dt=last?Math.min(75,now-last):16;last=now;
 if(mode==='playing'){
  acc+=dt;const speed=Math.max(75,190*Math.pow(.91,level-1));
  if(acc>=speed){acc%=speed;step();}
 }
 frameId=requestAnimationFrame(loop);
}
function openGame(lang,onClose){
 if(open)return;
 locale=localeText[lang]?lang:'pt';onBack=onClose;open=true;
 if(mode==='playing')mode='paused';
 screen.classList.remove('hidden');setLanguage(locale);draw();last=0;
 if(!frameId)frameId=requestAnimationFrame(loop);
 $('jiboiaStart').focus();
}
function closeGame(){
 if(!open)return;
 if(mode==='playing')mode='paused';save();open=false;screen.classList.add('hidden');
 window.AYLAAudioV9?.resumeAfterGame?.();
 if(frameId){cancelAnimationFrame(frameId);frameId=0;}last=0;
}
function setLanguage(lang){
 if(localeText[lang])locale=lang;
 const t=localeText[locale];
 for(const [id,key] of Object.entries({jiboiaBack:'back',jiboiaScoreLabel:'score',jiboiaBestLabel:'best',jiboiaLevelLabel:'level',jiboiaLengthLabel:'length',jiboiaHow:'controls',jiboiaRestart:'restart',jiboiaProgress:'progress'}))$(id).textContent=t[key];

 const directions={pt:{up:'CIMA',down:'BAIXO',left:'ESQUERDA',right:'DIREITA',board:'Tabuleiro JIBOIA'},en:{up:'UP',down:'DOWN',left:'LEFT',right:'RIGHT',board:'JIBOIA snake board'},es:{up:'ARRIBA',down:'ABAJO',left:'IZQUIERDA',right:'DERECHA',board:'Tablero de JIBOIA'}};
 const accessible=directions[locale];
 screen.querySelectorAll('[data-jiboia]').forEach(b=>b.setAttribute('aria-label',accessible[b.dataset.jiboia]||b.dataset.jiboia));
 $('jiboiaCanvas').setAttribute('aria-label',accessible.board);
 curtain();
}
$('jiboiaBack').addEventListener('click',()=>{if(onBack)onBack();else closeGame();});
$('jiboiaStart').addEventListener('click',start);
$('jiboiaPause').addEventListener('click',pause);
$('jiboiaRestart').addEventListener('click',newGame);
screen.querySelectorAll('[data-jiboia]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();turn(b.dataset.jiboia);}));
window.addEventListener('keydown',e=>{
 if(!open)return;
 const k=e.key.toLowerCase(),map={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
 if(map[k]||['p','escape','enter'].includes(k)){
  e.preventDefault();e.stopImmediatePropagation();
  if(k==='escape')$('jiboiaBack').click();
  else if(k==='p')pause();
  else if(map[k])turn(map[k]);
  else if(k==='enter'&&mode!=='playing')start();
 }
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&open&&mode==='playing')pause();});
window.addEventListener('blur',()=>{if(open&&mode==='playing')pause();});
init();load();
window.AYLAJiboia={open:openGame,close:closeGame,setLanguage,isOpen:()=>open,summary:()=>({score,best,level,length:body.length,mode}),newGame};
})();