/* AYLA Arcade hub — select three independent games and retain local progress. */
(function(){
'use strict';
const root=document.getElementById('app');
if(!root||window.AYLAArcade)return;
const names=['pecman','fetris','jiboia'];
const api={pecman:()=>window.AYLAPecMan,fetris:()=>window.AYLAFetris,jiboia:()=>window.AYLAJiboia};
const text={
 pt:{tag:'AYLA / CENTRAL DE INTELIGÊNCIA / FLIPERAMA',title:'ESCOLHA SEU JOGO',subtitle:'Três jogos, três recordes. Continue de onde parou.',exit:'VOLTAR À CENTRAL',play:'JOGAR',resume:'CONTINUAR',newGame:'NOVA PARTIDA',record:'RECORDE',progress:'PROGRESSO',score:'PONTOS',level:'FASE',stored:'Progresso e recordes salvos neste navegador.',games:{
  pecman:['PEC MAN','Colete pistas em um labirinto e fuja dos perseguidores.'],
  fetris:['FETRIS','Encaixe peças, complete linhas e avance de fase.'],
  jiboia:['JIBOIA','Colete alimentos e cresça sem tocar nos obstáculos.']}},
 en:{tag:'AYLA / INTELLIGENCE CENTER / ARCADE',title:'CHOOSE A GAME',subtitle:'Three games, three high scores. Pick up where you left off.',exit:'BACK TO OPERATIONS CENTER',play:'PLAY',resume:'RESUME',newGame:'NEW GAME',record:'HIGH SCORE',progress:'PROGRESS',score:'SCORE',level:'LEVEL',stored:'Progress and records are saved in this browser.',games:{
  pecman:['PEC MAN','Collect clues in a maze while escaping pursuers.'],
  fetris:['FETRIS','Arrange falling blocks, clear lines and level up.'],
  jiboia:['JIBOIA','Eat food and grow without hitting obstacles.']}},
 es:{tag:'AYLA / CENTRO DE INTELIGENCIA / ARCADE',title:'ELIGE UN JUEGO',subtitle:'Tres juegos, tres récords. Continúa donde lo dejaste.',exit:'VOLVER AL CENTRO',play:'JUGAR',resume:'CONTINUAR',newGame:'NUEVA PARTIDA',record:'RÉCORD',progress:'PROGRESO',score:'PUNTOS',level:'NIVEL',stored:'Progreso y récords guardados en este navegador.',games:{
  pecman:['PEC MAN','Recoge pistas en un laberinto y escapa de los perseguidores.'],
  fetris:['FETRIS','Coloca piezas, completa líneas y sube de nivel.'],
  jiboia:['JIBOIA','Come alimentos y crece sin chocar con obstáculos.']}}
};
const hub=document.createElement('section');hub.id='arcadeHubScreen';hub.className='arcade-hub-screen hidden';
hub.setAttribute('role','dialog');hub.setAttribute('aria-modal','true');hub.setAttribute('aria-labelledby','arcadeHubTitle');
hub.innerHTML='<div class="arcade-hub-shell">'+
 '<header class="arcade-hub-header"><div><small id="arcadeHubTag"></small><h2 id="arcadeHubTitle"></h2><p id="arcadeHubSubtitle"></p></div><button id="arcadeHubExit" type="button"></button></header>'+
 '<div class="arcade-hub-games">'+names.map((id,i)=>'<article class="arcade-hub-card arcade-hub-'+id+'"><div class="arcade-hub-illustration" aria-hidden="true">'+
   (id==='pecman'?'<span class="arcade-art-maze">▪ · · ▪ · · ▪<br>· ◕ · · ● · ·<br>▪ · ▪ · · ▪ ·<br>· · · ◉ · · ·</span>':
    id==='fetris'?'<span class="arcade-art-blocks"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>':
    '<span class="arcade-art-snake">▨ ▨ ▨ ▨ ◕ <b>●</b></span>')+
   '</div><div class="arcade-hub-card-content"><span class="arcade-hub-index">0'+(i+1)+'</span><h3 id="arcadeHubName-'+id+'"></h3><p id="arcadeHubDescription-'+id+'"></p>'+
   '<div class="arcade-hub-info"><div><small id="arcadeHubRecordLabel-'+id+'"></small><strong id="arcadeHubRecord-'+id+'">0</strong></div><div><small id="arcadeHubProgressLabel-'+id+'"></small><strong id="arcadeHubProgress-'+id+'">—</strong></div></div>'+
   '<div class="arcade-hub-buttons"><button type="button" class="arcade-hub-play" data-arcade-play="'+id+'"></button><button type="button" class="arcade-hub-reset" data-arcade-reset="'+id+'"></button></div></div></article>').join('')+
 '</div><p class="arcade-hub-storage" id="arcadeHubStorage"></p></div>';
root.appendChild(hub);
let open=false,locale='pt',closeCallback=null,active=null;
const $=id=>document.getElementById(id);
function getSummary(id){
 try{
  const result=api[id]?.()?.summary?.();
  if(result)return result;
 }catch(e){}
 return {score:0,best:0,level:1,mode:'ready'};
}
function render(){
 const t=text[locale];
 $('arcadeHubTag').textContent=t.tag;$('arcadeHubTitle').textContent=t.title;
 $('arcadeHubSubtitle').textContent=t.subtitle;$('arcadeHubExit').textContent=t.exit;
 $('arcadeHubStorage').textContent=t.stored;
 for(const id of names){
  const [name,desc]=t.games[id];
  $('arcadeHubName-'+id).textContent=name;
  $('arcadeHubDescription-'+id).textContent=desc;
  $('arcadeHubRecordLabel-'+id).textContent=t.record;
  $('arcadeHubProgressLabel-'+id).textContent=t.progress;
  const result=getSummary(id);
  $('arcadeHubRecord-'+id).textContent=(result.best||0).toLocaleString(locale==='pt'?'pt-BR':locale==='es'?'es-ES':'en-US');
  $('arcadeHubProgress-'+id).textContent=t.level+' '+(result.level||1);
  $('arcadeHubRecord-'+id).title=t.score+' '+(result.score||0);
  $('arcadeHubProgress-'+id).title=t.score+' '+(result.score||0);
  $('arcadeHubProgress-'+id).dataset.mode=result.mode||'ready';
  $('arcadeHubRecord-'+id).dataset.best=String(result.best||0);
  const continuing=['paused','playing','clear'].includes(result.mode);
  hub.querySelector('[data-arcade-play="'+id+'"]').textContent=continuing?t.resume:t.play;
  hub.querySelector('[data-arcade-reset="'+id+'"]').textContent=t.newGame;
 }
}
function setLanguage(lang){
 if(text[lang])locale=lang;
 render();
 for(const id of names)api[id]?.()?.setLanguage?.(locale);
}
function showHub(){
 if(!open)return;
 active=null;hub.classList.remove('hidden');
 window.AYLAAudioV9?.suspendForGame?.();
 render();
 $('arcadeHubExit').focus();
}
function choose(id){
 if(!open||!names.includes(id)||active)return;
 const game=api[id]?.();if(!game)return;
 active=id;hub.classList.add('hidden');
 game.open(locale,()=>{
  game.close();
  if(open)showHub();
 });
}
function startHub(lang,onClose){
 if(open)return;
 locale=text[lang]?lang:'pt';closeCallback=onClose||null;open=true;
 window.AYLAAudioV9?.suspendForGame?.();
 showHub();
}
function closeHub(){
 if(!open)return;
 if(active)api[active]?.()?.close?.();
 active=null;open=false;hub.classList.add('hidden');
 window.AYLAAudioV9?.resumeAfterGame?.();
}
$('arcadeHubExit').addEventListener('click',()=>{
 if(closeCallback)closeCallback();else closeHub();
});
hub.querySelectorAll('[data-arcade-play]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.arcadePlay)));
hub.querySelectorAll('[data-arcade-reset]').forEach(button=>button.addEventListener('click',()=>{
 const id=button.dataset.arcadeReset,game=api[id]?.();
 if(!game)return;
 game.newGame?.();
 render();choose(id);
}));
window.addEventListener('keydown',event=>{
 if(!open||active||event.key!=='Escape')return;
 event.preventDefault();event.stopImmediatePropagation();$('arcadeHubExit').click();
},true);
window.addEventListener('ayla-arcade-changed',()=>{if(open&&!active)render();});
window.AYLAArcade={open:startHub,close:closeHub,setLanguage,isOpen:()=>open,activeGame:()=>active,choose,summary:()=>Object.fromEntries(names.map(id=>[id,getSummary(id)]))};
})();