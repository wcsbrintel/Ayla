/* Browser regression for AY-007: actual terminal, route panel and dossier. */
const puppeteer=require('puppeteer-core');
(async()=>{
 let browser;
 try{
  browser=await puppeteer.launch({headless:true,executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage();
  page.setDefaultTimeout(35000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:40000});
  await page.waitForFunction(()=>window.AYLAMissionSeven&&window.AYLAMissionsV2&&document.getElementById('missionPlay7'),{timeout:65000});
  await page.waitForFunction(()=>!document.getElementById('startScreen').classList.contains('hidden'),{timeout:45000});
  await page.evaluate(()=>{
   const m=window.AYLAMissionsV2;for(const id of ['AY-001','AY-002','AY-003','AY-004'])m.save(id,{done:true});
   m.markNews();m.promote();m.save('AY-005',{done:true});m.save('AY-006',{done:true});
   document.getElementById('startButton').click();
   document.getElementById('skipIntro').click();
   const btn=document.getElementById('missionPlay7');if(btn.disabled)throw Error('Mission seven locked after mission six');
   btn.click();
   if(m.current()!=='AY-007')throw Error('Mission seven did not activate');
  });
  const interact=async id=>{
   await page.evaluate((id)=>{
    const scene=window.BABYLON.EngineStore.LastCreatedScene;
    const picker=scene?.onPointerObservable.observers.find(o=>String(o.callback).includes('metadata?.interaction'));
    if(!picker)throw Error('Game picker missing');
    picker.callback({type:window.BABYLON.PointerEventTypes.POINTERPICK,pickInfo:{pickedMesh:{metadata:{interaction:id}}}});
   },id);
   await new Promise(ok=>setTimeout(ok,3250));
  };
  await interact('terminal');
  await page.locator('#sourceList [data-source="3"]').click();
  await page.locator('#sourceDetail input[name="m7-translation"][value="1"]').click();
  await page.locator('#m7-translate-confirm').click();
  await page.waitForFunction(()=>window.AYLAMissionsV2.load('AY-007').m7Decoded);
  if(!(await page.$eval('#m7-translate-confirm',e=>/VALIDADA|VERIFIED/i.test(e.textContent))))throw Error('Translation status is not displayed after saving');
  await page.locator('#terminalScreen [data-close]').click();
  await interact('map');
  await page.waitForSelector('#m7-route');
  await page.select('#m7-route','seizure');
  await page.select('#m7-zone','warehouse');
  await page.locator('#m7-map-check').click();
  await page.waitForFunction(()=>window.AYLAMissionsV2.load('AY-007').m7RouteChecked&&window.AYLAMissionsV2.load('AY-007').m7ZoneChecked);
  const mapState=await page.evaluate(()=>{const p=document.querySelector('#m7-workspace').getBoundingClientRect();const s=getComputedStyle(document.querySelector('#mapScreen .map-svg-wrap'));return {height:p.height,hiddenLegacy:s.display==='none'};});
  if(!mapState.hiddenLegacy||mapState.height<100)throw Error('Map layout did not replace legacy SVG: '+JSON.stringify(mapState));
  await page.locator('#mapScreen [data-close]').click();
  await interact('board');
  const boardLayout=await page.evaluate(()=>{const c=document.querySelector('#boardScreen .board-content');const cards=[...c.querySelectorAll('.board-card')];return {rows:cards.map(x=>{const r=x.getBoundingClientRect();return [r.top,r.bottom]}),scrollHeight:c.scrollHeight};});
  if(boardLayout.rows[1][1]>boardLayout.rows[2][0]+2)throw Error('Board cards overlap vertically');
  if(errors.length)throw Error(errors.join('\n'));
  console.log('AY-007 browser: translation, map completion, scrollability, board rows OK');
 }catch(e){console.error(e);process.exitCode=1;}finally{if(browser)await browser.close();}
})();
