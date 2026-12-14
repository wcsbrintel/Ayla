/* AYLA: genuine chess rules via locally bundled chess.js, with a search AI. */
(function(){
'use strict';
if(window.AYLAChess)return;
const shell=document.createElement('section');shell.id='chessScreen';
shell.className='ayla-tabletop-screen hidden';
shell.innerHTML='<div class="ayla-tabletop-card"><header><div><small>AYLA / CENTRAL / XADREZ</small><h2 id="aylaChessTitle">XADREZ</h2></div><button type="button" id="aylaChessClose" aria-label="Fechar">✕</button></header><div id="aylaChessChoose" class="ayla-tabletop-choose"><p>Escolha quem vai enfrentar.</p><button type="button" data-chess-opponent="Theo">JOGAR CONTRA THEO</button><button type="button" data-chess-opponent="Clara">JOGAR CONTRA CLARA</button></div><div id="aylaChessPlay" hidden><p id="aylaChessStatus" aria-live="polite"></p><div id="aylaChessBoard" class="ayla-chess-board" aria-label="Tabuleiro de xadrez" role="grid"></div><footer><span id="aylaChessLog"></span><button id="aylaChessRestart" type="button">NOVA PARTIDA</button></footer></div></div>';
document.getElementById('app').appendChild(shell);
const $=id=>document.getElementById(id);
const glyph={wk:'♔',wq:'♕',wr:'♖',wb:'♗',wn:'♘',wp:'♙',bk:'♚',bq:'♛',br:'♜',bb:'♝',bn:'♞',bp:'♟'};
const value={p:100,n:320,b:330,r:500,q:900,k:20000};
let chess=null,selected=null,opponent='',locale='pt',open=false,busy=false,sequence=0,history=[];
const dictionary={
 pt:{title:'XADREZ',choose:'Escolha seu adversário.',play:'JOGAR CONTRA ',turn:'Sua vez · peças brancas',ai:' está pensando…',win:'Xeque-mate · você venceu!',loss:'Xeque-mate · ',lostSuffix:' venceu.',draw:'Empate.',check:'Xeque! ',start:'NOVA PARTIDA',against:'Contra ',error:'Não foi possível carregar o motor de xadrez. Atualize a página.',board:'Tabuleiro de xadrez',close:'Fechar',white:'brancas',black:'pretas'},
 en:{title:'CHESS',choose:'Choose an opponent.',play:'PLAY AGAINST ',turn:'Your move · white pieces',ai:' is thinking…',win:'Checkmate · you win!',loss:'Checkmate · ',lostSuffix:' wins.',draw:'Draw.',check:'Check! ',start:'NEW GAME',against:'Against ',error:'Could not load the chess engine. Refresh the page.',board:'Chess board',close:'Close',white:'white',black:'black'},
 es:{title:'AJEDREZ',choose:'Elige rival.',play:'JUGAR CONTRA ',turn:'Tu turno · blancas',ai:' está pensando…',win:'Jaque mate · ¡ganaste!',loss:'Jaque mate · ',lostSuffix:' ganó.',draw:'Tablas.',check:'¡Jaque! ',start:'NUEVA PARTIDA',against:'Contra ',error:'No se pudo cargar el motor de ajedrez. Actualiza la página.',board:'Tablero de ajedrez',close:'Cerrar',white:'blancas',black:'negras'}
};
const text=()=>dictionary[locale]||dictionary.pt;
function evaluate(){
 if(chess.isCheckmate())return chess.turn()==='b'?-999999:999999;
 if(chess.isGameOver())return 0;
 let score=0;
 for(const row of chess.board())for(const p of row)if(p){
   const central=3.5-Math.abs(3.5-(p.square.charCodeAt(0)-97));
   score+=(p.color==='b'?1:-1)*(value[p.type]+central*2);
 }
 return score;
}
function search(depth,alpha,beta){
 if(depth===0||chess.isGameOver())return evaluate();
 const maximizer=chess.turn()==='b';
 let best=maximizer?-Infinity:Infinity;
 const moves=chess.moves({verbose:true}).sort((a,b)=>((b.captured?value[b.captured]:0)-(a.captured?value[a.captured]:0)));
 for(const move of moves){
   chess.move(move);const score=search(depth-1,alpha,beta);chess.undo();
   if(maximizer){best=Math.max(best,score);alpha=Math.max(alpha,best);}else{best=Math.min(best,score);beta=Math.min(beta,best);}
   if(beta<=alpha)break;
 }
 return best;
}
function aiTurn(token){
 if(!open||token!==sequence||!chess||chess.turn()!=='b'||chess.isGameOver())return;
 const moves=chess.moves({verbose:true});let best=-Infinity,choice=[];
 const depth=opponent==='Clara'?2:1;
 for(const move of moves){
   chess.move(move);
   const score=search(depth,-Infinity,Infinity)+Math.random()*5;
   chess.undo();
   if(score>best){best=score;choice=[move];}else if(score===best)choice.push(move);
 }
 const chosen=choice[Math.floor(Math.random()*choice.length)]||moves[0];
 if(chosen){chess.move(chosen);history.push(chosen.san);window.AYLAArcadeSounds?.play('lock');}
 busy=false;render();
}
function render(){
 if(!chess)return;
 const t=text(),grid=$('aylaChessBoard');grid.textContent='';
 const possibilities=new Set(selected?chess.moves({square:selected,verbose:true}).map(x=>x.to):[]);
 for(let rank=7;rank>=0;rank--)for(let file=0;file<8;file++){
   const sq=String.fromCharCode(97+file)+(rank+1),p=chess.get(sq);
   const button=document.createElement('button');button.type='button';button.className='ayla-chess-square '+((file+rank)%2?'light':'dark');
   if(sq===selected)button.classList.add('selected');if(possibilities.has(sq))button.classList.add('legal');
   button.dataset.square=sq;button.textContent=p?glyph[p.color+p.type]:'';
   button.setAttribute('aria-label',sq+(p?' '+(p.color==='w'?t.white:t.black)+' '+p.type:''));button.disabled=busy||chess.isGameOver();
   grid.appendChild(button);
 }
 let status=chess.turn()==='w'?t.turn:opponent+t.ai;
 if(chess.isCheckmate())status=chess.turn()==='b'?t.win:t.loss+opponent+t.lostSuffix;
 else if(chess.isGameOver())status=t.draw;
 else if(chess.isCheck())status=t.check+status;
 $('aylaChessStatus').textContent=status;
 $('aylaChessLog').textContent=t.against+opponent+' · '+history.slice(-6).join('  ');
}
async function start(name){
 opponent=name;sequence++;busy=false;selected=null;history=[];
 $('aylaChessChoose').hidden=true;$('aylaChessPlay').hidden=false;
 try{
   if(!window.__AYLAChessCtor){
     const module=await import('./assets/vendor/chess.js?v=1.4.0');
     window.__AYLAChessCtor=module.Chess;
   }
   if(!open)return;
   chess=new window.__AYLAChessCtor();render();window.AYLAArcadeSounds?.play('start');
 }catch(e){
   $('aylaChessStatus').textContent=text().error;
   console.error('[AYLA chess engine]',e);
 }
}
shell.querySelectorAll('[data-chess-opponent]').forEach(btn=>btn.addEventListener('click',()=>start(btn.dataset.chessOpponent)));
$('aylaChessBoard').addEventListener('click',e=>{
 const sq=e.target.closest('[data-square]')?.dataset.square;
 if(!sq||!chess||busy||chess.turn()!=='w'||chess.isGameOver())return;
 if(selected){
   const legal=chess.moves({square:selected,verbose:true}).find(m=>m.to===sq&&(!m.promotion||m.promotion==='q'));
   if(legal){
     chess.move({from:selected,to:sq,promotion:'q'});
     history.push(legal.san);selected=null;busy=true;window.AYLAArcadeSounds?.play('move');render();
     const token=sequence;setTimeout(()=>aiTurn(token),opponent==='Clara'?450:720);
     return;
   }
 }
 selected=chess.get(sq)?.color==='w'?sq:null;render();window.AYLAArcadeSounds?.play('select',.012);
});
$('aylaChessRestart').addEventListener('click',()=>start(opponent));
$('aylaChessClose').addEventListener('click',()=>window.AYLAChess.close());
window.addEventListener('keydown',e=>{if(open&&e.key==='Escape'){e.stopImmediatePropagation();window.AYLAChess.close();}},true);
window.AYLAChess={
 setLanguage(lang){
   if(dictionary[lang])locale=lang;
   const t=text();
   $('aylaChessTitle').textContent=t.title;
   $('aylaChessChoose').querySelector('p').textContent=t.choose;
   shell.querySelectorAll('[data-chess-opponent]').forEach(button=>{
     button.textContent=t.play+button.dataset.chessOpponent;
   });
   $('aylaChessRestart').textContent=t.start;
   $('aylaChessBoard').setAttribute('aria-label',t.board);
   $('aylaChessClose').setAttribute('aria-label',t.close);
   if(open&&chess)render();
 },
 open(lang,onClose){
   open=true;sequence++;chess=null;window.__aylaChessBack=onClose;
   $('aylaChessChoose').hidden=false;$('aylaChessPlay').hidden=true;
   shell.classList.remove('hidden');
   this.setLanguage(lang);
 },
 close(notify=true){sequence++;busy=false;open=false;shell.classList.add('hidden');const back=window.__aylaChessBack;window.__aylaChessBack=null;if(notify)back?.();},
 isOpen:()=>open
};
})();