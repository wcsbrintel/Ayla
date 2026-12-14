/* AYLA — Poly Haven furnishing in the Central; original models are served locally.
 * Steel Frame Shelves 03 / 01 and Book Encyclopedia Set 01 (Poly Haven, CC0).
 * This module never changes the other AYLA repositories.
 */
(function(){
  'use strict';
  const base='assets/props/polyhaven/';
  const obstacles=[
    {x:10.65,z:-6.60,w:.92,d:2.70,tag:'polyhaven-shelf-03'},
    {x:10.65,z:-2.75,w:.92,d:2.15,tag:'polyhaven-shelf-01'}
  ];
  function install(B,scene){
    const wood=new B.PBRMaterial('ph-wood-fallback',scene);
    wood.albedoColor=B.Color3.FromHexString('#765a3e');wood.roughness=.83;
    const steel=new B.PBRMaterial('ph-steel-fallback',scene);
    steel.albedoColor=B.Color3.FromHexString('#292d2b');steel.metallic=.68;steel.roughness=.52;
    const drawer=new B.PBRMaterial('ph-drawer-fallback',scene);
    drawer.albedoColor=B.Color3.FromHexString('#624c39');drawer.roughness=.82;
    const bindings=['#543629','#65432f','#765339','#493023','#826149','#5e3d2c','#694631','#3e2c28']
      .map((hex,i)=>{const m=new B.PBRMaterial('ph-book-fallback-'+i,scene);
        m.albedoColor=B.Color3.FromHexString(hex);m.roughness=.9;return m;});
    const gold=new B.PBRMaterial('ph-book-gold',scene);
    gold.albedoColor=B.Color3.FromHexString('#b69a64');gold.metallic=.47;gold.roughness=.5;
    const state={shelf03:'loading',shelf01:'loading',encyclopedias:'loading'};
    window.AYLAPolyhavenFurnitureStatus=state;
    function box(name,w,h,d,x,y,z,material,parent){
      const m=B.MeshBuilder.CreateBox('ph-'+name,{width:w,height:h,depth:d},scene);
      m.parent=parent;m.position.set(x,y,z);m.material=material;m.isPickable=false;
      m.checkCollisions=false;return m;
    }
    function shelfPreview(id,x,z,wide,drawers){
      const root=new B.TransformNode('ph-preview-'+id,scene);
      root.position.set(x,0,z);root.rotation.y=Math.PI/2;
      const w=wide?2.34:1.68,h=wide?2.12:2.1,d=.48;
      for(const sx of [-1,1])for(const sz of [-1,1])
        box(id+'-upright',.048,h,.048,sx*(w/2-.035),h/2,sz*(d/2-.027),steel,root);
      for(let j=0;j<5;j++){
        const y=.12+j*(h-.21)/4;
        box(id+'-shelf-'+j,w-.06,.045,d-.04,0,y,0,wood,root);
      }
      if(drawers)for(let k=0;k<3;k++){
        const dx=(k-1)*(w-.17)/3;
        box(id+'-drawer-'+k,(w-.24)/3,.30,d-.035,dx,.34,0,drawer,root);
        box(id+'-handle-'+k,.13,.018,.045,dx,.34,-d/2-.018,gold,root);
      }
      return root;
    }
    function booksPreview(){
      const root=new B.TransformNode('ph-preview-encyclopedias',scene);
      root.position.set(10.72,1.095,-2.75);
      root.rotation.y=Math.PI/2;
      let x=-.265;
      for(let i=0;i<8;i++){
        const w=.064+(i%3)*.004,h=.305+(i%4)*.008;
        const cx=x+w/2;
        box('encyclopedia-'+i,w,h,.19,cx,h/2,0,bindings[i],root);
        box('encyclopedia-gilt-'+i,w*.74,.009,.194,cx,h*.77,-.002,gold,root);
        x+=w+.004;
      }
      return root;
    }
    const preview03=shelfPreview('03',10.65,-6.60,true,true);
    const preview01=shelfPreview('01',10.65,-2.75,false,false);
    const previewBooks=booksPreview();
    function bounds(meshes){
      const min=new B.Vector3(Infinity,Infinity,Infinity);
      const max=new B.Vector3(-Infinity,-Infinity,-Infinity);
      for(const mesh of meshes){
        mesh.computeWorldMatrix(true);
        const bb=mesh.getBoundingInfo().boundingBox;
        min.minimizeInPlace(bb.minimumWorld);max.maximizeInPlace(bb.maximumWorld);
      }
      return {min,max,dx:max.x-min.x,dy:max.y-min.y,dz:max.z-min.z};
    }
    async function load(slug,options,preview,key){
      let container=null,root=null;
      try{
        container=await B.SceneLoader.LoadAssetContainerAsync(
          base,slug+'.glb',scene,undefined,'.glb');
        const meshes=container.meshes.filter(m=>m.getTotalVertices?.()>0);
        if(!meshes.length)throw new Error('No renderable meshes in '+slug);
        root=new B.TransformNode('ph-original-'+slug,scene);
        const nodes=[...container.meshes,...container.transformNodes];
        const set=new Set(nodes);
        for(const n of nodes)if(!n.parent||!set.has(n.parent))n.parent=root;
        const initial=bounds(meshes);
        if(!Number.isFinite(initial.dy)||initial.dy<=0)throw new Error('Invalid model height');
        if(options.kind==='shelf'){
          root.scaling.setAll(options.height/initial.dy);
          // The long dimension faces along the east wall, leaving the walkway clear.
          root.rotation.y=initial.dx>=initial.dz?Math.PI/2:0;
        }else{
          const originalWidth=Math.max(initial.dx,initial.dz);
          root.scaling.setAll(.57/originalWidth);
          // Turn the book spines toward the room, not their page edges.
          root.rotation.y=(initial.dx>=initial.dz?Math.PI/2:0)+Math.PI;
        }
        const adjusted=bounds(meshes);
        const x=options.x-(adjusted.min.x+adjusted.max.x)/2;
        const z=options.z-(adjusted.min.z+adjusted.max.z)/2;
        root.position.set(x,options.bottomY-adjusted.min.y,z);
        container.addAllToScene();
        meshes.forEach(m=>{m.isPickable=false;m.checkCollisions=false;});
        preview.dispose(false,true);
        state[key]='original';
        console.info('[AYLA] Poly Haven original loaded:',slug);
        return true;
      }catch(error){
        try{container?.dispose();root?.dispose();}catch(e){}
        state[key]='preview';
        console.warn('[AYLA] Poly Haven model unavailable, preview retained:',slug,error);
        return false;
      }
    }
    // Load the exact models and replace simple previews only when fully ready.
    const loading=Promise.all([
      load('steel_frame_shelves_03',{kind:'shelf',height:2.12,x:10.65,z:-6.60,bottomY:0},preview03,'shelf03'),
      load('steel_frame_shelves_01',{kind:'shelf',height:2.10,x:10.65,z:-2.75,bottomY:0},preview01,'shelf01')
    ]).then(()=>load('book_encyclopedia_set_01',{
      kind:'books',x:10.72,z:-2.75,bottomY:1.095
    },previewBooks,'encyclopedias'));
    // Populate both steel shelves with real Poly Haven decorative book groups.
    // The preview uses colored book spines and is replaced after each GLB loads.
    const shelfBooks=[];
    const bookRows=[
      {z:-6.60,levels:[.14,.61,1.09,1.55],offsets:[-.62,0,.62]},
      {z:-2.75,levels:[.14,.61,1.09,1.55],offsets:[-.37,.37]}
    ];
    for(let shelf=0;shelf<bookRows.length;shelf++){
      const row=bookRows[shelf];
      for(let level=0;level<row.levels.length;level++){
        for(let k=0;k<row.offsets.length;k++){
          const x=10.59,z=row.z+row.offsets[k],bottomY=row.levels[level]+.045;
          const id='decorative-books-'+shelf+'-'+level+'-'+k;
          const preview=new B.TransformNode('ph-preview-'+id,scene);
          preview.position.set(x,bottomY,z);
          preview.rotation.y=Math.PI/2;
          for(let b=0;b<6;b++){
            const thickness=.052+(b%3)*.007;
            const height=.27+(b%4)*.013;
            box(id+'-'+b,thickness,height,.17,(b-2.5)*.058,height/2,0,
                bindings[(b+k+level)%bindings.length],preview);
          }
          shelfBooks.push(load('book_encyclopedia_set_01',
            {kind:'books',x,z,bottomY},preview,id));
        }
      }
    }
    const allLoading=Promise.all([loading,...shelfBooks]).then(()=>state);
    return {obstacles,loading:allLoading,state};
  }
  window.AYLAPolyhavenFurniture={install};
})();
