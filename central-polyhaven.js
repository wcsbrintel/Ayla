/* AYLA Central — original CC0 Poly Haven set dressing, integrated into Babylon.js.
 * Preserves original workstations, interactions, camera, navigation and missions.
 * Asset importer: .github/workflows/import-central-polyhaven.yml
 */
(function(){
'use strict';
const BASE='assets/props/polyhaven/';
const desks=[
  {x:4.7,z:-3.3,w:3.5,d:1.7,id:'terminal'},
  {x:-8,z:-8.05,w:3.8,d:1.9,id:'report'},
  {x:5.4,z:4,w:3.4,d:1.8,id:'evidence'},
  {x:-6,z:5.6,w:3.5,d:1.7,id:'archive'}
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
  function box(name,w,h,d,x,y,z,mat,parent){
    const m=B.MeshBuilder.CreateBox('central-'+name,{width:w,height:h,depth:d},scene);
    m.position.set(x,y,z);m.material=mat;m.parent=parent||null;m.isPickable=false;
    return m;
  }
  function fallback(spec){
    const r=new B.TransformNode('central-preview-'+spec.id,scene);
    r.position.set(spec.x,spec.y,spec.z);
    const size=spec.max||.4;
    if(spec.type==='table'){
      box(spec.id+'-top',spec.w,.085,spec.d,0,.99,0,wood,r);
      for(const sx of [-1,1])for(const sz of [-1,1])
        box(spec.id+'-leg',.11,.91,.11,sx*(spec.w/2-.19),.48,sz*(spec.d/2-.19),wood,r);
    }else if(spec.type==='laptop'){
      box(spec.id+'-base',size,.055,size*.7,0,.04,0,ceramic,r);
      const screen=box(spec.id+'-lid',size,.32,.035,0,.22,size*.33,ceramic,r);
      screen.rotation.x=-.15;
      box(spec.id+'-display',size*.83,.225,.006,0,.23,size*.33-.024,dark,r);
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
      if(spec.onSuccess)spec.onSuccess(root);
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
  const tile=B.MeshBuilder.CreateGround('central-worn-tile-floor',{width:23.49,height:18.83,subdivisions:1},scene);
  tile.position.y=-.056;tile.isPickable=false;
  const tileMat=new B.PBRMaterial('central-worn-tile-polyhaven',scene);
  tileMat.albedoColor=new B.Color3(1,1,1);tileMat.roughness=.82;tileMat.metallic=0;
  const texBase='assets/textures/polyhaven/worn_tile_floor_';
  const diffuse=new B.Texture(texBase+'diffuse.jpg',scene,false,false,B.Texture.TRILINEAR_SAMPLINGMODE,
    ()=>{state.floor='original';},()=>{state.floor='fallback';tileMat.albedoTexture=null;tileMat.albedoColor=B.Color3.FromHexString('#6f665e');});
  diffuse.uScale=7;diffuse.vScale=6;tileMat.albedoTexture=diffuse;
  const normal=new B.Texture(texBase+'normal.jpg',scene,false,false);normal.uScale=7;normal.vScale=6;
  tileMat.bumpTexture=normal;tileMat.bumpTexture.level=.35;
  tile.material=tileMat;
  // Hide worktable replacements only after a full exact Poly Haven table loaded.
  const tasks=[];
  const allSceneNodes=()=>[...scene.transformNodes,...scene.meshes];
  for(const [i,d] of desks.entries()){
    const root=scene.getTransformNodeByName('f10-solid-walnut-desk-'+i);
    const old=allSceneNodes().filter(n=>n===root||n.parent===root);
    tasks.push(load({id:'table-'+i,slug:'WoodenTable_01',type:'table',
      x:d.x,y:0,z:d.z,w:d.w,d:d.d,h:1.12,onSuccess:()=>{if(root)root.setEnabled(false);}}));
  }
  // Keep the working secure-login terminal on the OSINT desk. The other
  // laptops are decorative and never intercept a functional screen click.
  const laptops=[
    {x:3.85,z:-3.25,id:'osint'}, {x:-8.4,z:-8.1,id:'report'},
    {x:5.0,z:4.0,id:'evidence'}, {x:-6.4,z:5.55,id:'archive'}
  ];
  laptops.forEach(p=>tasks.push(load({id:'laptop-'+p.id,slug:'classic_laptop',type:'laptop',
    x:p.x,y:1.13,z:p.z,max:.70,w:.76,h:.54,d:.63,onSuccess:()=>{
      if(p.id!=='osint')return;
      // Hide just the left terminal's legacy monitor; right secure display stays functional.
      const terminal=scene.transformNodes.find(n=>n.name==='desk'&&Math.abs(n.position.x-4.7)<.05&&Math.abs(n.position.z+3.3)<.05);
      for(const m of scene.meshes)if(m.parent===terminal&&['monitorCase','screen','stand','keyboard','screenGlyph'].includes(m.name)&&m.position.x<0)m.setEnabled(false);
    }})));
  // Exactly 2-3 distinct objects per table; the small cigarette collection counts as one set.
  const props=[
    [{slug:'potted_plant_02',type:'plant'},{slug:'seadogs_compass',type:'metal'},{slug:'desk_lamp_arm_01',type:'metal'}],
    [{slug:'potted_plant_04',type:'plant'},{slug:'portable_searchlight',type:'metal'},{slug:'lion_head',type:'metal'}],
    [{slug:'industrial_pipe_lamp',type:'metal'},{slug:'bronze_shark_statue',type:'metal'},{slug:'cigarette_case',type:'metal',group:'cigarettes'}],
    [{slug:'concrete_cat_statue',type:'metal'},{slug:'gothic_statue',type:'metal'},{slug:'potted_plant_02',type:'plant'}]
  ];
  desks.forEach((d,i)=>props[i].forEach((p,j)=>{
    const px=d.x+(j-1)*d.w*.29,pz=d.z+(j%2?.25:-.24);
    const max=p.type==='plant'?.37:.29;
    tasks.push(load({id:'desktop-'+i+'-'+j,slug:p.slug,type:p.type,
      x:px,y:1.13,z:pz,max,w:max,h:max*1.3,d:max}));
    if(p.group==='cigarettes'){
      tasks.push(load({id:'desktop-lighter',slug:'vintage_lighter',type:'metal',
        x:px+.28,y:1.13,z:pz,max:.12}));
      tasks.push(load({id:'desktop-pack',slug:'cigarette_pack',type:'metal',
        x:px-.25,y:1.13,z:pz,max:.16}));
    }
  }));
  const ground=[
    {slug:'metal_stool_03',x:6.45,z:-4.42,max:.56},
    {slug:'vintage_suitcase',x:-9.95,z:-7.45,max:.71},
    {slug:'rubber_boots',x:7.28,z:4.66,max:.55},
    {slug:'old_military_crate',x:-7.90,z:6.85,max:.67}
  ];
  ground.forEach((g,i)=>tasks.push(load({id:'ground-'+i,type:'metal',y:0,...g})));
  // Paintings and lights on real walls, not floating in the circulation space.
  const walls=[
    {slug:'dartboard',x:8.8,y:2.85,z:9.35,yaw:Math.PI,w:.68,h:.68,d:.12},
    {slug:'industrial_wall_lamp',x:-3.5,y:3.85,z:9.34,yaw:Math.PI,w:.52,h:.78,d:.25},
    {slug:'industrial_caged_sconce',x:8.5,y:3.95,z:-9.28,w:.52,h:.75,d:.26},
    {slug:'wall_clock',x:-8.8,y:4.0,z:-9.27,w:.72,h:.72,d:.15},
    {slug:'fancy_picture_frame_01',x:1.2,y:3.1,z:-9.27,w:.93,h:1.12,d:.16},
    {slug:'fancy_picture_frame_02',x:8.1,y:3.0,z:9.35,yaw:Math.PI,w:1.03,h:1.15,d:.16},
    {slug:'hanging_picture_frame_02',x:-2.8,y:2.8,z:-9.27,w:.85,h:1.0,d:.15}
  ];
  walls.forEach((p,i)=>tasks.push(load({id:'wall-'+i,type:'wall',max:.75,...p})));
  // Corner furnishing: near east-west corners, away from the entrance and existing desks.
  tasks.push(load({id:'coffee-cart',slug:'CoffeeCart_01',type:'cart',
    x:-10.55,y:0,z:1.6,w:1.15,h:1.4,d:.72}));
  tasks.push(load({id:'sofa',slug:'sofa_02',type:'sofa',
    x:-.3,y:0,z:7.4,w:2.3,h:1.12,d:1.0,yaw:Math.PI}));
  tasks.push(load({id:'plant-corner-west',slug:'potted_plant_01',type:'plant',
    x:-10.6,y:0,z:7.7,w:.86,h:1.55,d:.86,max:1.1}));
  tasks.push(load({id:'plant-corner-east',slug:'potted_plant_01',type:'plant',
    x:9.75,y:0,z:7.45,w:.86,h:1.55,d:.86,max:1.1}));
  obstacles.push(
    {x:-10.55,z:1.6,w:1.15,d:.72,tag:'central-coffee-cart'},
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
