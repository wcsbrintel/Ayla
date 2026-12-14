/* Chromium smoke test: real chess legal moves, Theo/Clara AI, five dart throws. */
const puppeteer=require('puppeteer-core');
(async()=>{
 let browser;
 try{
  browser=await puppeteer.launch({headless:true,executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',
   args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e.message)));
  await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:50000});
  await page.waitForFunction(()=>window.AYLAChess&&window.AYLADarts&&window.AYLAPecMan&&window.AYLAArcadeSounds&&
   document.querySelector('#startScreen:not(.hidden)'),{timeout:70000});
  await page.evaluate(()=>window.AYLAChess.open('pt',()=>{}));
  await page.click('[data-chess-opponent="Theo"]');
  await page.waitForFunction(()=>document.querySelectorAll('.ayla-chess-square').length===64,{timeout:13000});
  await page.click('[data-square="e2"]');
  const allowed=await page.evaluate(()=>document.querySelector('[data-square="e4"]').classList.contains('legal'));
  if(!allowed)throw Error('Chess does not offer legal pawn move e2-e4');
  await page.click('[data-square="e4"]');
  await page.waitForFunction(()=>document.querySelector('#aylaChessStatus').textContent.includes('Sua vez'),{timeout:16000});
  const state=await page.evaluate(()=>({
   status:document.querySelector('#aylaChessStatus').innerText,
   lastMoves:document.querySelector('#aylaChessLog').innerText,
   board:document.querySelectorAll('.ayla-chess-square').length
  }));
  if(!state.lastMoves.includes('e4'))throw Error('Chess move not recorded: '+JSON.stringify(state));
  await page.click('#aylaChessClose');
  if(await page.evaluate(()=>window.AYLAChess.isOpen()))throw Error('Chess did not close');
  await page.evaluate(()=>window.AYLADarts.open('pt',()=>{}));
  for(let i=0;i<5;i++)await page.click('#aylaDartsThrow');
  const darts=await page.evaluate(()=>({
   shots:document.querySelector('#aylaDartsShots').textContent,
   score:document.querySelector('#aylaDartsScore').textContent,
   disabled:document.querySelector('#aylaDartsThrow').disabled
  }));
  if(!darts.shots.includes('5 / 5')||!darts.disabled)throw Error('Five-throw match not completed '+JSON.stringify(darts));
  await page.click('#aylaDartsReset');
  const reset=await page.evaluate(()=>document.querySelector('#aylaDartsShots').textContent);
  if(reset!=='0 / 5')throw Error('Darts did not reset '+reset);
  await page.click('#aylaDartsClose');
  const ghost=await page.evaluate(()=>({
   slow:window.AYLAPecMan.ghostStepMs(1),
   faster:window.AYLAPecMan.ghostStepMs(5)
  }));
  if(Math.abs(208/ghost.slow-.3)>.01||ghost.faster>=ghost.slow)throw Error('Ghost 30% speed and acceleration failed '+JSON.stringify(ghost));
  if(errors.length)throw Error('Browser JS errors: '+errors.slice(0,8).join(','));
  console.log('AYLA_TABLETOP_CHESS_DARTS_PASS',JSON.stringify({state,darts,ghost}));
 }catch(err){console.error('AYLA_TABLETOP_CHESS_DARTS_FAILURE',err.stack||err);process.exitCode=1;}
 finally{if(browser)await browser.close();}
})();
