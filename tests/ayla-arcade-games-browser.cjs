/* End-to-end Chromium regression: the arcade cabinet opens a 3-game selector
   and each game can start, pause, return, resume and persist across reloads. */
const puppeteer=require('puppeteer-core');
(async()=>{
 let browser;
 try{
  browser=await puppeteer.launch({
   headless:true,executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',
   args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
  });
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')console.log('ARCADE_CONSOLE_ERROR',m.text().slice(0,500))});
  await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:45000});
  await page.waitForFunction(()=>window.AYLAArcade&&window.AYLAPecMan&&window.AYLAFetris&&window.AYLAJiboia&&
    !document.getElementById('startScreen').classList.contains('hidden'),{timeout:75000});
  const loaded=await page.evaluate(()=>{
    const scene=window.BABYLON.EngineStore.LastCreatedScene;
    if(!scene)return {scene:false};
    return {scene:!!scene,hub:!!document.getElementById('arcadeHubScreen'),
      fetris:!!document.getElementById('arcadeFetrisScreen'),
      jiboia:!!document.getElementById('arcadeJiboiaScreen')};
  });
  if(!loaded.hub||!loaded.fetris||!loaded.jiboia)throw Error('New game screens missing '+JSON.stringify(loaded));
  await page.evaluate(()=>{
    const arcade=window.AYLAArcade;
    arcade.open('pt',()=>arcade.close());
    if(!arcade.isOpen())throw Error('Arcade selector failed to open');
    if(document.getElementById('arcadeHubScreen').classList.contains('hidden'))throw Error('No selector displayed');
    if(!document.getElementById('arcadeHubName-fetris').textContent.includes('FETRIS'))throw Error('Missing FETRIS card');
  });
  await page.click('[data-arcade-play="fetris"]');
  await page.waitForFunction(()=>window.AYLAFetris.isOpen(),{timeout:6000});
  await page.click('#fetrisStart');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Space');
  const fet=await page.evaluate(()=>{
    const f=window.AYLAFetris.summary();
    if(f.mode!=='playing')throw Error('FETRIS did not start');
    if(f.score<=0)throw Error('FETRIS hard drop did not score');
    if(!localStorage.getItem('ayla-arcade-fetris-v1'))throw Error('FETRIS save missing');
    return f;
  });
  await page.click('#fetrisBack');
  await page.waitForFunction(()=>!document.getElementById('arcadeHubScreen').classList.contains('hidden'),{timeout:7000});
  if(await page.evaluate(()=>window.AYLAFetris.isOpen()))throw Error('FETRIS still open after Back');
  await page.click('[data-arcade-play="jiboia"]');
  await page.waitForFunction(()=>window.AYLAJiboia.isOpen(),{timeout:6000});
  await page.click('#jiboiaStart');
  await page.keyboard.press('ArrowDown');
  await page.waitForFunction(()=>window.AYLAJiboia.summary().mode==='playing',{timeout:3000});
  await page.click('#jiboiaPause');
  const jib=await page.evaluate(()=>{
    const j=window.AYLAJiboia.summary();
    if(j.mode!=='paused')throw Error('JIBOIA pause failed');
    if(!localStorage.getItem('ayla-arcade-jiboia-v1'))throw Error('JIBOIA save missing');
    return j;
  });
  await page.click('#jiboiaBack');
  await page.waitForFunction(()=>!document.getElementById('arcadeHubScreen').classList.contains('hidden'),{timeout:5000});
  await page.click('[data-arcade-play="pecman"]');
  await page.waitForFunction(()=>window.AYLAPecMan.isOpen(),{timeout:5000});
  await page.click('#pecManStart');
  await page.keyboard.press('ArrowRight');
  await page.click('#pecManExit');
  await page.waitForFunction(()=>!document.getElementById('arcadeHubScreen').classList.contains('hidden'),{timeout:5000});
  if(!await page.evaluate(()=>localStorage.getItem('ayla-arcade-pecman-progress-v1')!==null))throw Error('PEC MAN progress missing');
  await page.click('#arcadeHubExit');
  if(await page.evaluate(()=>window.AYLAArcade.isOpen()))throw Error('Arcade hub did not close');
  await page.reload({waitUntil:'domcontentloaded',timeout:45000});
  await page.waitForFunction(()=>window.AYLAArcade&&window.AYLAFetris&&window.AYLAJiboia&&window.AYLAPecMan,{timeout:65000});
  const saved=await page.evaluate(()=>{
    const f=window.AYLAFetris.summary(),j=window.AYLAJiboia.summary(),p=window.AYLAPecMan.summary();
    if(f.score<2||f.mode!=='paused')throw Error('FETRIS score/progress not restored '+JSON.stringify(f));
    if(j.mode!=='paused')throw Error('JIBOIA progress not restored '+JSON.stringify(j));
    if(!p||!Number.isFinite(p.level))throw Error('PEC MAN summary absent');
    return {fetris:f,jiboia:j,pecman:p};
  });
  if(errors.length)throw Error('Page errors: '+JSON.stringify(errors.slice(0,10)));
  console.log('AYLA_ARCADE_THREE_GAMES_PASS',JSON.stringify({loaded,fet,jib,saved}));
 }catch(e){console.error('AYLA_ARCADE_TEST_FAILURE',e.stack||e);process.exitCode=1;}
 finally{if(browser)await browser.close();}
})();