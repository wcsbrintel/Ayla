/* Verify the playable Ayla loads the new rigged Jungle Explorer in the full scene. */
const puppeteer=require('puppeteer-core');
(async()=>{
 let browser;
 try{
  browser=await puppeteer.launch({headless:true,executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage();
  page.setDefaultTimeout(60000);
  const errors=[],assets=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.url().includes('jungle-explorer-rigged.glb'))assets.push({url:r.url(),status:r.status()});});
  await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:40000});
  await page.waitForFunction(()=>{
    const scene=window.BABYLON?.EngineStore?.LastCreatedScene;
    return scene && scene.getTransformNodeByName('Ayla-photoreal-container') &&
      scene.getTransformNodeByName('Ayla-photoreal-container').getChildMeshes(false).some(m=>m.getTotalVertices()>0);
  },{timeout:75000});
  await page.waitForFunction(()=>{
    const s=window.BABYLON?.EngineStore?.LastCreatedScene;
    return s && s.animationGroups.some(g=>/walk/i.test(g.name)) && s.animationGroups.some(g=>/run/i.test(g.name));
  },{timeout:50000});
  const out=await page.evaluate(()=>{
    const scene=window.BABYLON.EngineStore.LastCreatedScene;
    const wrap=scene.getTransformNodeByName('Ayla-photoreal-container');
    const ms=wrap.getChildMeshes(false).filter(m=>m.getTotalVertices()>0);
    const groups=scene.animationGroups.filter(g=>/walk|run/i.test(g.name)).map(g=>({name:g.name,tracks:g.targetedAnimations?.length||0}));
    return {meshes:ms.length,visible:ms.filter(m=>m.isEnabled(true)&&m.visibility!==0).length,groups,
       root:!!scene.getTransformNodeByName('Ayla-rig')};
  });
  if(!assets.some(x=>x.status===200))throw Error('New Jungle Explorer GLB did not load from project');
  if(!out.root||!out.visible||!out.groups.some(x=>/walk/i.test(x.name)&&x.tracks>0)||!out.groups.some(x=>/run/i.test(x.name)&&x.tracks>0))throw Error('Playable avatar not set up '+JSON.stringify(out));
  if(errors.length)throw Error('Page errors: '+errors.join('; '));
  console.log('Jungle Explorer playable avatar READY',JSON.stringify(out));
 }catch(e){console.error(e.stack);process.exitCode=1;}finally{if(browser)await browser.close();}
})();
