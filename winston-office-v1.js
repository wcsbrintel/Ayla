/* AYLA — Winston's office doorway and embedded original Sketchfab interior. */
(function () {
  'use strict';
  const MODEL_ID='d38398aa39cd44d9b8a36893dad8b928';
  const MODEL_PAGE='https://sketchfab.com/3d-models/boss-office-60s-'+MODEL_ID;
  const MODEL_EMBED='https://sketchfab.com/models/'+MODEL_ID+'/embed?autostart=1&ui_infos=0&ui_controls=1&ui_watermark=1&preload=1';
  let entrance=null;
  const $=id=>document.getElementById(id);
  function install(B,scene){
    const cx=4.95,wallZ=-9.30;
    const root=new B.TransformNode('winston-office-doorway',scene);
    function finish(name,hex,metallic=0,roughness=.73){
      const m=new B.PBRMaterial('winston-office-'+name,scene);
      m.albedoColor=B.Color3.FromHexString(hex);m.metallic=metallic;m.roughness=roughness;
      return m;
    }
    const wood=finish('door-walnut','#463126'),edge=finish('door-raised-panel','#624533');
    const deep=finish('frame-dark','#2b211c'),brass=finish('antique-brass','#b19969',.68,.43);
    const enamel=finish('nameplate-enamel','#202723',.16,.46);
    function box(name,w,h,d,x,y,z,material,parent=root){
      const mesh=B.MeshBuilder.CreateBox('winston-office-'+name,{width:w,height:h,depth:d},scene);
      mesh.position.set(x,y,z);mesh.material=material;mesh.parent=parent;return mesh;
    }
    // Structural opening is cut by vintage-v9.js before this door is installed.
    const left=cx-1.025,right=cx+1.025;
    box('left-jamb',.16,3.49,.28,left,1.70,wallZ+.055,deep);
    box('right-jamb',.16,3.49,.28,right,1.70,wallZ+.055,deep);
    box('top-jamb',2.27,.18,.32,cx,3.45,wallZ+.055,deep);
    box('left-casing',.085,3.44,.08,left-.11,1.70,wallZ+.23,edge);
    box('right-casing',.085,3.44,.08,right+.11,1.70,wallZ+.23,edge);
    box('top-casing',2.36,.085,.08,cx,3.49,wallZ+.23,edge);
    box('threshold',2.07,.045,.30,cx,.006,wallZ+.075,brass);
    const hinge=new B.TransformNode('winston-office-door-hinge',scene);
    hinge.parent=root;hinge.position.set(left+.082,0,wallZ+.135);
    const leaf=box('solid-door',1.86,3.22,.105,.93,1.66,.0,wood,hinge);
    for(const y of [.57,1.77,2.77]){
      box('panel-recess-'+y,1.48,y===1.77?.73:.53,.018,.93,y,.062,deep,hinge);
      box('panel-inlay-'+y,1.38,y===1.77?.64:.44,.015,.93,y,.075,edge,hinge);
    }
    for(const y of [.45,2.75]){
      const hingePlate=box('hinge-'+y,.065,.17,.03,.10,y,.10,brass,hinge);
      hingePlate.isPickable=false;
    }
    const knob=B.MeshBuilder.CreateSphere('winston-office-door-handle',{diameter:.115,segments:18},scene);
    knob.position.set(1.66,1.22,.147);knob.material=brass;knob.parent=hinge;
    const lock=box('keyhole-plate',.09,.18,.025,1.66,1.09,.09,brass,hinge);
    // Real text, baked on a texture fixed to the door, never a floating label.
    const tex=new B.DynamicTexture('winston-office-name-texture',{width:768,height:256},scene,true);
    const ctx=tex.getContext();
    ctx.fillStyle='#1c2723';ctx.fillRect(0,0,768,256);
    ctx.strokeStyle='#bfa879';ctx.lineWidth=9;ctx.strokeRect(9,9,750,238);
    ctx.fillStyle='#e9dfc4';ctx.font='bold 65px Georgia, serif';ctx.textAlign='center';
    ctx.fillText('C. Winston',384,110);
    ctx.fillStyle='#b8d6ad';ctx.font='48px Georgia, serif';ctx.fillText('Diretor',384,187);tex.update();
    // The visible side of the plaque is the plane's reverse face.
    // Mirror only its UVs to make the inscription read left-to-right from the hall.
    tex.uScale=-1;
    tex.uOffset=1;
    const plaque=B.MeshBuilder.CreatePlane('winston-office-nameplate',{width:1.34,height:.45},scene);
    plaque.position.set(.93,2.30,.104);plaque.parent=hinge;
    const signMat=new B.StandardMaterial('winston-office-sign-material',scene);
    signMat.diffuseTexture=tex;signMat.emissiveColor=new B.Color3(.17,.17,.13);
    signMat.backFaceCulling=false;plaque.material=signMat;
    for(const item of [leaf,plaque,knob,lock])item.metadata={interaction:'winstonOffice'};
    // Import the exact Poly Haven castle door while preserving the gameplay
    // pick target and doorway proportions. Keep the local door as a fallback.
    const doorAssets=B.SceneLoader.LoadAssetContainerAsync(
      'assets/props/polyhaven/','large_castle_door.glb',scene,undefined,'.glb'
    ).then(container=>{
      const meshes=container.meshes.filter(m=>m.getTotalVertices?.()>0);
      if(!meshes.length)throw new Error('Empty castle door model');
      const original=new B.TransformNode('winston-office-polyhaven-castle-door',scene);
      original.parent=root;
      const nodes=[...container.meshes,...container.transformNodes];
      const set=new Set(nodes);
      nodes.forEach(n=>{if(!n.parent||!set.has(n.parent))n.parent=original;});
      let min=new B.Vector3(Infinity,Infinity,Infinity),max=new B.Vector3(-Infinity,-Infinity,-Infinity);
      for(const mesh of meshes){mesh.computeWorldMatrix(true);const bb=mesh.getBoundingInfo().boundingBox;min=B.Vector3.Minimize(min,bb.minimumWorld);max=B.Vector3.Maximize(max,bb.maximumWorld);}
      const dims=max.subtract(min);
      if(!Number.isFinite(dims.y)||dims.y<.001)throw new Error('Invalid castle door dimensions');
      const fit=Math.min(1.89/Math.max(dims.x,.001),3.22/dims.y, .30/Math.max(dims.z,.001));
      original.scaling.setAll(fit);
      let lo=new B.Vector3(Infinity,Infinity,Infinity),hi=new B.Vector3(-Infinity,-Infinity,-Infinity);
      for(const mesh of meshes){mesh.computeWorldMatrix(true);const bb=mesh.getBoundingInfo().boundingBox;lo=B.Vector3.Minimize(lo,bb.minimumWorld);hi=B.Vector3.Maximize(hi,bb.maximumWorld);}
      original.position.set(cx-(lo.x+hi.x)/2,-lo.y,wallZ+.10-(lo.z+hi.z)/2);
      container.addAllToScene();
      meshes.forEach(m=>{m.isPickable=true;m.metadata={...(m.metadata||{}),interaction:'winstonOffice'};m.checkCollisions=false;});
      // The original plaque stays visible above the imported door.
      plaque.parent=root;
      plaque.position.set(cx,2.85,wallZ+.34);
      hinge.setEnabled(false);
      console.info('[AYLA] C. Winston castle door loaded');
    }).catch(error=>console.warn('[AYLA] Castle door unavailable; original remains:',error));
    window.AYLAWinstonDoorAsset=doorAssets;
    entrance={hinge,root};
    return {root,door:leaf,position:{x:cx,z:wallZ},obstacles:[]};
  }
  function copy(lang){
    return ({
      pt:{title:'ESCRITÓRIO DE C. WINSTON',subtitle:'Diretoria · Investigação e Inteligência',back:'VOLTAR À CENTRAL',loading:'Carregando o escritório tridimensional…',error:'Se a visualização não abrir, acesse o modelo original.',outside:'VER NO SKETCHFAB'},
      en:{title:"C. WINSTON'S OFFICE",subtitle:'Director · Investigation and Intelligence',back:'BACK TO OPERATIONS CENTER',loading:'Loading the three-dimensional office…',error:'If the viewer does not load, open the original model.',outside:'VIEW ON SKETCHFAB'},
      es:{title:'DESPACHO DE C. WINSTON',subtitle:'Dirección · Investigación e Inteligencia',back:'VOLVER AL CENTRO',loading:'Cargando el despacho tridimensional…',error:'Si el visor no se abre, abre el modelo original.',outside:'VER EN SKETCHFAB'}
    })[lang]||({title:'ESCRITÓRIO DE C. WINSTON',subtitle:'Diretoria · Investigação e Inteligência',back:'VOLTAR À CENTRAL',loading:'Carregando o escritório tridimensional…',error:'Se a visualização não abrir, acesse o modelo original.',outside:'VER NO SKETCHFAB'});
  }
  function open(lang){
    const el=$('winstonOfficeScreen'),viewer=$('winstonOfficeViewer');if(!el||!viewer)return;
    const c=copy(lang);
    $('winstonOfficeTitle').textContent=c.title;
    $('winstonOfficeSubtitle').textContent=c.subtitle;
    $('winstonOfficeBack').textContent='← '+c.back;
    $('winstonOfficeLoading').textContent=c.loading;
    $('winstonOfficeOriginal').textContent=c.outside;
    $('winstonOfficeOriginal').href=MODEL_PAGE;
    const fallback=$('winstonOfficeFallback');
    if(fallback)fallback.textContent=c.error;
    $('winstonOfficeLoading').classList.remove('hidden');
    viewer.onload=()=>$('winstonOfficeLoading').classList.add('hidden');
    viewer.src=MODEL_EMBED;
    entrance?.hinge&&(entrance.hinge.rotation.y=-.25);
  }
  function close(){
    const viewer=$('winstonOfficeViewer');if(viewer){viewer.onload=null;viewer.removeAttribute('src');}
    entrance?.hinge&&(entrance.hinge.rotation.y=0);
  }
  window.AYLAWinstonOffice={install,open,close};
})();