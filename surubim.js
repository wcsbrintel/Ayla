/* Surubim, an animated silver tabby in the operations center. */
(function(){
  'use strict';

  function create(B,scene,subtitle){
    const root=new B.TransformNode('Surubim',scene);
    root.position.set(-8.25,-.052,1.8);
    root.rotation.y=-1.31;

    const shadowTexture=new B.DynamicTexture('surubim-shadow-texture',64,scene,true);
    const ctx=shadowTexture.getContext();
    const fade=ctx.createRadialGradient(32,32,3,32,32,32);
    fade.addColorStop(0,'rgba(9,7,6,.53)');
    fade.addColorStop(.55,'rgba(9,7,6,.27)');
    fade.addColorStop(1,'rgba(9,7,6,0)');
    ctx.fillStyle=fade;
    ctx.fillRect(0,0,64,64);
    shadowTexture.hasAlpha=true;
    shadowTexture.update();
    const shadowMaterial=new B.StandardMaterial('surubim-floor-shadow',scene);
    shadowMaterial.disableLighting=true;
    shadowMaterial.emissiveColor=B.Color3.White();
    shadowMaterial.diffuseTexture=shadowTexture;
    shadowMaterial.useAlphaFromDiffuseTexture=true;
    const shadow=B.MeshBuilder.CreateGround('surubim-shadow',{width:.83,height:.98},scene);
    shadow.parent=root;
    shadow.position.y=.004;
    shadow.material=shadowMaterial;
    shadow.isPickable=false;

    const visual=new B.TransformNode('surubim-visual',scene);
    const actions=new Map();
    let loaded=false;
    B.SceneLoader.ImportMeshAsync('', 'assets/characters/', 'surubim.glb?v=1', scene, undefined, '.glb')
      .then(result=>{
        const container=result.meshes[0];
        container.parent=visual;
        const head=result.transformNodes.find(node=>node.name==='Head');
        const tail=result.transformNodes.find(node=>node.name==='TailBase');
        if(head.getAbsolutePosition().z>tail.getAbsolutePosition().z)visual.rotation.y=Math.PI;
        visual.parent=root;
        visual.scaling.setAll(1.17);
        for(const mesh of result.meshes){
          if(mesh.getTotalVertices()===0)continue;
          mesh.name='surubim-coat';
          mesh.metadata={interaction:'surubim'};
          mesh.isPickable=true;
        }
        for(const clip of result.animationGroups){
          clip.start(true,clip.name==='Walk'?1.6:1);
          const weight=clip.name==='Idle'?1:0;
          clip.setWeightForAllAnimatables(weight);
          actions.set(clip.name,{clip,weight});
        }
        loaded=true;
      }).catch(error=>console.error('[AYLA] Surubim model could not load:',error));

    const sound=new Audio('assets/sound/surubim-meow.mp3');
    sound.preload='auto';
    sound.volume=.45;
    let time=0;
    let nextMeow=0;
    let speakingUntil=0;
    let approached=false;
    const radius=.28;
    const destinations=[
      {x:-4.95,z:2.6},{x:.1,z:4.4},{x:7.7,z:1.2},
      {x:3,z:-1.2},{x:-1.1,z:-4.5},{x:-7.9,z:-5.6},{x:-8.25,z:1.8}
    ];
    let route=[];
    let nextDestination=0;
    let rest=1.2;
    let blockedFor=0;


    function walk(dt,navigation,people){
      if(rest>0){
        rest-=dt;
        return 0;
      }
      if(!route.length){
        const goal=destinations[nextDestination];
        nextDestination=(nextDestination+1)%destinations.length;
        route=navigation.path(root.position,goal,null);
        if(!route.length){
          rest=.9;
          return 0;
        }
      }
      const point=route[0];
      const dx=point.x-root.position.x;
      const dz=point.z-root.position.z;
      const distance=Math.hypot(dx,dz);
      if(distance<.09){
        route.shift();
        if(!route.length)rest=1.35;
        return 0;
      }
      const heading=Math.atan2(-dx,-dz);
      const angle=heading-root.rotation.y;
      const turn=Math.atan2(Math.sin(angle),Math.cos(angle));
      root.rotation.y+=turn*Math.min(1,dt*8);
      const stride=Math.min(distance,.48*dt)*Math.max(0,Math.cos(turn));
      const motion=navigation.move(root.position,dx/distance*stride,dz/distance*stride,radius,people,null);
      root.position.x=motion.x;
      root.position.z=motion.z;
      blockedFor=motion.distance>.001?0:blockedFor+dt;
      if(blockedFor>1.1){
        route=[];
        blockedFor=0;
        rest=.65;
      }
      return motion.distance;
    }

    function animate(dt,name){
      const blend=Math.min(1,dt*11);
      for(const [action,state] of actions){
        const weight=state.weight+((action===name?1:0)-state.weight)*blend;
        state.weight=weight;
        state.clip.setWeightForAllAnimatables(weight);
      }
    }

    function meow(){
      if(!loaded||time<nextMeow)return;
      nextMeow=time+6;
      speakingUntil=time+2.1;
      subtitle.textContent='Surubim: Miau!';
      const clip=actions.get('Meow')?.clip;
      clip?.goToFrame(clip.from);
      sound.currentTime=0;
      sound.play().catch(()=>{});
    }

    function update(dt,player,active,navigation,people){
      if(!loaded)return;
      time+=dt;
      const distance=Math.hypot(player.x-root.position.x,player.z-root.position.z);
      if(active&&distance<2.8&&!approached&&time>=nextMeow){
        approached=true;
        meow();
      }
      if(distance>3.6)approached=false;
      if((!active||time>=speakingUntil)&&subtitle.textContent)subtitle.textContent='';
      const calling=active&&time<speakingUntil-.85;
      const moved=active&&!calling?walk(dt,navigation,people):0;
      animate(dt,calling?'Meow':moved>.001?'Walk':'Idle');
    }

    return {
      meow,
      update,
      collider:()=>loaded?{x:root.position.x,z:root.position.z,r:radius}:null
    };
  }

  window.AYLASurubim={create};
})();
