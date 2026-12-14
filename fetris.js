/* AYLA / FETRIS — original falling-block arcade, no third-party game assets. */
(function(){
'use strict';
if(window.AYLAFetris)return;
const root=document.getElementById('app'), ID='ayla-arcade-fetris-v1', W=10,H=20,C=30;
if(!root)return;
const words={
 pt:{back:'VOLTAR AOS JOGOS',start:'COMEÇAR',resume:'CONTINUAR',restart:'NOVA PARTIDA',pause:'PAUSAR',score:'PONTOS',best:'RECORDE',level:'FASE',lines:'LINHAS',next:'PRÓXIMA PEÇA',ready:'FETRIS',readyText:'Encaixe as peças para formar linhas completas. A velocidade aumenta a cada dez linhas.',paused:'PAUSADO',pausedText:'Seu progresso está salvo neste dispositivo.',over:'FIM DE JOGO',overText:'O recorde foi atualizado. Reinicie para tentar novamente.',controls:'← → mover · ↑ ou X girar · Z girar ao contrário · ↓ acelerar · espaço soltar · P pausar · Esc voltar',left:'ESQUERDA',right:'DIREITA',turn:'GIRAR',down:'DESCER',drop:'SOLTAR',progress:'Progresso salvo neste navegador.'},
 en:{back:'BACK TO GAMES',start:'START',resume:'RESUME',restart:'NEW GAME',pause:'PAUSE',score:'SCORE',best:'BEST',level:'LEVEL',lines:'LINES',next:'NEXT PIECE',ready:'FETRIS',readyText:'Fit falling pieces into complete lines. Speed increases every ten lines.',paused:'PAUSED',pausedText:'Your progress is saved on this device.',over:'GAME OVER',overText:'Your record has been updated. Start a new game to try again.',controls:'← → move · ↑ or X rotate · Z reverse rotation · ↓ soft drop · space hard drop · P pause · Esc back',left:'LEFT',right:'RIGHT',turn:'ROTATE',down:'DOWN',drop:'DROP',progress:'Progress saved in this browser.'},
 es:{back:'VOLVER A LOS JUEGOS',start:'EMPEZAR',resume:'CONTINUAR',restart:'PARTIDA NUEVA',pause:'PAUSAR',score:'PUNTOS',best:'RÉCORD',level:'NIVEL',lines:'LÍNEAS',next:'PRÓXIMA PIEZA',ready:'FETRIS',readyText:'Encaja las piezas para formar líneas completas. La velocidad aumenta cada diez líneas.',paused:'PAUSADO',pausedText:'Tu progreso se guarda en este dispositivo.',over:'FIN DEL JUEGO',overText:'El récord se ha actualizado. Empieza otra partida.',controls:'← → mover · ↑ o X girar · Z giro inverso · ↓ acelerar · espacio soltar · P pausar · Esc volver',left:'IZQUIERDA',right:'DERECHA',turn:'GIRAR',down:'BAJAR',drop:'SOLTAR',progress:'Progreso guardado en este navegador.'}
};
const SHAPES={
 I:[[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
 O:[[1,1],[1,1]],
 T:[[0,1,0],[1,1,1],[0,0,0]],
 S:[[0,1,1],[1,1,0],[0,0,0]],
 Z:[[1,1,0],[0,1,1],[0,0,0]],
 J:[[1,0,0],[1,1,1],[0,0,0]],
 L:[[0,0,1],[1,1,1],[0,0,0]]
};
const COLORS={I:'#58c6d5',O:'#ecc576',T:'#b18be5',S:'#8fd890',Z:'#e7827c',J:'#7b9cdf',L:'#eba769'};
const screen=document.createElement('section');screen.id='arcadeFetrisScreen';screen.className='arcade-suite-screen hidden';screen.setAttribute('role','dialog');screen.setAttribute('aria-modal','true');
screen.innerHTML='<div class="arcade-suite-shell"><header class="arcade-suite-header"><div><small>AYLA / ARCADE / 02</small><h2>FETRIS</h2></div><button id="fetrisBack" type="button" class="arcade-suite-back"></button></header>'+
'<div class="arcade-suite-stats"><div><small id="fetrisScoreLabel"></small><strong id="fetrisScore">0</strong></div><div><small id="fetrisBestLabel"></small><strong id="fetrisBest">0</strong></div><div><small id="fetrisLevelLabel"></small><strong id="fetrisLevel">1</strong></div><div><small id="fetrisLinesLabel"></small><strong id="fetrisLines">0</strong></div></div>'+
'<div class="arcade-suite-body"><div class="arcade-suite-stage fetris-stage"><canvas id="fetrisCanvas" width="300" height="600" aria-label="FETRIS: falling block board"></canvas><div id="fetrisCurtain" class="arcade-suite-curtain"><div class="arcade-suite-curtain-card"><small>AYLA / FETRIS</small><h3 id="fetrisCurtainTitle"></h3><p id="fetrisCurtainText"></p><button id="fetrisStart" type="button" class="arcade-suite-primary"></button></div></div></div>'+
'<aside class="arcade-suite-sidebar"><small id="fetrisNextLabel"></small><canvas id="fetrisNext" width="128" height="128" aria-label="Next FETRIS piece"></canvas><p id="fetrisHow"></p><div class="arcade-suite-controls"><button data-fetris="left" type="button" aria-label="Left">◀</button><button data-fetris="turn" type="button" aria-label="Rotate">↻</button><button data-fetris="right" type="button" aria-label="Right">▶</button><button data-fetris="down" type="button" aria-label="Down">▼</button><button data-fetris="drop" type="button" aria-label="Drop">⤓</button></div><div class="arcade-suite-actions"><button id="fetrisPause" type="button"></button><button id="fetrisRestart" type="button"></button></div><small id="fetrisProgress"></small></aside></div></div>';
root.appendChild(screen);
const $=id=>document.getElementById(id),canvas=$('fetrisCanvas'),ctx=canvas.getContext('2d'),preview=$('fetrisNext').getContext('2d');
let locale='pt',open=false,onBack=null,frameId=0,last=0,acc=0;
let board,piece,nextType,bag,score,lines,level,best=0,mode='ready';
function emptyBoard(){return Array.from({length:H},()=>Array(W).fill(null));}
function shuffleBag(){const a=Object.keys(SHAPES);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function drawNextType(){if(!bag?.length)bag=shuffleBag();return bag.pop();}
function pieceFor(t){return {type:t,m:SHAPES[t].map(row=>row.slice()),x:t==='O'?4:3,y:0};}
function initial(){board=emptyBoard();bag=shuffleBag();piece=pieceFor(drawNextType());nextType=drawNextType();score=0;lines=0;level=1;mode='ready';acc=0;}
function load(){
 try{
  const d=JSON.parse(localStorage.getItem(ID)||'null');if(!d||d.v!==1)throw 0;
  best=Math.max(0,Math.floor(Number(d.best)||0));
  if(!Array.isArray(d.board)||d.board.length!==H||!d.board.every(r=>Array.isArray(r)&&r.length===W))throw 0;
  if(!d.piece||!SHAPES[d.piece.type]||!Array.isArray(d.piece.m)||!SHAPES[d.nextType])throw 0;
  board=d.board.map(r=>r.map(c=>COLORS[c]?c:null));
  piece={type:d.piece.type,m:d.piece.m,x:Number(d.piece.x)||0,y:Number(d.piece.y)||0};
  nextType=d.nextType;bag=Array.isArray(d.bag)?d.bag.filter(t=>SHAPES[t]):[];
  score=Math.max(0,Number(d.score)||0);lines=Math.max(0,Number(d.lines)||0);
  level=Math.max(1,1+Math.floor(lines/10));mode=['ready','gameover'].includes(d.mode)?d.mode:'paused';
  if(!fits(piece.m,piece.x,piece.y))throw 0;
 }catch(e){initial();}
}
function persist(){
 try{localStorage.setItem(ID,JSON.stringify({v:1,best,board,piece,nextType,bag,score,lines,mode:mode==='playing'?'paused':mode}));}catch(e){}
 window.dispatchEvent(new Event('ayla-arcade-changed'));
}
function isCell(m,x,y){return m?.[y]?.[x]===1;}
function fits(m,px,py){
 for(let y=0;y<m.length;y++)for(let x=0;x<m[y].length;x++)if(isCell(m,x,y)){
  const bx=px+x,by=py+y;
  if(bx<0||bx>=W||by>=H||(by>=0&&board?.[by]?.[bx]))return false;
 }
 return true;
}
function rotated(m,dir){
 if(m.length===2)return m.map(row=>row.slice());
 const n=m.length,a=Array.from({length:n},()=>Array(n).fill(0));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(dir>0)a[x][n-y-1]=m[y][x];else a[n-x-1][y]=m[y][x];}
 return a;
}
function move(dx,dy){
 if(mode!=='playing')return false;
 if(fits(piece.m,piece.x+dx,piece.y+dy)){piece.x+=dx;piece.y+=dy;if(dx)window.AYLAArcadeSounds?.play('move',.015);return true;}
 return false;
}
function rotate(dir){
 if(mode!=='playing')return;
 const n=rotated(piece.m,dir);
 for(const [dx,dy] of [[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1]]){
  if(fits(n,piece.x+dx,piece.y+dy)){piece.m=n;piece.x+=dx;piece.y+=dy;window.AYLAArcadeSounds?.play('rotate');persist();paint();return;}
 }
}
function lock(){
 let above=false;
 for(let y=0;y<piece.m.length;y++)for(let x=0;x<piece.m[y].length;x++)if(piece.m[y][x]){
  const bx=piece.x+x,by=piece.y+y;
  if(by<0)above=true;else if(by<H&&bx>=0&&bx<W)board[by][bx]=piece.type;
 }
 let cleared=0;
 for(let y=H-1;y>=0;y--)if(board[y].every(Boolean)){board.splice(y,1);board.unshift(Array(W).fill(null));cleared++;y++;}
 if(cleared){score+=(0,100,300,500,800)[cleared]*level;lines+=cleared;level=1+Math.floor(lines/10);window.AYLAArcadeSounds?.play('line');}else window.AYLAArcadeSounds?.play('lock',.020);
 if(score>best)best=score;
 piece=pieceFor(nextType);nextType=drawNextType();
 if(above||!fits(piece.m,piece.x,piece.y)){mode='gameover';window.AYLAArcadeSounds?.play('fail');window.AYLAAudioV9?.resumeAfterGame?.();}
 persist();showCurtain();paint();
}
function gravity(){if(!move(0,1))lock();else persist();}
function drop(){if(mode!=='playing')return;window.AYLAArcadeSounds?.play('drop');let n=0;while(move(0,1)&&n<H+4)n++;score+=n*2;if(score>best)best=score;lock();}
function action(which){
 if(which==='turn'){rotate(1);return;}
 if(which==='backturn'){rotate(-1);return;}
 if(which==='drop'){drop();return;}
 if(which==='left')move(-1,0);
 if(which==='right')move(1,0);
 if(which==='down'){if(move(0,1)){score++;best=Math.max(best,score);}else lock();}
 persist();paint();
}
function newGame(){initial();persist();showCurtain();paint();}
function start(){
 if(mode==='gameover')initial();
 mode='playing';last=0;acc=0;window.AYLAArcadeSounds?.play('start');
 window.AYLAAudioV9?.suspendForGame?.();
 persist();showCurtain();paint();
}
function pause(){
 if(mode==='playing'){mode='paused';window.AYLAAudioV9?.resumeAfterGame?.();}
 else if(mode==='paused'){start();return;}
 persist();showCurtain();
}
function fmt(n){return Number(n||0).toLocaleString(locale==='pt'?'pt-BR':locale==='es'?'es-ES':'en-US');}
function showCurtain(){
 const t=words[locale];
 $('fetrisCurtain').classList.toggle('hidden',mode==='playing');
 $('fetrisCurtainTitle').textContent=t[mode==='gameover'?'over':mode==='paused'?'paused':'ready'];
 $('fetrisCurtainText').textContent=t[mode==='gameover'?'overText':mode==='paused'?'pausedText':'readyText'];
 $('fetrisStart').textContent=t[mode==='paused'?'resume':'start'];
 $('fetrisPause').textContent=mode==='paused'?t.resume:t.pause;
 $('fetrisPause').disabled=mode==='ready'||mode==='gameover';
 $('fetrisScore').textContent=fmt(score);$('fetrisBest').textContent=fmt(best);
 $('fetrisLevel').textContent=level;$('fetrisLines').textContent=lines;
}
function cell(c,x,y,size=30,target=ctx){
 target.fillStyle=COLORS[c];target.fillRect(x+1,y+1,size-2,size-2);
 target.fillStyle='rgba(255,255,255,.27)';target.fillRect(x+3,y+3,size-6,3);
 target.fillStyle='rgba(0,0,0,.2)';target.fillRect(x+3,y+size-6,size-6,3);
}
function paint(){
 if(!ctx)return;
 ctx.fillStyle='#071818';ctx.fillRect(0,0,300,600);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  ctx.strokeStyle='rgba(133,188,144,.13)';ctx.strokeRect(x*C+.5,y*C+.5,C,C);
  if(board[y][x])cell(board[y][x],x*C,y*C);
 }
 if(piece){
  const t=piece.type;
  if(mode==='playing'||mode==='paused'){
   let ghostY=piece.y;while(fits(piece.m,piece.x,ghostY+1))ghostY++;
   ctx.strokeStyle='rgba(220,255,205,.32)';
   for(let y=0;y<piece.m.length;y++)for(let x=0;x<piece.m[y].length;x++)if(piece.m[y][x]&&ghostY+y>=0)ctx.strokeRect((piece.x+x)*C+3,(ghostY+y)*C+3,C-6,C-6);
  }
  for(let y=0;y<piece.m.length;y++)for(let x=0;x<piece.m[y].length;x++)if(piece.m[y][x]&&piece.y+y>=0)cell(t,(piece.x+x)*C,(piece.y+y)*C);
 }
 preview.fillStyle='#091c1a';preview.fillRect(0,0,128,128);
 const m=SHAPES[nextType];
 if(m){const side=25,x0=(128-m[0].length*side)/2,y0=(128-m.length*side)/2;for(let y=0;y<m.length;y++)for(let x=0;x<m[y].length;x++)if(m[y][x])cell(nextType,x0+x*side,y0+y*side,side,preview);}
 showCurtain();
}
function frame(now){
 if(!open){frameId=0;return;}
 const dt=last?Math.min(70,now-last):16;last=now;
 if(mode==='playing'){
  acc+=dt;const ms=Math.max(95,750*Math.pow(.82,level-1));
  if(acc>=ms){acc%=ms;gravity();}
 }
 frameId=requestAnimationFrame(frame);
}
function openGame(lang,onClose){
 if(open)return;
 locale=words[lang]?lang:'pt';onBack=onClose;open=true;
 if(mode==='playing')mode='paused';
 screen.classList.remove('hidden');setLanguage(locale);paint();last=0;
 if(!frameId)frameId=requestAnimationFrame(frame);
 $('fetrisStart').focus();
}
function closeGame(){
 if(!open)return;
 if(mode==='playing')mode='paused';
 persist();open=false;screen.classList.add('hidden');
 window.AYLAAudioV9?.resumeAfterGame?.();
 if(frameId){cancelAnimationFrame(frameId);frameId=0;}last=0;
}
function setLanguage(lang){
 if(words[lang])locale=lang;
 const t=words[locale];
 for(const [id,key] of Object.entries({fetrisBack:'back',fetrisScoreLabel:'score',fetrisBestLabel:'best',fetrisLevelLabel:'level',fetrisLinesLabel:'lines',fetrisNextLabel:'next',fetrisHow:'controls',fetrisRestart:'restart',fetrisProgress:'progress'}))$(id).textContent=t[key];

 const directions={pt:{left:'ESQUERDA',right:'DIREITA',turn:'GIRAR',down:'DESCER',drop:'SOLTAR',board:'Tabuleiro FETRIS com blocos em queda',preview:'Próxima peça FETRIS'},en:{left:'LEFT',right:'RIGHT',turn:'ROTATE',down:'DOWN',drop:'DROP',board:'FETRIS falling-block board',preview:'Next FETRIS piece'},es:{left:'IZQUIERDA',right:'DERECHA',turn:'GIRAR',down:'BAJAR',drop:'SOLTAR',board:'Tablero FETRIS de piezas que caen',preview:'Próxima pieza de FETRIS'}};
 const accessible=directions[locale];
 screen.querySelectorAll('[data-fetris]').forEach(b=>b.setAttribute('aria-label',accessible[b.dataset.fetris]||b.dataset.fetris));
 $('fetrisCanvas').setAttribute('aria-label',accessible.board);
 $('fetrisNext').setAttribute('aria-label',accessible.preview);
 showCurtain();
}
$('fetrisBack').addEventListener('click',()=>{if(onBack)onBack();else closeGame();});
$('fetrisStart').addEventListener('click',start);
$('fetrisPause').addEventListener('click',pause);
$('fetrisRestart').addEventListener('click',newGame);
screen.querySelectorAll('[data-fetris]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();action(b.dataset.fetris);}));
window.addEventListener('keydown',e=>{
 if(!open)return;
 const k=e.key.toLowerCase(),map={arrowleft:'left',a:'left',arrowright:'right',d:'right',arrowdown:'down',s:'down',arrowup:'turn',w:'turn',x:'turn',z:'backturn',' ':'drop'};
 if(map[k]||['p','escape','enter'].includes(k)){
  e.preventDefault();e.stopImmediatePropagation();
  if(k==='escape')$('fetrisBack').click();
  else if(k==='p')pause();
  else if(map[k]&&mode==='playing')action(map[k]);
  else if(k==='enter'&&mode!=='playing')start();
 }
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&open&&mode==='playing')pause();});
window.addEventListener('blur',()=>{if(open&&mode==='playing')pause();});
load();
window.AYLAFetris={open:openGame,close:closeGame,setLanguage,isOpen:()=>open,summary:()=>({score,best,level,lines,mode}),newGame};
})();