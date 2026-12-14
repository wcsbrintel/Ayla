/* Browser smoke test of the installed AYLA 6 / PEC MAN release. */
const puppeteer=require('puppeteer-core');
(async()=>{
 let browser;
 try{
  browser=await puppeteer.launch({
   headless:true,
   executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',
   args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
  });
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.stack||e.message));
  page.on('console',m=>{if(['error','warning','warn'].includes(m.type()))console.log('PAGE_'+m.type().toUpperCase(),m.text().slice(0,1100))});
  page.on('response',r=>{if(/arcade-machine\.glb/i.test(r.url()))console.log('ARCADE_FETCH',r.status(),r.url())});
  page.on('requestfailed',r=>{if(/arcade-machine\.glb/i.test(r.url()))console.log('ARCADE_REQUEST_FAILED',r.failure()?.errorText,r.url())});
  page.on('requestfailed',r=>{if(/mission6|pec-man|game.js|missions-v2/.test(r.url()))errors.push('ASSET '+r.url()+' '+r.failure()?.errorText)});
  await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:35000});
  await page.waitForFunction(()=>window.AYLAMissionSix&&window.AYLAMissionsV2&&window.AYLAPecMan&&document.querySelector('#missionPlay6'),{timeout:65000});
  await page.waitForFunction(()=>!document.getElementById('startScreen').classList.contains('hidden'),{timeout:45000});
  // The user-supplied cabinet must have loaded, and the original interaction
  // surface must remain available even after hiding the procedural meshes.
  await new Promise(resolve=>setTimeout(resolve,20000));
  const diagnostics=await page.evaluate(()=>{
    const s=window.BABYLON?.EngineStore?.LastCreatedScene;
    const root=s?.getTransformNodeByName('pec-man-original-glb-root');
    return {
      root:root?.name||null,rootChildren:root?.getChildren?.().map(x=>x.name).slice(0,24),
      arcadeMeshes:s?.meshes.filter(x=>/arcade-machine|pec-man/i.test(x.name)).map(x=>({name:x.name,enabled:x.isEnabled(true),parent:x.parent?.name,verts:x.getTotalVertices()})).slice(0,55),
      oldCabinet:s?.getMeshByName('pec-man-upper-housing')?.isEnabled(true),
      newRootMeta:s?.getTransformNodeByName('pec-man-arcade-cabinet')?.metadata,
      gltfPlugin:!!window.BABYLON?.SceneLoader?.ImportMeshAsync,
    };
  });
  console.log('ARCADE_DIAGNOSTICS',JSON.stringify(diagnostics));
  if(!diagnostics.root)throw Error('Original GLB cabinet never mounted');
  if(!diagnostics.arcadeMeshes.some(x=>/arcade-machine_body/i.test(x.name)&&x.enabled&&x.verts>0))throw Error('Original arcade body missing/invisible');
  if(diagnostics.arcadeMeshes.some(x=>x.name==='pec-man-arcade-display'&&x.enabled))throw Error('Old mirrored PEC MAN display still visible');
  if(diagnostics.arcadeMeshes.some(x=>x.name==='pec-man-marquee-display'&&x.enabled))throw Error('Old mirrored PEC MAN marquee still visible');
  if(!diagnostics.arcadeMeshes.some(x=>/arcade-machine_screen_glow_primitive/i.test(x.name)&&x.enabled))throw Error('Original arcade screen is not visible');
  if(!diagnostics.arcadeMeshes.some(x=>/arcade-machine_marquee_glow_primitive/i.test(x.name)&&x.enabled))throw Error('Original arcade marquee is not visible');

  const cabinet=await page.evaluate(()=>{
    const s=window.BABYLON.EngineStore.LastCreatedScene;
    const cabinet=s.getTransformNodeByName('pec-man-original-glb-root');
    const body=s.meshes.find(m=>/arcade-machine_body/i.test(m.name));
    const display=s.getMeshByName('pec-man-arcade-display');
    const old=s.getMeshByName('pec-man-upper-housing');
    const proxy=s.getMeshByName('interaction-target-pecman');
    const root=s.getTransformNodeByName('pec-man-arcade-cabinet');
    if(!cabinet||!body?.isEnabled(true)||body.getTotalVertices()<10)throw Error('New 3D arcade cabinet is not visible');
    if(display?.isEnabled(true))throw Error('Old PEC MAN display is still overlaid on new cabinet');
    if(s.getMeshByName('pec-man-marquee-display')?.isEnabled(true))throw Error('Mirrored legacy marquee is still visible');
    if(!s.meshes.some(m=>/arcade-machine_screen_glow_primitive/i.test(m.name)&&m.isEnabled(true)))throw Error('Original arcade screen was hidden');
    if(!s.meshes.some(m=>/arcade-machine_marquee_glow_primitive/i.test(m.name)&&m.isEnabled(true)))throw Error('Original arcade marquee was hidden');
    if(old?.isEnabled(true))throw Error('Old procedural cabinet still visible');
    if(!proxy?.isPickable||proxy.metadata?.interaction!=='pecman')throw Error('PEC MAN interaction lost');
    if(root?.metadata?.arcadeModel!=='assets/props/arcade-machine.glb')throw Error('GLB was not activated');
    return {bodyVertices:body.getTotalVertices(),originalScreen:true,originalMarquee:true,interactive:true};
  });
  console.log('ARCADE_MACHINE_GLB_VISIBLE',JSON.stringify(cabinet));
  const result=await page.evaluate(async()=>{
   const missions=window.AYLAMissionsV2;
   const six=window.AYLAMissionSix;
   const pec=window.AYLAPecMan;
   if(missions.unlocked('AY-006'))throw Error('Sixth mission should be locked at initial launch');
   if(document.getElementById('aftermathArchive').classList.contains('hidden')===false){
      // The level-up widget is rendered only when archive is opened.
   }
   for(const id of ['AY-001','AY-002','AY-003','AY-004'])missions.save(id,{done:true});
   if(!missions.aftermath().unlocked)throw Error('Level 2 eligibility missing after mission 4');
   missions.markNews();
   if(!missions.promote())throw Error('Promotion could not be saved');
   missions.save('AY-005',{done:true});
   if(!missions.unlocked('AY-006'))throw Error('AY-006 did not unlock after AY-005');
   document.getElementById('startButton').click();
   document.getElementById('skipIntro').click();
   if(document.getElementById('missionPlay6').disabled)throw Error('AY-006 mission archive button remains disabled');
   document.getElementById('missionPlay6').click();
   if(missions.current()!=='AY-006')throw Error('AY-006 was not activated');
   const old=missions.load('AY-006');
   if(old.m6StoryCaptured)throw Error('Story already captured');
   // Test the real clickable OSINT terminal / social-story capture, not merely
   // a direct save-state call. Scene pointer interactions invoke the same
   // handler as clicking a terminal in the 3D room.
   const scene=window.BABYLON.EngineStore.LastCreatedScene;
   if(!scene)throw Error('Babylon scene missing for AY-006');
   // Call the game's registered picker directly; Babylon's other internal
   // pointer observers require a full real DOM pointer event object.
   const picker=scene.onPointerObservable.observers.find(o=>String(o.callback).includes('metadata?.interaction'));
   if(!picker)throw Error('In-game pointer interaction handler is missing');
   picker.callback({type:window.BABYLON.PointerEventTypes.POINTERPICK,pickInfo:{pickedMesh:{metadata:{interaction:'terminal'}}}});
   await new Promise(resolve=>setTimeout(resolve,3300));
   const socialSource=document.querySelector('#sourceList [data-source="3"]');
   if(!socialSource)throw Error('Fourth OSINT source did not open');
   socialSource.click();
   const capture=document.getElementById('m6CaptureStory');
   if(!capture)throw Error('The screenshot capture button is missing');
   capture.click();
   if(!missions.load('AY-006').m6StoryCaptured)throw Error('Real UI story capture did not save');
   const terminalClose=document.querySelector('#terminalScreen [data-close]');
   if(!terminalClose)throw Error('Terminal close button missing');
   terminalClose.click();
   if(!six.storyAttachment('pt').includes('m6-report-attachment'))throw Error('Dossier lacks story attachment');
   if(!six.renderEvidence(3,'pt',missions.load('AY-006')).includes('disabled'))throw Error('Captured story did not lock action');
   if(six.copy('pt').sources.length!==4||six.copy('en').sources.length!==4||six.copy('es').sources.length!==4)throw Error('Incomplete localization');
   if(Math.abs(208/pec.ghostStepMs(1)-.30)>.01||pec.ghostStepMs(2)>=pec.ghostStepMs(1)||pec.ghostStepMs(5)>=pec.ghostStepMs(2)||pec.ghostStepMs(10)>=pec.ghostStepMs(5))throw Error('Ghost difficulty progression must start at 30% of old speed and rise with each phase');
   pec.open('pt',()=>pec.close());
   document.getElementById('pecManStart').click();
   if(!document.getElementById('pecManCurtain').classList.contains('hidden'))throw Error('PEC MAN did not start');
   const score=document.getElementById('pecManScore').textContent;
   document.getElementById('pecManExit').click();
   if(pec.isOpen())throw Error('PEC MAN did not return to Central');
   for(const url of ['assets/mission6-art.svg','assets/pecman-arcade.svg']){
    const r=await fetch(url);if(!r.ok)throw Error('Missing art: '+url);
   }
   return {mission:missions.current(),levels:missions.aftermath().level,storyCaptured:true,level1GhostStep:pec.ghostStepMs(1),level5GhostStep:pec.ghostStepMs(5),arcadeExited:true,score,artAssets:true};
  });
  if(errors.length){console.log('BROWSER_ERRORS',errors.slice(0,12));throw Error('Uncaught browser errors: '+errors.length);}
  console.log('AYLA_MISSION6_AND_PECMAN_SMOKE_PASS',JSON.stringify(result));
 }catch(e){console.error('AYLA_SMOKE_FAILURE',e.stack||e);process.exitCode=1;}
 finally{if(browser)await browser.close();}
})();
