/* AYLA 0.7.6 — cross-platform original avatars, clean retries and graphics diagnostics.
 * Models: Microsoft Rocketbox Avatar Library (MIT), via memoriesrohit/avatar-studio.
 * Local simplified meshes are NEVER displayed automatically; they are optional
 * for users who explicitly select compatibility mode. Multiple model sources
 * are attempted before reporting an original-model loading error.
 */
(function () {
  'use strict';
  const previous = window.AYLACharacterFactory;
  if (!previous || typeof previous.create !== 'function') return;
  const rev='2fd9ec82fbe1613d40ae38aadcca3f410725f740';
  // Prefer models stored with AYLA: same origin, no cross-site CDN dependency.
  const libraries=[
    new URL('assets/characters/', document.currentScript?.src || document.baseURI).href,
    'https://cdn.jsdelivr.net/gh/memoriesrohit/avatar-studio@'+rev+'/models/',
    'https://raw.githubusercontent.com/memoriesrohit/avatar-studio/'+rev+'/models/'
  ];
  // Track loading and GPU health without collecting or transmitting device data.
  const status=new Map(), graphics={fps:null,scale:null,webgl:null,contextLost:false};
  const configuredEngines=new WeakSet();
  const words={
    pt:{title:'Diagnóstico gráfico',loading:'Carregando',ready:'Modelo original',failed:'Falha no modelo',retry:'Tentar novamente',warn:'Não foi possível carregar todos os personagens originais. Abra a ajuda para consultar o diagnóstico.',quality:'Resolução adaptativa',context:'Contexto gráfico perdido'},
    en:{title:'Graphics diagnostics',loading:'Loading',ready:'Original model',failed:'Model unavailable',retry:'Retry',warn:'Not all original characters could load. Open Help for diagnostics.',quality:'Adaptive resolution',context:'Graphics context lost'},
    es:{title:'Diagnóstico gráfico',loading:'Cargando',ready:'Modelo original',failed:'Modelo no disponible',retry:'Reintentar',warn:'No se pudieron cargar todos los personajes originales. Abre Ayuda para consultar el diagnóstico.',quality:'Resolución adaptativa',context:'Contexto gráfico perdido'}
  };
  function labels(){return words[document.documentElement.lang]||words.en;}
  let panel=null, banner=null;
  function renderDiagnostics(){
    const w=labels(),help=document.querySelector('#helpScreen .help-card');
    if(help&&!panel){
      panel=document.createElement('section');
      panel.style.cssText='margin-top:16px;padding:12px;border:1px solid #66857e66;border-radius:8px;font-size:12px;line-height:1.5;overflow-wrap:anywhere';
      help.appendChild(panel);
    }
    if(panel){
      panel.replaceChildren();
      const title=document.createElement('strong');title.textContent=w.title;panel.appendChild(title);
      const summary=document.createElement('div');
      summary.textContent='WebGL '+(graphics.webgl??'—')+' · '+(graphics.fps??'—')+' FPS · '+w.quality+': '+(graphics.scale===null?'—':Math.round(100/graphics.scale)+'%')+(graphics.contextLost?' · '+w.context:'');
      panel.appendChild(summary);
      for(const [name,item] of status){
        const line=document.createElement('div');
        line.textContent=name+' — '+w[item.state]+(item.state==='loading'?' ('+item.attempt+')':'')+(item.state==='failed'&&item.error?' · '+item.error:'');
        panel.appendChild(line);
      }
      if([...status.values()].some(item=>item.state==='failed')||graphics.contextLost){
        const retry=document.createElement('button');retry.type='button';retry.className='icon-button';retry.textContent=w.retry;
        retry.addEventListener('click',()=>location.reload());panel.appendChild(retry);
      }
    }
    const hasFailure=[...status.values()].some(item=>item.state==='failed')||graphics.contextLost;
    if(hasFailure&&!banner&&document.body){
      banner=document.createElement('button');banner.type='button';
      banner.style.cssText='position:fixed;bottom:12px;left:12px;max-width:min(420px,calc(100vw - 24px));padding:9px 12px;z-index:1000;background:#142f30;color:#fff;border:1px solid #9aaf99;border-radius:6px;text-align:left;font:12px system-ui;cursor:pointer';
      banner.addEventListener('click',()=>{document.getElementById('helpScreen')?.classList.remove('hidden');renderDiagnostics();});
      document.body.appendChild(banner);
    }
    if(banner){banner.hidden=!hasFailure;banner.textContent=graphics.contextLost?w.context+' — '+w.title:w.warn;}
  }
  function setStatus(name,state,extra={}){status.set(name,{state,...extra});renderDiagnostics();}
  window.AYLAGraphicsDiagnostics={snapshot:()=>({graphics:{...graphics},characters:Object.fromEntries(status)}),render:renderDiagnostics};
  document.addEventListener('DOMContentLoaded',renderDiagnostics,{once:true});
  new MutationObserver(renderDiagnostics).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  function configureGraphics(scene){
    const engine=scene.getEngine();
    if(configuredEngines.has(engine))return;
    configuredEngines.add(engine);
    graphics.webgl=engine.webGLVersion??null;
    const base=Math.max(1,engine.getHardwareScalingLevel?.()||1);
    const ceiling=Math.max(base,1.65);
    let scale=base,frames=0,elapsed=0,slow=0,fast=0;
    engine.setHardwareScalingLevel?.(scale);
    graphics.scale=scale;
    engine.onContextLostObservable?.add(()=>{graphics.contextLost=true;renderDiagnostics();});
    engine.onContextRestoredObservable?.add(()=>{graphics.contextLost=false;renderDiagnostics();});
    scene.onAfterRenderObservable.add(()=>{
      if(document.hidden){frames=0;elapsed=0;slow=fast=0;return;}
      const dt=engine.getDeltaTime();
      if(!Number.isFinite(dt)||dt<=0)return;
      frames++;elapsed+=dt;
      if(elapsed<4000)return;
      const fps=frames*1000/elapsed;frames=0;elapsed=0;
      graphics.fps=Math.round(fps);
      // Wait for model loading before tuning; never change geometry, textures or animation.
      if([...status.values()].some(item=>item.state==='loading')){slow=fast=0;renderDiagnostics();return;}
      slow=fps<32?slow+1:0;fast=fps>52?fast+1:0;
      let next=scale;
      if(slow>=2){next=Math.min(ceiling,scale+.15);slow=0;}
      if(fast>=3){next=Math.max(base,scale-.15);fast=0;}
      if(next!==scale){scale=next;engine.setHardwareScalingLevel?.(scale);graphics.scale=scale;}
      renderDiagnostics();
    });
  }
  // Ignore the old automatic-fallback preference from the Windows fix.
  // Original realistic avatars now win unless the player explicitly opts out.
  const compatibilityKey='ayla-character-display-v2';
  let forceLocal=false;
  // Original realistic characters are fixed as the default; ignore older local-mode choices.
  forceLocal=false;
  window.AYLACharacterCompatibility={
    isEnabled:()=>forceLocal,
    setEnabled:(enabled)=>{
      forceLocal=!!enabled;
      try{window.localStorage.setItem(compatibilityKey,forceLocal?'local':'original');}catch(e){}
      window.location.reload();
    }
  };
  function disposeImport(result){
    try{for(const group of result?.animationGroups||[]){group.stop();group.dispose();}}
    catch(e){}
    for(const node of [...(result?.meshes||[]),...(result?.transformNodes||[])].reverse()){
      try{if(node&&!node.isDisposed?.())node.dispose(false,true);}catch(e){}
    }
    for(const skeleton of result?.skeletons||[]){try{skeleton.dispose();}catch(e){}}
  }
  async function tryImport(B,scene,rootUrl,asset){
    let expired=false,timer;
    const importTask=B.SceneLoader.ImportMeshAsync('',rootUrl,asset,scene);
    importTask.then(result=>{if(expired)disposeImport(result);},()=>{});
    try{
      return await Promise.race([
        importTask,
        new Promise((_,reject)=>{timer=setTimeout(()=>{expired=true;reject(new Error('Timed out loading '+asset));},30000);})
      ]);
    } finally {clearTimeout(timer);}
  }
  const outfits = new Set(['Outfit_original','Skin_original','Outfit_formal','Skin_formal',
    'Top_shirt','Skin_shirt','Top_tee','Skin_tee','Trousers','Shoes']);
  const showOriginal = new Set(['Outfit_original','Skin_original']);
  function create(B, scene, cfg) {
    configureGraphics(scene);
    const actor = previous.create(B,scene,cfg);
    const origAnimate = actor.animate;
    const origSeat = actor.setSeated;
    const origInteraction = actor.setInteraction;
    const origDialogue = actor.setDialogue;
    const origTalking = actor.setTalking;
    const legacyMeshes = actor.root.getChildMeshes(false);
    // The previous realistic characters are the product design. Never replace
    // them with simplified geometry unless the user has explicitly requested it.
    if(!forceLocal)legacyMeshes.forEach(m=>m.setEnabled(false));
    let ready=false,failed=false,active=null,current='Idle',seated=false,interaction='idle',talking=false;
    const stages=new Map();
    const normalizeClip=raw=>String(raw||'').split(/[|/]/).pop().trim()
      .replace(/(?:\.\d{3}|[_-]\d+)$/,'').toLowerCase()
      .replace(/[^a-z]/g,'');
    const aliases={
      run:['run','running','sprint'],
      idle:['idle','standing','stand','breathing'],
      walk:['walk','walking','locomotion','walkneutral','walkcycle'],
      talk:['talk','talking','speak','gestictalk'],
      confident:['confident','confidenttalk','talk'],
      think:['think','thinking','idle']
    };
    function clipFor(action){
      const names=aliases[normalizeClip(action)]||[normalizeClip(action)];
      for(const key of names){const exact=stages.get(key);if(exact)return exact;}
      for(const [key,group] of stages)if(names.some(n=>key.startsWith(n)||key.endsWith(n)))return group;
      return stages.get('idle')||stages.values().next().value||null;
    }
    actor.animationClips=()=>[...stages].map(([key,group])=>({key,name:group.name,tracks:group.targetedAnimations?.length||0}));
    actor.currentAnimation=()=>active?.name||null;
    const name = cfg.name || (cfg.isWinston ? 'Winston' : 'Ayla');
    const isWalkRunOnly=(name==='Ayla'&&cfg.asset==='jungle-explorer-rigged.glb') || ['businessman-rigged.glb','woman-rigged.glb','man-rigged.glb'].includes(cfg.asset);
    actor.visualVersion = '0.7';
    actor.characterType = 'rigged-textured';
    actor.isRiggedReady = ()=>ready;
    actor.supportsSeatedAnimation = ()=>ready&&[...stages.keys()].some(k=>/^sit(?:ting|ted)?(?:[ _-]|$)/i.test(k));
    actor.setInteraction = function (id) { interaction=id||'idle'; origInteraction?.(id); };
    actor.setCinematic = function (id) { interaction=id||'idle'; };
    actor.setSeated = function (value) { seated=!!value; origSeat?.(value); };
    actor.setDialogue = function (value) { talking=!!value; origDialogue?.(value); };
    actor.setTalking = function (value) { talking=!!value; origTalking?.(value); };
    // These GLBs already contain original Rocketbox Walk, Idle, Talk and Think
    // motion-capture clips. Drive those groups directly, with full weight.
    // The previous crossfade initialized Walk at weight zero; on some drivers
    // the target action remained effectively invisible, creating sliding actors.
    function play(action,speed=1){
      const group=clipFor(action);
      if(!group)return;
      if(active!==group || group.isPlaying===false || (isWalkRunOnly && current==='Idle' && action!=='Idle')){
        if(active && active!==group)active.stop();
        group.stop();
        group.reset();
        group.start(true,speed,group.from,group.to,false);
        if(group.setWeightForAllAnimatables)group.setWeightForAllAnimatables(1);
        active=group;
      }
      active.speedRatio=speed;
      current=action;
    }
    // The Jungle Explorer ships with Walk/Run but no authored Idle clip.
    // Build a relaxed standing pose by averaging the joint transforms across
    // an entire walking cycle. The mirrored gait cancels out: no frozen stride.
    function makeExplorerIdle(){
      const walk=stages.get('walk');
      if(!walk||!B.Animation||!B.AnimationGroup)return false;
      const tracks=walk.targetedAnimations||[];
      if(!tracks.length)return false;
      const slices=32,frames=[];
      const from=walk.from,to=walk.to;
      if(!Number.isFinite(from)||!Number.isFinite(to)||to<=from)return false;
      const sample=ta=>{
        const path=String(ta.animation?.targetProperty||'').split('.');
        let v=ta.target;
        for(const segment of path){v=v?.[segment];}
        if(typeof v==='number'&&Number.isFinite(v))return v;
        if(!v||typeof v.x!=='number'||typeof v.y!=='number')return null;
        if(typeof v.w==='number')return [v.x,v.y,v.z,v.w];
        if(typeof v.z==='number')return [v.x,v.y,v.z];
        return [v.x,v.y];
      };
      const totals=tracks.map(()=>({sum:null,ref:null,count:0}));
      walk.stop();walk.reset();
      walk.start(true,1,from,to,false);
      for(let i=0;i<slices;i++){
        const frame=from+(to-from)*(i+.5)/slices;
        frames.push(frame);
        walk.goToFrame(frame);
        for(let k=0;k<tracks.length;k++){
          const value=sample(tracks[k]),data=totals[k];
          if(value===null)continue;
          if(data.sum===null){
            data.sum=Array.isArray(value)?value.map(()=>0):0;
            data.ref=Array.isArray(value)?value.slice():value;
          }
          if(Array.isArray(value)!==Array.isArray(data.sum))continue;
          if(Array.isArray(value)){
            // Quaternions have equivalent q and -q signs. Keep them aligned
            // before averaging to prevent arm and leg rotation artifacts.
            const q=value.length===4;
            const dot=q?value.reduce((n,x,j)=>n+x*data.ref[j],0):1;
            const sign=dot<0?-1:1;
            for(let j=0;j<value.length;j++)data.sum[j]+=sign*value[j];
          }else data.sum+=value;
          data.count++;
        }
      }
      walk.stop();
      const idle=new B.AnimationGroup('Ayla-JungleExplorer-Idle',scene);
      let channels=0;
      for(let k=0;k<tracks.length;k++){
        const ta=tracks[k],item=totals[k],source=ta.animation;
        if(!item.count||!source||!source.targetProperty)continue;
        const avg=Array.isArray(item.sum)?item.sum.map(x=>x/item.count):item.sum/item.count;
        let value=avg;
        if(Array.isArray(avg)){
          if(avg.length===4){
            const norm=Math.hypot(...avg);
            if(norm<1e-7)continue;
            value=new B.Quaternion(...avg.map(x=>x/norm));
          }else if(avg.length===3)value=new B.Vector3(...avg);
          else if(avg.length===2)value=new B.Vector2(...avg);
          else continue;
        }
        const anim=new B.Animation('AylaIdle-'+k,source.targetProperty,source.framePerSecond||30,
          source.dataType,B.Animation.ANIMATIONLOOPMODE_CYCLE);
        anim.setKeys([{frame:0,value},{frame:1,value:value?.clone?value.clone():value}]);
        idle.addTargetedAnimation(anim,ta.target);
        channels++;
      }
      if(!channels){idle.dispose();return false;}
      stages.set('idle',idle);
      actor.hasNaturalIdle=true;
      return true;
    }
    // Correct the arm-forward rest stance on imported Walk/Run-only avatars.
    // The synthesized idle retains the gait's balanced legs, while upper arms
    // settle alongside the torso in world space instead of projecting forward.
    // Corrections run after the animation evaluator so the original walk clips
    // remain untouched and locomotion always takes precedence.
    function installRelaxedIdleArms(importResult){
      const nodes=importResult.transformNodes||[];
      const shoulders=[];
      for(const side of ['Left','Right']){
        const upper=nodes.find(n=>new RegExp('(?:^|[:_])'+side+'Arm
      if(stages.has('idle')){play('Idle');return;}
      // Fallback if a malformed asset prevents extracting the joint tracks.
      // Avoid the formerly used 15% phase, which left a wide walking stride.
      const walk=stages.get('walk');
      if(!walk)return;
      if(active)active.stop();
      walk.stop();walk.reset();
      walk.start(true,1,walk.from,walk.to,false);
      walk.goToFrame(walk.from+(walk.to-walk.from)*0.5);
      walk.pause();
      active=walk;
      current='Idle';
    }
    actor.animate=function(dt,moving,sprint,now){
      if(!ready){if(forceLocal)origAnimate(dt,moving,sprint,now);return;}
      let next='Idle';
      if(isWalkRunOnly){
        if(!moving){
          if(current!=='Idle')poseExplorerIdle();
          return;
        }
        play(sprint&&stages.has('run')?'Run':'Walk',sprint?1.0:1.0);
        return;
      }
      if(moving)next='Walk';
      else if(talking)next=cfg.isWinston?'Talk':'Confident';
      else if(seated&&actor.supportsSeatedAnimation())next=[...stages.keys()].find(k=>/^sit(?:ting|ted)?(?:[ _-]|$)/i.test(k))||'Idle';
      else if(interaction==='terminal'||interaction==='report'||interaction==='map'||interaction==='board')next='Think';
      else if(interaction==='winston')next='Talk';
      play(next,moving?(sprint?1.22:1.0):1.0);
    };
    function markFallback(err){
      if(failed)return;
      failed=true;
      ready=false;
      actor.characterType=forceLocal?'user-selected-local':'original-unavailable';
      if(forceLocal)legacyMeshes.forEach(m=>m.setEnabled(true));
      else legacyMeshes.forEach(m=>m.setEnabled(false));
      console.warn('[AYLA] Original realistic avatar could not load:',name,err);
      setStatus(name,'failed',{error:String(err)});
      document.dispatchEvent(new CustomEvent('ayla-character-failed',{detail:{name,error:String(err)}}));
    }
    async function load(){
      if(forceLocal){markFallback('Local compatibility mode selected');return;}
      if(!B.SceneLoader || !B.SceneLoader.ImportMeshAsync){markFallback('glTF loader unavailable');return;}
      const asset = cfg.asset || (cfg.isWinston?'leo_smart.glb':'priya_casual.glb');
      let lastError=null;
      const sources=isWalkRunOnly?[libraries[0],libraries[0]]:[libraries[0],libraries[0],...libraries.slice(1)];
      for(let i=0;i<sources.length;i++){
      const library=sources[i];
      setStatus(name,'loading',{attempt:i+1});
      if(i>0)await new Promise(resolve=>setTimeout(resolve,750));
      let imported=null, wrap=null;
      try {
        const importResult=await tryImport(B,scene,library,asset);
        imported=importResult;
        // Babylon loads the glTF hierarchy below a top-level __root__ mesh.
        // Attach the imported hierarchy, not individual mesh children, so skin
        // weights, bones and morph-target animations retain their relationships.
        wrap=new B.TransformNode(name+'-photoreal-container',scene);
        wrap.parent=actor.root;
        wrap.scaling.setAll(cfg.scale || (cfg.isWinston?1.04:1.00));
        wrap.rotation.y=Math.PI;
        const nodes=[...importResult.meshes,...(importResult.transformNodes||[])];
        const roots=nodes.filter(n=>!n.parent);
        roots.forEach(n=>{if(n!==wrap)n.parent=wrap;});
        // These files contain several complete wardrobe options. Only show
        // the model's original clothes, otherwise overlapping outfits render
        // as spiky body parts.
        function wardrobeLabel(node){
          const raw=String(node.name||'');
          const normalized=raw.replace(/_\d+$/,'');
          if(outfits.has(normalized))return normalized;
          const parent=String(node.parent?.name||'').replace(/_\d+$/,'');
          if(outfits.has(parent))return parent;
          return null;
        }
        const hiddenParents=nodes.filter(n=>{
          const label=wardrobeLabel(n);
          return label && !showOriginal.has(label);
        });
        hiddenParents.forEach(n=>n.setEnabled(false));
        importResult.meshes.forEach(m=>{
          if(m.isPickable!==undefined)m.isPickable=false;
          if(m.material){
            // Preserve glTF alpha-tested eyelashes/hair materials.
            // Body and clothes retain their original photographic albedo.
            const kind=(m.name+' '+(m.parent?.name||'')).toLowerCase();
            // Match the imported avatar's hair by mesh OR material name. A
            // clone prevents a shared material from recoloring eyebrows, skin
            // or the clothing. Keep alpha cutouts and original normal maps.
            const materialLabel=String(m.material.name||'').toLowerCase();
            const hairLabel=kind+' '+materialLabel;
            if(name==='Ayla' && /(^|[^a-z])(hair|haircap|hairstrands|hairfront|ponytail|bangs|fringe|scalp)([^a-z]|$)/i.test(hairLabel)
                && !/brow|lash|beard|mustache|skin|face|eye/.test(hairLabel)){
              const blond=m.material.clone('Ayla-blond-'+m.uniqueId);
              if(blond){
                if(blond.albedoColor)blond.albedoColor=B.Color3.FromHexString('#e6c17a');
                if(blond.baseColor)blond.baseColor=B.Color3.FromHexString('#e6c17a');
                if(blond.diffuseColor)blond.diffuseColor=B.Color3.FromHexString('#e6c17a');
                // Multiply the source texture toward a warm golden blond,
                // retaining its authored strands and alpha transparency.
                m.material=blond;
              }
            }
            if(name==='Winston' && /hair|brow/.test(kind) && m.material.albedoColor){
              m.material.albedoColor=B.Color3.FromHexString('#a1a3a0');
            }
            // Muted expedition attire: retain fabric albedo/normal textures and
            // tint *clothing only*, never skin or eyes.
            if(m.material.albedoColor && /outfit|top_shirt|top_tee|trouser|jacket|shirt/i.test(kind) && !/skin/i.test(kind)){
              const tint = name==='Ayla' ? '#a0a990' : name==='Winston' ? '#a8a99a' : /female/i.test(cfg.role||'') ? '#bdafa0' : '#a2a9ac';
              m.material.albedoColor=m.material.albedoColor.multiply(B.Color3.FromHexString(tint));
            }
          }
        });
        // Root-motion in donated avatar clips moves the mesh independently
        // of the game's collision capsule, producing start-of-walk "jumps".
        // Normalize root/hips horizontal translation to the clip's first key.
        for(const group of importResult.animationGroups||[]){
          for(const t of group.targetedAnimations||[]){
            const targetName=String(t.target?.name||'');
            const track=t.animation;
            if(!/root|hips|armature/i.test(targetName) || !/position/i.test(track?.targetProperty||''))continue;
            const keys=track.getKeys?.();
            if(!keys?.length || !keys[0].value || !('x' in keys[0].value))continue;
            const anchor=keys[0].value;
            for(const key of keys){
              if(key.value && 'x' in key.value){
                key.value=key.value.clone();key.value.x=anchor.x;key.value.z=anchor.z;
              }
            }
          }
        }
        for(const group of importResult.animationGroups||[]){
          group.stop();
          const label=String(group.name||'').replace(/^.*\|/,'').trim();
          const key=normalizeClip(label);
          if(key && !stages.has(key))stages.set(key,group);
        }
        if(!stages.has('idle')&&!isWalkRunOnly)throw new Error('Idle animation missing');
        if(!stages.has('walk')){
          console.warn('[AYLA] Walk clip not found for',name,'available clips:',actor.animationClips());
          throw new Error('Original walking animation is missing');
        }
        if(!(stages.get('walk').targetedAnimations||[]).length){
          throw new Error('Original walking animation has no tracks');
        }
        if(isWalkRunOnly){
          try{makeExplorerIdle();}
          catch(error){console.warn('[AYLA] Natural standing pose unavailable:',error);}
          poseExplorerIdle();
          installRelaxedIdleArms(importResult);
        }else play('Idle');
        // A successful HTTP request does not guarantee a drawable WebGL avatar.
        // Check that at least one textured mesh survived wardrobe filtering
        // and compiled its Babylon material before hiding the local model.
        const drawable=importResult.meshes.filter(m=>
          typeof m.getTotalVertices==='function' && m.getTotalVertices()>0 &&
          m.isVisible!==false && m.visibility!==0 &&
          (typeof m.isEnabled!=='function'||m.isEnabled(true))
        );
        if(!drawable.length)throw new Error('No visible meshes in imported character');
        await new Promise((resolve,reject)=>{
          const started=Date.now();
          function inspect(){
            if((typeof scene.isDisposed==='function' && scene.isDisposed()) || scene.isDisposed===true){reject(new Error('Scene disposed during character load'));return;}
            const prepared=drawable.every(m=>{
              try{return typeof m.isReady!=='function'||m.isReady(true);}
              catch(e){return false;}
            });
            if(prepared){resolve();return;}
            if(Date.now()-started>20000){reject(new Error('Character shaders not ready'));return;}
            requestAnimationFrame(inspect);
          }
          requestAnimationFrame(inspect);
        });
        // The rig and its shaders are ready; make the visibility swap atomically.
        ready=true;
        actor.riggedAsset=asset;
        if(isWalkRunOnly)actor.characterType='custom-rigged-walk-run';
        actor.characterType=isWalkRunOnly?'custom-rigged-walk-run':'rigged-textured';
        legacyMeshes.forEach(m=>m.setEnabled(false));
        setStatus(name,'ready',{asset,source:library});
        document.dispatchEvent(new CustomEvent('ayla-character-ready',{detail:{name,asset,source:library}}));
        return;
      } catch(e) {
        lastError=e;
        // A retry must not reuse clips belonging to a disposed skeleton.
        try{active?.stop();}catch(cleanupError){}
        active=null;stages.clear();current='Idle';
        try{
          disposeImport(imported);
          if(wrap&&!wrap.isDisposed?.())wrap.dispose(false,true);
        }catch(cleanupError){console.warn('[AYLA] Character cleanup:',cleanupError);}
        console.warn('[AYLA] Model source failed:',library,name,e);
      }
      }
      markFallback(lastError||new Error('Original avatar unavailable'));
    }
    actor.ready = load();
    return actor;
  }
  window.AYLACharacterFactory={...previous,create,version:'0.7.6',kind:'MIT-rigged-native-animation'};
})();,'i').test(n.name||''));
        const elbow=nodes.find(n=>new RegExp('(?:^|[:_])'+side+'ForeArm
      if(stages.has('idle')){play('Idle');return;}
      // Fallback if a malformed asset prevents extracting the joint tracks.
      // Avoid the formerly used 15% phase, which left a wide walking stride.
      const walk=stages.get('walk');
      if(!walk)return;
      if(active)active.stop();
      walk.stop();walk.reset();
      walk.start(true,1,walk.from,walk.to,false);
      walk.goToFrame(walk.from+(walk.to-walk.from)*0.5);
      walk.pause();
      active=walk;
      current='Idle';
    }
    actor.animate=function(dt,moving,sprint,now){
      if(!ready){if(forceLocal)origAnimate(dt,moving,sprint,now);return;}
      let next='Idle';
      if(isWalkRunOnly){
        if(!moving){
          if(current!=='Idle')poseExplorerIdle();
          return;
        }
        play(sprint&&stages.has('run')?'Run':'Walk',sprint?1.0:1.0);
        return;
      }
      if(moving)next='Walk';
      else if(talking)next=cfg.isWinston?'Talk':'Confident';
      else if(seated&&actor.supportsSeatedAnimation())next=[...stages.keys()].find(k=>/^sit(?:ting|ted)?(?:[ _-]|$)/i.test(k))||'Idle';
      else if(interaction==='terminal'||interaction==='report'||interaction==='map'||interaction==='board')next='Think';
      else if(interaction==='winston')next='Talk';
      play(next,moving?(sprint?1.22:1.0):1.0);
    };
    function markFallback(err){
      if(failed)return;
      failed=true;
      ready=false;
      actor.characterType=forceLocal?'user-selected-local':'original-unavailable';
      if(forceLocal)legacyMeshes.forEach(m=>m.setEnabled(true));
      else legacyMeshes.forEach(m=>m.setEnabled(false));
      console.warn('[AYLA] Original realistic avatar could not load:',name,err);
      setStatus(name,'failed',{error:String(err)});
      document.dispatchEvent(new CustomEvent('ayla-character-failed',{detail:{name,error:String(err)}}));
    }
    async function load(){
      if(forceLocal){markFallback('Local compatibility mode selected');return;}
      if(!B.SceneLoader || !B.SceneLoader.ImportMeshAsync){markFallback('glTF loader unavailable');return;}
      const asset = cfg.asset || (cfg.isWinston?'leo_smart.glb':'priya_casual.glb');
      let lastError=null;
      const sources=isWalkRunOnly?[libraries[0],libraries[0]]:[libraries[0],libraries[0],...libraries.slice(1)];
      for(let i=0;i<sources.length;i++){
      const library=sources[i];
      setStatus(name,'loading',{attempt:i+1});
      if(i>0)await new Promise(resolve=>setTimeout(resolve,750));
      let imported=null, wrap=null;
      try {
        const importResult=await tryImport(B,scene,library,asset);
        imported=importResult;
        // Babylon loads the glTF hierarchy below a top-level __root__ mesh.
        // Attach the imported hierarchy, not individual mesh children, so skin
        // weights, bones and morph-target animations retain their relationships.
        wrap=new B.TransformNode(name+'-photoreal-container',scene);
        wrap.parent=actor.root;
        wrap.scaling.setAll(cfg.scale || (cfg.isWinston?1.04:1.00));
        wrap.rotation.y=Math.PI;
        const nodes=[...importResult.meshes,...(importResult.transformNodes||[])];
        const roots=nodes.filter(n=>!n.parent);
        roots.forEach(n=>{if(n!==wrap)n.parent=wrap;});
        // These files contain several complete wardrobe options. Only show
        // the model's original clothes, otherwise overlapping outfits render
        // as spiky body parts.
        function wardrobeLabel(node){
          const raw=String(node.name||'');
          const normalized=raw.replace(/_\d+$/,'');
          if(outfits.has(normalized))return normalized;
          const parent=String(node.parent?.name||'').replace(/_\d+$/,'');
          if(outfits.has(parent))return parent;
          return null;
        }
        const hiddenParents=nodes.filter(n=>{
          const label=wardrobeLabel(n);
          return label && !showOriginal.has(label);
        });
        hiddenParents.forEach(n=>n.setEnabled(false));
        importResult.meshes.forEach(m=>{
          if(m.isPickable!==undefined)m.isPickable=false;
          if(m.material){
            // Preserve glTF alpha-tested eyelashes/hair materials.
            // Body and clothes retain their original photographic albedo.
            const kind=(m.name+' '+(m.parent?.name||'')).toLowerCase();
            // Match the imported avatar's hair by mesh OR material name. A
            // clone prevents a shared material from recoloring eyebrows, skin
            // or the clothing. Keep alpha cutouts and original normal maps.
            const materialLabel=String(m.material.name||'').toLowerCase();
            const hairLabel=kind+' '+materialLabel;
            if(name==='Ayla' && /(^|[^a-z])(hair|haircap|hairstrands|hairfront|ponytail|bangs|fringe|scalp)([^a-z]|$)/i.test(hairLabel)
                && !/brow|lash|beard|mustache|skin|face|eye/.test(hairLabel)){
              const blond=m.material.clone('Ayla-blond-'+m.uniqueId);
              if(blond){
                if(blond.albedoColor)blond.albedoColor=B.Color3.FromHexString('#e6c17a');
                if(blond.baseColor)blond.baseColor=B.Color3.FromHexString('#e6c17a');
                if(blond.diffuseColor)blond.diffuseColor=B.Color3.FromHexString('#e6c17a');
                // Multiply the source texture toward a warm golden blond,
                // retaining its authored strands and alpha transparency.
                m.material=blond;
              }
            }
            if(name==='Winston' && /hair|brow/.test(kind) && m.material.albedoColor){
              m.material.albedoColor=B.Color3.FromHexString('#a1a3a0');
            }
            // Muted expedition attire: retain fabric albedo/normal textures and
            // tint *clothing only*, never skin or eyes.
            if(m.material.albedoColor && /outfit|top_shirt|top_tee|trouser|jacket|shirt/i.test(kind) && !/skin/i.test(kind)){
              const tint = name==='Ayla' ? '#a0a990' : name==='Winston' ? '#a8a99a' : /female/i.test(cfg.role||'') ? '#bdafa0' : '#a2a9ac';
              m.material.albedoColor=m.material.albedoColor.multiply(B.Color3.FromHexString(tint));
            }
          }
        });
        // Root-motion in donated avatar clips moves the mesh independently
        // of the game's collision capsule, producing start-of-walk "jumps".
        // Normalize root/hips horizontal translation to the clip's first key.
        for(const group of importResult.animationGroups||[]){
          for(const t of group.targetedAnimations||[]){
            const targetName=String(t.target?.name||'');
            const track=t.animation;
            if(!/root|hips|armature/i.test(targetName) || !/position/i.test(track?.targetProperty||''))continue;
            const keys=track.getKeys?.();
            if(!keys?.length || !keys[0].value || !('x' in keys[0].value))continue;
            const anchor=keys[0].value;
            for(const key of keys){
              if(key.value && 'x' in key.value){
                key.value=key.value.clone();key.value.x=anchor.x;key.value.z=anchor.z;
              }
            }
          }
        }
        for(const group of importResult.animationGroups||[]){
          group.stop();
          const label=String(group.name||'').replace(/^.*\|/,'').trim();
          const key=normalizeClip(label);
          if(key && !stages.has(key))stages.set(key,group);
        }
        if(!stages.has('idle')&&!isWalkRunOnly)throw new Error('Idle animation missing');
        if(!stages.has('walk')){
          console.warn('[AYLA] Walk clip not found for',name,'available clips:',actor.animationClips());
          throw new Error('Original walking animation is missing');
        }
        if(!(stages.get('walk').targetedAnimations||[]).length){
          throw new Error('Original walking animation has no tracks');
        }
        if(isWalkRunOnly){
          try{makeExplorerIdle();}
          catch(error){console.warn('[AYLA] Natural standing pose unavailable:',error);}
          poseExplorerIdle();
        }else play('Idle');
        // A successful HTTP request does not guarantee a drawable WebGL avatar.
        // Check that at least one textured mesh survived wardrobe filtering
        // and compiled its Babylon material before hiding the local model.
        const drawable=importResult.meshes.filter(m=>
          typeof m.getTotalVertices==='function' && m.getTotalVertices()>0 &&
          m.isVisible!==false && m.visibility!==0 &&
          (typeof m.isEnabled!=='function'||m.isEnabled(true))
        );
        if(!drawable.length)throw new Error('No visible meshes in imported character');
        await new Promise((resolve,reject)=>{
          const started=Date.now();
          function inspect(){
            if((typeof scene.isDisposed==='function' && scene.isDisposed()) || scene.isDisposed===true){reject(new Error('Scene disposed during character load'));return;}
            const prepared=drawable.every(m=>{
              try{return typeof m.isReady!=='function'||m.isReady(true);}
              catch(e){return false;}
            });
            if(prepared){resolve();return;}
            if(Date.now()-started>20000){reject(new Error('Character shaders not ready'));return;}
            requestAnimationFrame(inspect);
          }
          requestAnimationFrame(inspect);
        });
        // The rig and its shaders are ready; make the visibility swap atomically.
        ready=true;
        actor.riggedAsset=asset;
        if(isWalkRunOnly)actor.characterType='custom-rigged-walk-run';
        actor.characterType=isWalkRunOnly?'custom-rigged-walk-run':'rigged-textured';
        legacyMeshes.forEach(m=>m.setEnabled(false));
        setStatus(name,'ready',{asset,source:library});
        document.dispatchEvent(new CustomEvent('ayla-character-ready',{detail:{name,asset,source:library}}));
        return;
      } catch(e) {
        lastError=e;
        // A retry must not reuse clips belonging to a disposed skeleton.
        try{active?.stop();}catch(cleanupError){}
        active=null;stages.clear();current='Idle';
        try{
          disposeImport(imported);
          if(wrap&&!wrap.isDisposed?.())wrap.dispose(false,true);
        }catch(cleanupError){console.warn('[AYLA] Character cleanup:',cleanupError);}
        console.warn('[AYLA] Model source failed:',library,name,e);
      }
      }
      markFallback(lastError||new Error('Original avatar unavailable'));
    }
    actor.ready = load();
    return actor;
  }
  window.AYLACharacterFactory={...previous,create,version:'0.7.6',kind:'MIT-rigged-native-animation'};
})();,'i').test(n.name||''));
        if(upper&&elbow&&upper.parent)shoulders.push({upper,elbow,sign:side==='Left'?-1:1});
      }
      actor.relaxedIdleArmCount=shoulders.length;
      if(!shoulders.length)return;
      const apply=()=>{
        if(!ready||current!=='Idle'||!isWalkRunOnly)return;
        for(const {upper,elbow,sign} of shoulders){
          if(!upper.rotationQuaternion||!upper.parent)continue;
          upper.computeWorldMatrix(true);elbow.computeWorldMatrix(true);
          const start=upper.getAbsolutePosition();
          const end=elbow.getAbsolutePosition();
          const direction=end.subtract(start);
          if(direction.lengthSquared()<1e-8)continue;
          direction.normalize();
          const desired=new B.Vector3(sign*.17,-.98,-.09).normalize();
          const dot=Math.max(-1,Math.min(1,B.Vector3.Dot(direction,desired)));
          const angle=Math.acos(dot);
          if(angle<.025)continue;
          const axis=B.Vector3.Cross(direction,desired);
          if(axis.lengthSquared()<1e-9)continue;
          axis.normalize();
          const inv=B.Matrix.Invert(upper.parent.getWorldMatrix());
          const localAxis=B.Vector3.TransformNormal(axis,inv).normalize();
          const correction=B.Quaternion.RotationAxis(localAxis,Math.min(angle,.95));
          upper.rotationQuaternion=correction.multiply(upper.rotationQuaternion).normalize();
          upper.computeWorldMatrix(true);
        }
      };
      if(scene.onAfterAnimationsObservable)scene.onAfterAnimationsObservable.add(apply);
      else scene.onBeforeRenderObservable.add(apply);
    }
    function poseExplorerIdle(){
      if(stages.has('idle')){play('Idle');return;}
      // Fallback if a malformed asset prevents extracting the joint tracks.
      // Avoid the formerly used 15% phase, which left a wide walking stride.
      const walk=stages.get('walk');
      if(!walk)return;
      if(active)active.stop();
      walk.stop();walk.reset();
      walk.start(true,1,walk.from,walk.to,false);
      walk.goToFrame(walk.from+(walk.to-walk.from)*0.5);
      walk.pause();
      active=walk;
      current='Idle';
    }
    actor.animate=function(dt,moving,sprint,now){
      if(!ready){if(forceLocal)origAnimate(dt,moving,sprint,now);return;}
      let next='Idle';
      if(isWalkRunOnly){
        if(!moving){
          if(current!=='Idle')poseExplorerIdle();
          return;
        }
        play(sprint&&stages.has('run')?'Run':'Walk',sprint?1.0:1.0);
        return;
      }
      if(moving)next='Walk';
      else if(talking)next=cfg.isWinston?'Talk':'Confident';
      else if(seated&&actor.supportsSeatedAnimation())next=[...stages.keys()].find(k=>/^sit(?:ting|ted)?(?:[ _-]|$)/i.test(k))||'Idle';
      else if(interaction==='terminal'||interaction==='report'||interaction==='map'||interaction==='board')next='Think';
      else if(interaction==='winston')next='Talk';
      play(next,moving?(sprint?1.22:1.0):1.0);
    };
    function markFallback(err){
      if(failed)return;
      failed=true;
      ready=false;
      actor.characterType=forceLocal?'user-selected-local':'original-unavailable';
      if(forceLocal)legacyMeshes.forEach(m=>m.setEnabled(true));
      else legacyMeshes.forEach(m=>m.setEnabled(false));
      console.warn('[AYLA] Original realistic avatar could not load:',name,err);
      setStatus(name,'failed',{error:String(err)});
      document.dispatchEvent(new CustomEvent('ayla-character-failed',{detail:{name,error:String(err)}}));
    }
    async function load(){
      if(forceLocal){markFallback('Local compatibility mode selected');return;}
      if(!B.SceneLoader || !B.SceneLoader.ImportMeshAsync){markFallback('glTF loader unavailable');return;}
      const asset = cfg.asset || (cfg.isWinston?'leo_smart.glb':'priya_casual.glb');
      let lastError=null;
      const sources=isWalkRunOnly?[libraries[0],libraries[0]]:[libraries[0],libraries[0],...libraries.slice(1)];
      for(let i=0;i<sources.length;i++){
      const library=sources[i];
      setStatus(name,'loading',{attempt:i+1});
      if(i>0)await new Promise(resolve=>setTimeout(resolve,750));
      let imported=null, wrap=null;
      try {
        const importResult=await tryImport(B,scene,library,asset);
        imported=importResult;
        // Babylon loads the glTF hierarchy below a top-level __root__ mesh.
        // Attach the imported hierarchy, not individual mesh children, so skin
        // weights, bones and morph-target animations retain their relationships.
        wrap=new B.TransformNode(name+'-photoreal-container',scene);
        wrap.parent=actor.root;
        wrap.scaling.setAll(cfg.scale || (cfg.isWinston?1.04:1.00));
        wrap.rotation.y=Math.PI;
        const nodes=[...importResult.meshes,...(importResult.transformNodes||[])];
        const roots=nodes.filter(n=>!n.parent);
        roots.forEach(n=>{if(n!==wrap)n.parent=wrap;});
        // These files contain several complete wardrobe options. Only show
        // the model's original clothes, otherwise overlapping outfits render
        // as spiky body parts.
        function wardrobeLabel(node){
          const raw=String(node.name||'');
          const normalized=raw.replace(/_\d+$/,'');
          if(outfits.has(normalized))return normalized;
          const parent=String(node.parent?.name||'').replace(/_\d+$/,'');
          if(outfits.has(parent))return parent;
          return null;
        }
        const hiddenParents=nodes.filter(n=>{
          const label=wardrobeLabel(n);
          return label && !showOriginal.has(label);
        });
        hiddenParents.forEach(n=>n.setEnabled(false));
        importResult.meshes.forEach(m=>{
          if(m.isPickable!==undefined)m.isPickable=false;
          if(m.material){
            // Preserve glTF alpha-tested eyelashes/hair materials.
            // Body and clothes retain their original photographic albedo.
            const kind=(m.name+' '+(m.parent?.name||'')).toLowerCase();
            // Match the imported avatar's hair by mesh OR material name. A
            // clone prevents a shared material from recoloring eyebrows, skin
            // or the clothing. Keep alpha cutouts and original normal maps.
            const materialLabel=String(m.material.name||'').toLowerCase();
            const hairLabel=kind+' '+materialLabel;
            if(name==='Ayla' && /(^|[^a-z])(hair|haircap|hairstrands|hairfront|ponytail|bangs|fringe|scalp)([^a-z]|$)/i.test(hairLabel)
                && !/brow|lash|beard|mustache|skin|face|eye/.test(hairLabel)){
              const blond=m.material.clone('Ayla-blond-'+m.uniqueId);
              if(blond){
                if(blond.albedoColor)blond.albedoColor=B.Color3.FromHexString('#e6c17a');
                if(blond.baseColor)blond.baseColor=B.Color3.FromHexString('#e6c17a');
                if(blond.diffuseColor)blond.diffuseColor=B.Color3.FromHexString('#e6c17a');
                // Multiply the source texture toward a warm golden blond,
                // retaining its authored strands and alpha transparency.
                m.material=blond;
              }
            }
            if(name==='Winston' && /hair|brow/.test(kind) && m.material.albedoColor){
              m.material.albedoColor=B.Color3.FromHexString('#a1a3a0');
            }
            // Muted expedition attire: retain fabric albedo/normal textures and
            // tint *clothing only*, never skin or eyes.
            if(m.material.albedoColor && /outfit|top_shirt|top_tee|trouser|jacket|shirt/i.test(kind) && !/skin/i.test(kind)){
              const tint = name==='Ayla' ? '#a0a990' : name==='Winston' ? '#a8a99a' : /female/i.test(cfg.role||'') ? '#bdafa0' : '#a2a9ac';
              m.material.albedoColor=m.material.albedoColor.multiply(B.Color3.FromHexString(tint));
            }
          }
        });
        // Root-motion in donated avatar clips moves the mesh independently
        // of the game's collision capsule, producing start-of-walk "jumps".
        // Normalize root/hips horizontal translation to the clip's first key.
        for(const group of importResult.animationGroups||[]){
          for(const t of group.targetedAnimations||[]){
            const targetName=String(t.target?.name||'');
            const track=t.animation;
            if(!/root|hips|armature/i.test(targetName) || !/position/i.test(track?.targetProperty||''))continue;
            const keys=track.getKeys?.();
            if(!keys?.length || !keys[0].value || !('x' in keys[0].value))continue;
            const anchor=keys[0].value;
            for(const key of keys){
              if(key.value && 'x' in key.value){
                key.value=key.value.clone();key.value.x=anchor.x;key.value.z=anchor.z;
              }
            }
          }
        }
        for(const group of importResult.animationGroups||[]){
          group.stop();
          const label=String(group.name||'').replace(/^.*\|/,'').trim();
          const key=normalizeClip(label);
          if(key && !stages.has(key))stages.set(key,group);
        }
        if(!stages.has('idle')&&!isWalkRunOnly)throw new Error('Idle animation missing');
        if(!stages.has('walk')){
          console.warn('[AYLA] Walk clip not found for',name,'available clips:',actor.animationClips());
          throw new Error('Original walking animation is missing');
        }
        if(!(stages.get('walk').targetedAnimations||[]).length){
          throw new Error('Original walking animation has no tracks');
        }
        if(isWalkRunOnly){
          try{makeExplorerIdle();}
          catch(error){console.warn('[AYLA] Natural standing pose unavailable:',error);}
          poseExplorerIdle();
        }else play('Idle');
        // A successful HTTP request does not guarantee a drawable WebGL avatar.
        // Check that at least one textured mesh survived wardrobe filtering
        // and compiled its Babylon material before hiding the local model.
        const drawable=importResult.meshes.filter(m=>
          typeof m.getTotalVertices==='function' && m.getTotalVertices()>0 &&
          m.isVisible!==false && m.visibility!==0 &&
          (typeof m.isEnabled!=='function'||m.isEnabled(true))
        );
        if(!drawable.length)throw new Error('No visible meshes in imported character');
        await new Promise((resolve,reject)=>{
          const started=Date.now();
          function inspect(){
            if((typeof scene.isDisposed==='function' && scene.isDisposed()) || scene.isDisposed===true){reject(new Error('Scene disposed during character load'));return;}
            const prepared=drawable.every(m=>{
              try{return typeof m.isReady!=='function'||m.isReady(true);}
              catch(e){return false;}
            });
            if(prepared){resolve();return;}
            if(Date.now()-started>20000){reject(new Error('Character shaders not ready'));return;}
            requestAnimationFrame(inspect);
          }
          requestAnimationFrame(inspect);
        });
        // The rig and its shaders are ready; make the visibility swap atomically.
        ready=true;
        actor.riggedAsset=asset;
        if(isWalkRunOnly)actor.characterType='custom-rigged-walk-run';
        actor.characterType=isWalkRunOnly?'custom-rigged-walk-run':'rigged-textured';
        legacyMeshes.forEach(m=>m.setEnabled(false));
        setStatus(name,'ready',{asset,source:library});
        document.dispatchEvent(new CustomEvent('ayla-character-ready',{detail:{name,asset,source:library}}));
        return;
      } catch(e) {
        lastError=e;
        // A retry must not reuse clips belonging to a disposed skeleton.
        try{active?.stop();}catch(cleanupError){}
        active=null;stages.clear();current='Idle';
        try{
          disposeImport(imported);
          if(wrap&&!wrap.isDisposed?.())wrap.dispose(false,true);
        }catch(cleanupError){console.warn('[AYLA] Character cleanup:',cleanupError);}
        console.warn('[AYLA] Model source failed:',library,name,e);
      }
      }
      markFallback(lastError||new Error('Original avatar unavailable'));
    }
    actor.ready = load();
    return actor;
  }
  window.AYLACharacterFactory={...previous,create,version:'0.7.6',kind:'MIT-rigged-native-animation'};
})();