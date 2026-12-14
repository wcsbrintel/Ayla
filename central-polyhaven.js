/* AYLA Central — original CC0 Poly Haven set dressing, integrated into Babylon.js.
 * Preserves original workstations, interactions, camera, navigation and missions.
 * Asset importer: .github/workflows/import-central-polyhaven.yml
 */
(function(){
'use strict';
const BASE='assets/props/polyhaven/';
const desks=[
  {x:4.7,z:-3.3,w:3.5,d:1.7,id:'terminal'},
  {x:-7.3,z:-5.65,w:3.8,d:1.9,id:'report'},
  {x:5.4,z:4,w:3.4,d:1.8,id:'evidence'},
  {x:-6,z:5.3,w:3.5,d:1.7,id:'archive'}
];
function install(B,scene){
  const state={floor:'loading',models:{},loaded:0,failed:[],ready:false};
  window.AYLACentralDecorStatus=state;
  const obstacles=[];
  const material=(name,hex,metal=.04)=>{
    const m=new B.PBRMaterial('central-'+name,scene);
    m.albedoColor=B.Color3.FromHexString(hex);m.metallic=metal;m.roughness=.76;return m;
  };
  const wood=material('wood','#785940'),dark=material('iron','#353635',.65);
  const brass=material('brass','#a08753',.65),green=material('leaf','#426b46');
  const ceramic=material('ceramic','#77665e');
  const cloth=material('chess-cushion','#506655');
  function box(name,w,h,d,x,y,z,mat,parent){
    const m=B.MeshBuilder.CreateBox('central-'+name,{width:w,height:h,depth:d},scene);
    m.position.set(x,y,z);m.material=mat;m.parent=parent||null;m.isPickable=false;
    return m;
  }
  function fallback(spec){
    const r=new B.TransformNode('central-preview-'+spec.id,scene);
    r.position.set(spec.x,spec.y,spec.z);
    const size=spec.max||.4;
    if(spec.type==='table'||spec.type==='seating'){
      const height=spec.type==='seating'?.76:.99;
      box(spec.id+'-top',spec.w,.085,spec.d,0,height,0,wood,r);
      for(const sx of [-1,1])for(const sz of [-1,1])
        box(spec.id+'-leg',.11,height-.10,.11,sx*(spec.w/2-.19),(height-.10)/2,sz*(spec.d/2-.19),wood,r);
      if(spec.type==='seating')for(const dir of [-1,1]){
        box(spec.id+'-chair-seat',.48,.05,.45,dir*(spec.w*.5+.37),.47,0,wood,r);
        box(spec.id+'-chair-back',.48,.63,.07,dir*(spec.w*.5+.64),.70,0,wood,r);
      }
    }else if(spec.type==='laptop'){
      box(spec.id+'-base',size,.055,size*.7,0,.04,0,ceramic,r);
      const screen=box(spec.id+'-lid',size,.32,.035,0,.22,size*.33,ceramic,r);
      screen.rotation.x=-.15;
      box(spec.id+'-display',size*.83,.225,.006,0,.23,size*.33-.024,dark,r);
    }else if(spec.type==='chair'){
      box(spec.id+'-seat',.75,.085,.75,0,.47,0,wood,r);
      box(spec.id+'-back',.75,.65,.10,0,.82,.33,wood,r);
      for(const xx of [-.29,.29])for(const zz of [-.29,.29])
        box(spec.id+'-leg',.075,.46,.075,xx,.24,zz,dark,r);
    }else if(spec.type==='screen'){
      box(spec.id+'-surface',spec.w,Math.min(spec.h,2.3),.06,0,Math.min(spec.h,2.3)/2,0,ceramic,r);
    }else if(spec.type==='cushion'){
      box(spec.id+'-seat',.54,.12,.54,0,.085,0,cloth,r);
    }else if(spec.type==='sign'){
      box(spec.id+'-warning',.52,.62,.10,0,.36,0,brass,r);
    }else if(spec.type==='plant'){
      box(spec.id+'-pot',size*.55,size*.48,size*.55,0,size*.24,0,ceramic,r);
      for(let i=0;i<5;i++){
        const a=i*Math.PI*2/5;
        const leaf=B.MeshBuilder.CreateSphere('central-'+spec.id+'-leaf',{diameter:size*.44,segments:8},scene);
        leaf.scaling.set(.57,1.1,.45);leaf.position.set(Math.cos(a)*size*.28,size*.69,Math.sin(a)*size*.28);
        leaf.material=green;leaf.parent=r;leaf.isPickable=false;
      }
    }else if(spec.type==='wall'){
      box(spec.id+'-wall',size,.7,.055,0,0,0,brass,r);
      box(spec.id+'-art',size*.86,.58,.011,0,0,-.037,dark,r);
    }else if(spec.type==='sofa'){
      box(spec.id+'-seat',1.85,.35,.75,0,.39,0,wood,r);
      box(spec.id+'-back',1.85,.95,.23,0,.85,.31,wood,r);
      for(const sx of [-1,1])box(spec.id+'-arm',.20,.55,.78,sx*.83,.57,0,wood,r);
    }else if(spec.type==='cart'){
      box(spec.id+'-cart',1.15,.80,.61,0,.47,0,dark,r);
      box(spec.id+'-coffee',.37,.48,.34,-.22,1.12,0,brass,r);
      box(spec.id+'-carafe',.23,.27,.20,.25,1.01,0,ceramic,r);
    }else{
      box(spec.id+'-object',size,Math.max(size*.65,.14),size*.7,0,Math.max(size*.33,.07),0,spec.type==='metal'?brass:ceramic,r);
    }
    return r;
  }
  function bounds(meshes){
    let min=new B.Vector3(Infinity,Infinity,Infinity),max=new B.Vector3(-Infinity,-Infinity,-Infinity);
    for(const m of meshes){m.computeWorldMatrix(true);const b=m.getBoundingInfo().boundingBox;
      min=B.Vector3.Minimize(min,b.minimumWorld);max=B.Vector3.Maximize(max,b.maximumWorld);}
    return {min,max,dx:max.x-min.x,dy:max.y-min.y,dz:max.z-min.z};
  }
  function load(spec){
    const preview=fallback(spec);
    state.models[spec.id]='loading';
    return B.SceneLoader.LoadAssetContainerAsync(BASE,spec.slug+'.glb',scene,undefined,'.glb').then(c=>{
      const meshes=c.meshes.filter(m=>m.getTotalVertices?.()>0);
      if(!meshes.length){c.dispose();throw Error('Empty GLB '+spec.slug);}
      const root=new B.TransformNode('central-original-'+spec.id,scene);
      const nodes=[...c.meshes,...c.transformNodes],nodeSet=new Set(nodes);
      for(const n of nodes)if(!n.parent||!nodeSet.has(n.parent))n.parent=root;
      const before=bounds(meshes);
      if(!Number.isFinite(before.dy)||before.dy<=0){c.dispose();root.dispose();throw Error('Invalid bounds '+spec.slug);}
      // Scale to available 3D footprint, never stretch axes separately.
      const sx=(spec.w||spec.max||.5)/Math.max(before.dx,.001);
      const sy=(spec.h||spec.max||.5)/Math.max(before.dy,.001);
      const sz=(spec.d||spec.max||.5)/Math.max(before.dz,.001);
      let scale=Math.min(sx,sy,sz);
      if(spec.type==='table')scale=Math.min(sx,sz);
      if(spec.type==='wall')scale=Math.min(sx,sy,sz);
      if(spec.scaleFactor)scale*=spec.scaleFactor;
      if(!Number.isFinite(scale)||scale<=0){c.dispose();root.dispose();throw Error('Invalid scale');}
      root.scaling.setAll(scale);
      // WoodenTable_01 is a coffee table. Raise its vertical scale to the existing
      // 1.12 m workstation surface, keeping laptops and clickable screens aligned.
      if(spec.type==='table')root.scaling.y=(spec.h||1.12)/before.dy;
      root.rotation.y=spec.yaw||0;
      // Get transformed world-space extents (including rotation) before translating.
      const after=bounds(meshes);
      root.position.set(spec.x-(after.min.x+after.max.x)/2,
        spec.y-after.min.y,spec.z-(after.min.z+after.max.z)/2);
      c.addAllToScene();
      meshes.forEach(m=>{m.isPickable=false;m.checkCollisions=false;});
      preview.dispose(false,true);
      state.models[spec.id]='original';state.loaded++;
      if(spec.onSuccess)spec.onSuccess(root,c);
      return true;
    }).catch(e=>{
      state.models[spec.id]='fallback';state.failed.push(spec.slug);
      console.warn('[AYLA Central] Original unavailable; fallback retained',spec.slug,e);
      return false;
    });
  }
  // Replace the board floor built by v9 with the requested tile material.
  const oldFloor=scene.meshes.filter(m=>m.name==='v9-floor-board'||m.name==='v9-board-seam');
  for(const m of oldFloor)m.setEnabled(false);
  const tile=B.MeshBuilder.CreateGround('central-interior-tile-floor',{width:23.49,height:18.83,subdivisions:1},scene);
  tile.position.y=-.056;tile.isPickable=false;
  const tileMat=new B.PBRMaterial('central-interior-tiles-polyhaven',scene);
  tileMat.albedoColor=new B.Color3(1,1,1);tileMat.roughness=.82;tileMat.metallic=0;
  const texBase='assets/textures/polyhaven/interior_tiles_';
  const diffuse=new B.Texture(texBase+'diffuse.jpg',scene,false,false,B.Texture.TRILINEAR_SAMPLINGMODE,
    ()=>{state.floor='original';},()=>{state.floor='fallback';tileMat.albedoTexture=null;tileMat.albedoColor=B.Color3.FromHexString('#6f665e');});
  diffuse.uScale=7;diffuse.vScale=6;tileMat.albedoTexture=diffuse;
  const normal=new B.Texture(texBase+'normal.jpg',scene,false,false);normal.uScale=7;normal.vScale=6;
  tileMat.bumpTexture=normal;tileMat.bumpTexture.level=.35;
  tile.material=tileMat;
  // Poly Haven materials on the actual architectural meshes, not an image
  // painted over the scene. Keep each texture reusable with UV tiling.
  function texturedMaterial(name,slug,u,v){
    const m=new B.PBRMaterial('central-'+name,scene);
    m.metallic=0;m.roughness=.9;
    const base='assets/textures/polyhaven/'+slug+'_';
    const albedo=new B.Texture(base+'diffuse.jpg',scene,false,false);
    albedo.uScale=u;albedo.vScale=v;m.albedoTexture=albedo;
    const normal=new B.Texture(base+'normal.jpg',scene,false,false);
    normal.uScale=u;normal.vScale=v;normal.level=.18;m.bumpTexture=normal;
    return m;
  }
  const cedar=texturedMaterial('cedar-walls','japanese_cedar_planks',2.4,1.55);
  const brick=texturedMaterial('lower-red-brick','red_brick_floor',2.0,.8);
  const pine=texturedMaterial('coated-pine-trim','coated_pine',1.3,1.0);
  for(const m of scene.meshes){
    if(/^v9-(north-plaster|south-plaster-segment|south-plaster-lintel|west-plaster|east-plaster)$/.test(m.name))m.material=cedar;
    else if(/^v9-(wainscot|lower-panel)$/.test(m.name))m.material=brick;
    else if(/^v9-(wainscot-cap|mid-rail|ceiling-beam|crossbeam|north-pier|south-pier|east-pier|west-pier)$/.test(m.name))m.material=pine;
  }
  // Rebuild the working tables using the exact Poly Haven model.
  const tasks=[];
  // The legacy desk series uses named IDs, not numeric indices. Disable all
  // procedural tables and their trim before drawing the original Poly Haven ones.
  for(const n of [...scene.transformNodes])if(n.name.startsWith('f10-solid-walnut-desk-'))n.setEnabled(false);
  for(const m of scene.meshes)if(['deskTop','deskLeg','v9-desk-leather','v9-desk-edge','v9-desk-front'].includes(m.name))m.setEnabled(false);
  desks.forEach((d,i)=>tasks.push(load({id:'table-'+i,slug:'WoodenTable_01',type:'table',
    x:d.x,y:0,z:d.z,w:d.w,d:d.d,h:1.12})));
  // Remove superseded loose material on top of workstations, never wall displays,
  // documents used in missions, interaction anchors or the new Poly Haven objects.
  const legacySurfaceNames=new Set([
    'paperReport','fileBand','documents','evidenceBox','folders',
    'fieldcase','fieldcaseLid','fieldcaseLatch',
    'v9-document-stack','v9-folio','v9-phone-base','v9-dial',
    'v9-phone-handset','v9-binocular-tube','v9-binocular-bridge'
  ]);
  for(const m of scene.meshes)if(legacySurfaceNames.has(m.name))m.setEnabled(false);
  for(const n of [...scene.transformNodes])if(n.name==='v9-rotary-phone'||n.name==='v9-field-optics'||n.name.startsWith('f10-bankers-lamp-')||n.name==='v9-bankers-lamp')n.setEnabled(false);
  for(const m of scene.meshes)if(m.name.startsWith('v9-lamp-'))m.setEnabled(false);
  // Four workstations retain their E-interaction points. Hide their older
  // oversized monitor shells and keyboards to prevent geometry overlap.
  for(const m of scene.meshes)if(['monitorCase','screen','stand','keyboard','screenGlyph'].includes(m.name))m.setEnabled(false);
  // The secured screen stays active for pointer targeting, but no longer draws
  // an extra floating black panel behind the new laptop.
  const restricted=scene.getMeshByName('ayla-restricted-monitor-face');
  if(restricted){restricted.setEnabled(false);}

  // Relocate restricted access to the previously inactive evidence-desk laptop.
  // Other laptops remain decorative; the visual laptop and pick target are
  // explicitly linked to the same interaction on the evidence desk.
  const laptops=[
    {x:4.05,z:-3.40,id:'osint'}, {x:-7.5,z:-5.72,id:'report'},
    {x:5.55,z:4.08,id:'evidence'}, {x:-5.7,z:5.35,id:'archive'}
  ];
  laptops.forEach(p=>tasks.push(load({id:'laptop-'+p.id,slug:'classic_laptop',type:'laptop',
    x:p.x,y:1.13,z:p.z,max:.70,w:.76,h:.54,d:.63,
    onSuccess:root=>{if(p.id==='evidence')for(const m of root.getChildMeshes(false)){m.isPickable=true;m.metadata={...(m.metadata||{}),interaction:'restricted'};}}})));
  const restrictedTarget=box('restricted-laptop-click',.87,.61,.66,5.55,1.54,4.08,ceramic);
  restrictedTarget.visibility=.001;restrictedTarget.isPickable=true;
  restrictedTarget.metadata={interaction:'restricted'};
  // Exactly 2-3 distinct objects per table; the small cigarette collection counts as one set.
  const props=[
    [{slug:'potted_plant_02',type:'plant'},{slug:'seadogs_compass',type:'metal'},{slug:'desk_lamp_arm_01',type:'metal'}],
    [{slug:'potted_plant_04',type:'plant'},{slug:'portable_searchlight',type:'metal'},{slug:'lion_head',type:'metal'}],
    [{slug:'industrial_pipe_lamp',type:'metal'},{slug:'bronze_shark_statue',type:'metal'},{slug:'cigarette_case',type:'metal',group:'cigarettes'}],
    [{slug:'concrete_cat_statue',type:'metal'},{slug:'gothic_statue',type:'metal'},{slug:'potted_plant_02',type:'plant'}]
  ];
  // Separated desk zones: laptop in the left center; three small props
  // on right/back or along the opposite edge. No stochastic pileups.
  const zoneOffsets=[
    [[.98,-.40],[1.43,.27],[.60,.43]],
    [[-1.20,.36],[.98,.39],[1.35,-.37]],
    [[-1.12,-.39],[1.37,.44],[1.16,.34]],
    [[-1.24,.34],[.10,-.39],[1.24,.36]]
  ];
  desks.forEach((d,i)=>props[i].forEach((p,j)=>{
    const [dx,dz]=zoneOffsets[i][j],px=d.x+dx,pz=d.z+dz;
    const isArmLamp=p.slug==='desk_lamp_arm_01';
    const propX=isArmLamp?d.x+.60:px;
    const propZ=isArmLamp?d.z-.43:pz;
    const max=p.type==='plant'?.33:.27;
    tasks.push(load({id:'desktop-'+i+'-'+j,slug:p.slug,type:p.type,
      x:propX,y:1.13,z:propZ,max,w:max,h:max*1.25,d:max,
      scaleFactor:isArmLamp?3.2:1,yaw:isArmLamp?Math.PI:0}));
    if(p.group==='cigarettes'){
      tasks.push(load({id:'desktop-lighter',slug:'vintage_lighter',type:'metal',
        x:px+.22,y:1.13,z:pz-.24,max:.11}));
      tasks.push(load({id:'desktop-pack',slug:'cigarette_pack',type:'metal',
        x:px-.22,y:1.13,z:pz-.24,max:.13}));
    }
  }));
  const ground=[
    // One suitcase only; size is half of the previous fivefold model.
    // Keep the existing case model and size, rotate both embedded luggage pieces
    // 90 degrees and place them next to the DOSSIER table's lateral (west) edge.
    {slug:'vintage_suitcase',x:-10.22,z:-5.63,max:.71,scaleFactor:2.5,yaw:Math.PI/2},
    // One copy only: the GLB already contains both boots. Previous code
    // loaded this same model twice, producing the duplicate seen in the game.
    {slug:'rubber_boots',x:8.05,z:7.60,max:.55,scaleFactor:2},
    {slug:'old_military_crate',x:-7.90,z:6.85,max:.67,scaleFactor:3}
  ];
  ground.forEach((g,i)=>tasks.push(load({id:'ground-'+i,type:'metal',y:0,...g})));
  // Crates on the floor can have multiple meshes in a single GLB; no
  // looping over animated props or duplicate imports is performed.

  // Paintings and lights on real walls, not floating in the circulation space.
  const walls=[
    {slug:'dartboard',x:11.49,y:1.85,z:1.25,yaw:-Math.PI/2,w:.73,h:.73,d:.14},
    {slug:'industrial_wall_lamp',x:-3.5,y:3.85,z:9.34,yaw:Math.PI,w:.52,h:.78,d:.25},
    {slug:'industrial_caged_sconce',x:8.5,y:3.95,z:-9.28,w:.52,h:.75,d:.26},
    {slug:'wall_clock',x:-1.0,y:3.70,z:9.28,yaw:Math.PI,w:.72,h:.72,d:.15},
    {slug:'fancy_picture_frame_01',x:1.2,y:3.1,z:-9.27,w:.93,h:1.12,d:.16},
    {slug:'fancy_picture_frame_02',x:8.1,y:3.0,z:9.35,yaw:Math.PI,w:1.03,h:1.15,d:.16},
    {slug:'hanging_picture_frame_02',x:-2.8,y:2.8,z:-9.27,w:.85,h:1.0,d:.15}
  ];
  walls.forEach((p,i)=>tasks.push(load({id:'wall-'+i,type:'wall',max:.75,...p,
    onSuccess:(root)=>{if(p.slug==='dartboard')for(const mesh of root.getChildMeshes(false)){
      mesh.isPickable=true;mesh.metadata={...(mesh.metadata||{}),interaction:'darts'};
    }}
  })));
  // Hide the superseded procedural clock to avoid a duplicate on the wall.
  scene.getMeshByName('v9-antique-clock')?.setEnabled(false);
  // Reading tools on two separate workstations; laid horizontally on the desk.
  for(const [i,x,z] of [[0,-6.35,-5.48],[1,6.45,4.36]])
    tasks.push(load({id:'magnifier-'+i,slug:'magnifying_glass_01',type:'metal',x,y:1.13,z,w:.33,h:.095,d:.35,yaw:Math.PI/6}));
  // No pencil/pen container on TERMINAL; keep the three other desk-specific
  // stationery objects in their existing positions.
  const stationery=[
    {slug:'clipboard',x:-8.22,z:-5.40,w:.39,h:.045,d:.48},
    {slug:'office_notepads',x:4.65,z:4.44,w:.42,h:.07,d:.32},
    {slug:'binder_notebook',x:-6.66,z:5.60,w:.38,h:.085,d:.42}
  ];
  stationery.forEach((p,i)=>tasks.push(load({id:'office-stationery-'+i,
    type:'stationery',x:p.x,y:1.13,z:p.z,w:p.w,h:p.h,d:p.d,slug:p.slug})));

  tasks.push(load({id:'coffee-seating',slug:'outdoor_table_chair_set_01',type:'seating',
    x:-7.45,y:0,z:1.75,w:2.6,d:2.275,h:1.027}));
  // Refreshments belong on the small cafe tabletop, rather than on the floor.
  tasks.push(load({id:'cafe-thermos',slug:'plastic_thermos',type:'metal',
    x:-7.71,y:.84,z:1.72,w:.15,h:.33,d:.15}));
  tasks.push(load({id:'cafe-buns',slug:'hamburger_buns',type:'metal',
    x:-7.20,y:.84,z:1.74,w:.58,h:.24,d:.52}));
  // Archive desk, clear of its laptop and larger sculptures.
  tasks.push(load({id:'round-spectacles',slug:'round_spectacles',type:'stationery',
    x:-6.30,y:1.13,z:5.10,w:.20,h:.035,d:.13}));
  tasks.push(load({id:'chopin-boombox',slug:'boombox',type:'metal',
    x:-5.03,y:1.13,z:5.06,w:.42,h:.26,d:.22,
    onSuccess:root=>{for(const m of root.getChildMeshes(false)){
      m.metadata={...(m.metadata||{}),interaction:'boombox'};m.isPickable=true;
    }}}));
  // Invisible click zone works even while the GLB downloads.
  const radioPick=box('boombox-hit-target',.48,.28,.26,-5.03,1.30,5.06,ceramic);
  radioPick.visibility=.001;radioPick.isPickable=true;
  radioPick.metadata={interaction:'boombox'};
  // Tea and chess beside the arcade; nearby cushions remain separate from
  // the playable circulation and do not interfere with machine interaction.
  tasks.push(load({id:'chess-tea-table',slug:'chinese_tea_table',type:'seating',
    x:7.45,y:0,z:1.70,w:1.2,h:.55,d:1.06}));
  tasks.push(load({id:'chess-board',slug:'chess_set',type:'stationery',
    x:7.45,y:.55,z:1.70,w:.46,h:.12,d:.46,
    onSuccess:(root)=>{for(const mesh of root.getChildMeshes(false)){
      mesh.isPickable=true;mesh.metadata={...(mesh.metadata||{}),interaction:'chess'};
    }}}));
  const chessClick=box('chess-click-surface',.52,.025,.52,7.45,.69,1.70,ceramic);
  chessClick.visibility=.001;chessClick.isPickable=true;chessClick.metadata={interaction:'chess'};
  const dartsClick=box('dartboard-click-surface',.035,.76,.76,11.41,1.85,1.25,ceramic);
  dartsClick.visibility=.001;dartsClick.isPickable=true;dartsClick.metadata={interaction:'darts'};
  // Two authentic floor pillow sets, one on each side of the low chess table.
  // Each has a separate original GLB import; the western cushions retain
  // their original upholstery, while the eastern pair use fabric_pattern_07.
  const textile=new B.PBRMaterial('central-chess-fabric-pattern-07',scene);
  textile.albedoColor=B.Color3.FromHexString('#e7dfd3');
  textile.roughness=.95; textile.metallic=0;
  const textileTexture=new B.Texture('assets/textures/polyhaven/fabric_pattern_07_diffuse.jpg',
    scene,false,false,B.Texture.TRILINEAR_SAMPLINGMODE,
    ()=>console.info('[AYLA] Fabric pattern 07 on east chess pillows'),
    ()=>{textile.albedoTexture=null;console.warn('[AYLA] Fabric pattern 07 unavailable; pillow fallback color retained');});
  textileTexture.uScale=1.0;textileTexture.vScale=1.0;
  textile.albedoTexture=textileTexture;
  for(const [i,x,z] of [[0,6.48,1.70],[1,8.42,1.70]]){
    tasks.push(load({id:'chess-throw-pillows-'+i,slug:'throw_pillows_01',
      type:'cushion',x,y:0,z,w:.66,h:.25,d:.57,
      yaw:i===0?Math.PI/2:-Math.PI/2,
      onSuccess:(root,container)=>{
        if(i!==1)return;
        // Use a clone so only the eastern cushion set changes fabric.
        for(const mesh of container.meshes){
          if(mesh.getTotalVertices?.()>0){
            mesh.material=textile;
          }
        }
      }}));
  }
  // Eight ceiling pendants, separated from the structure and scaled to people.
  for(const [i,x,z] of [
    [0,-7.9,-5.25],[1,-2.65,-5.25],[2,2.55,-5.25],[3,7.65,-5.25],
    [4,-7.9,2.85],[5,-2.65,2.85],[6,2.55,2.85],[7,7.65,2.85]
  ])tasks.push(load({id:'ceiling-cage-'+i,slug:'caged_hanging_light',
    type:'metal',x,y:4.25,z,w:.42,h:.70,d:.42}));
  tasks.push(load({id:'fire-alarm',slug:'fire_alarm',type:'wall',
    x:-11.48,y:1.90,z:-3.35,yaw:Math.PI/2,w:.19,h:.27,d:.13}));
  // One lounge chair per workstation. These are non-interactive furniture,
  // aligned toward the corresponding laptop and kept outside desk footprints.
  const officeChairs=[
    {x:4.70,z:-1.95,yaw:Math.PI},
    // DOSSIER chair: move to the opposite (north) side while preserving its
    // current size, rotation, model and upholstery.
    {x:-7.3,z:-4.25,yaw:Math.PI},
    {x:5.4,z:5.65,yaw:Math.PI},
    {x:-6.0,z:6.75,yaw:Math.PI}
  ];
  officeChairs.forEach((p,i)=>tasks.push(load({id:'chair-'+i,
    slug:i===1?'mid_century_lounge_chair':'GreenChair_01',type:'chair',x:p.x,y:0,z:p.z,w:.78,h:1.03,d:.88,yaw:p.yaw})));
  tasks.push(load({id:'wet-floor-sign',slug:'WetFloorSign_01',type:'sign',
    x:8.55,y:0,z:6.91,w:.58,h:.76,d:.54}));
  // Corner furnishing: near east-west corners, away from the entrance and existing desks.
  tasks.push(load({id:'coffee-cart',slug:'CoffeeCart_01',type:'cart',
    x:-10.65,y:0,z:1.6,w:2.30,h:2.8,d:1.44,yaw:Math.PI/2,
    onSuccess:(root,container)=>{
      // The coffee-cart asset includes a hanging power lead which falls across
      // the walkway. Suppress its dangling plug/cable and place the connection
      // against the nearest wall instead.
      for(const mesh of container.meshes){
        if(/(?:power.?cord|power.?plug|electric.?plug|cable|wire|socket)/i.test(mesh.name||''))
          mesh.setEnabled(false);
      }
    }}));
  const coffeeOutlet=box('coffee-wall-outlet',.045,.19,.18,-11.54,.70,1.6,ceramic);
  const outletFace=box('coffee-outlet-face',.012,.135,.125,-11.505,.70,1.6,dark);
  const cordPath=[new B.Vector3(-11.30,.87,1.6),new B.Vector3(-11.42,.83,1.6),
                  new B.Vector3(-11.49,.70,1.6)];
  const cord=B.MeshBuilder.CreateTube('central-coffee-wall-cord',
    {path:cordPath,radius:.012,tessellation:8},scene);
  cord.material=dark;cord.isPickable=false;
  tasks.push(load({id:'sofa',slug:'sofa_02',type:'sofa',
    x:-.3,y:0,z:7.4,w:2.3,h:1.12,d:1.0,yaw:Math.PI}));
  tasks.push(load({id:'plant-corner-west',slug:'potted_plant_01',type:'plant',
    x:-10.6,y:0,z:7.7,w:.86,h:1.55,d:.86,max:1.1}));
  tasks.push(load({id:'plant-corner-east',slug:'potted_plant_01',type:'plant',
    x:9.75,y:0,z:7.45,w:.86,h:1.55,d:.86,max:1.1}));
  obstacles.push(
    {x:-10.65,z:1.6,w:1.44,d:2.30,tag:'central-coffee-cart'},
    {x:-10.22,z:-5.63,w:1.55,d:.92,tag:'central-dossier-suitcases'},
    {x:-7.45,z:1.75,w:2.6,d:2.275,tag:'central-coffee-seating'},
    {x:7.45,z:1.70,w:1.2,d:1.06,tag:'central-chess-table'},
    ...officeChairs.map((c,i)=>({x:c.x,z:c.z,w:.78,d:.88,tag:'central-chair-'+i})),
    {x:8.55,z:6.91,w:.58,d:.54,tag:'central-wet-floor-sign'},
    {x:-.3,z:7.4,w:2.3,d:1.05,tag:'central-sofa'},
    {x:-10.6,z:7.7,w:.86,d:.86,tag:'central-plant-west'},
    {x:9.75,z:7.45,w:.86,d:.86,tag:'central-plant-east'}
  );
  const loading=Promise.all(tasks).then(()=>{
    state.ready=true;
    console.info('[AYLA Central] models',state.loaded,'of',tasks.length,'floor',state.floor,
      'fallbacks',state.failed.length);
    return state;
  });
  return {state,obstacles,loading};
}
window.AYLACentralDecor={install};
})();
