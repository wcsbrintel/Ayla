/* Surubim, an animated silver tabby in the operations center. */
(function(){
  'use strict';

  function create(B,scene,subtitle){
    const root=new B.TransformNode('Surubim',scene);
    root.position.set(-5.2,-.052,.7);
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
    // Independently pose the rig's actual Head node after the glTF Idle,
    // Walk and Meow animation groups have been evaluated by Babylon.
    let headNode=null;
    let lastAppliedHeadRotation=null;
    let originalAnimatedHeadRotation=null;
    let headYaw=0;
    let headPitch=0;
    let desiredYaw=0;
    let desiredPitch=0;
    let gazePhase=0;
    let gazePhaseElapsed=0;
    const gazeCycle=[
      {yaw:0,seconds:1.8},
      {yaw:-.46,seconds:1.65},
      {yaw:0,seconds:1.15},
      {yaw:.43,seconds:1.9},
      {yaw:0,seconds:1.5},
      {yaw:-.23,seconds:1.0},
      {yaw:0,seconds:1.55},
      {yaw:.26,seconds:1.1}
    ];
    const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
    const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
    function updateGaze(dt,player,active,walking,calling){
      gazePhaseElapsed+=dt;
      if(gazePhaseElapsed>=gazeCycle[gazePhase].seconds){
        gazePhaseElapsed=0;
        gazePhase=(gazePhase+1)%gazeCycle.length;
      }
      const phase=gazeCycle[gazePhase];
      desiredYaw=phase.yaw;
      desiredPitch=.035*Math.sin(time*1.2);
      const dx=player.x-root.position.x,dz=player.z-root.position.z;
      const distance=Math.hypot(dx,dz);
      if(active&&distance<3.6&&!walking&&gazePhase%3!==1){
        const toPlayer=Math.atan2(-dx,-dz);
        const angle=wrapAngle(toPlayer-root.rotation.y);
        // Never twist the neck to look at somebody directly behind the cat.
        if(Math.abs(angle)<1.25){
          desiredYaw=clamp(angle,-.56,.56);
          desiredPitch=-.025;
        }
      }
      // Look forward and stabilize the gaze while walking; listen/look toward
      // the player during a meow without interrupting the jaw animation.
      if(walking){
        // Alternate looking forward, left and right while walking.
        // This overrides persistent turn poses from the glTF Walk animation.
        desiredYaw=.27*Math.sin(time*.88);
        desiredPitch=.012*Math.sin(time*.9);
      }
      if(calling&&active&&distance<3.6){
        const angle=wrapAngle(Math.atan2(-dx,-dz)-root.rotation.y);
        desiredYaw=Math.abs(angle)<1.35?clamp(angle,-.48,.48):0;
        desiredPitch=-.04;
      }
      const smoothing=1-Math.exp(-Math.min(dt,.07)*(walking?6.8:3.5));
      headYaw+=(desiredYaw-headYaw)*smoothing;
      headPitch+=(desiredPitch-headPitch)*smoothing;
    }
    const applyHeadGaze=()=>{
      if(!headNode||!loaded)return;
      const animated=headNode.rotationQuaternion;
      if(!animated)return;
      // A paused animation may leave our previous pose in the property.
      // Use the last unmodified clip pose in that case to avoid cumulative turns.
      let base=animated.clone();
      if(lastAppliedHeadRotation&&originalAnimatedHeadRotation&&
         Math.abs(B.Quaternion.Dot(animated,lastAppliedHeadRotation))>.9999999){
        base=originalAnimatedHeadRotation.clone();
      }else{
        originalAnimatedHeadRotation=base.clone();
      }
      // A rigged glTF bone does not necessarily have its local Y axis pointing
      // upward. Compute world-up in the parent coordinate system for real yaw.
      headNode.parent.computeWorldMatrix(true);
      const inverse=B.Matrix.Invert(headNode.parent.getWorldMatrix());
      const up=B.Vector3.TransformNormal(B.Axis.Y,inverse).normalize();
      const worldRight=new B.Vector3(Math.cos(root.rotation.y),0,-Math.sin(root.rotation.y));
      const right=B.Vector3.TransformNormal(worldRight,inverse).normalize();
      const yaw=B.Quaternion.RotationAxis(up,headYaw);
      const pitch=B.Quaternion.RotationAxis(right,headPitch);
      headNode.rotationQuaternion=yaw.multiply(pitch).multiply(base).normalize();
      lastAppliedHeadRotation=headNode.rotationQuaternion.clone();
    };
    // Apply after animation sampling, but before rendering. Some Babylon
    // versions do not expose onAfterAnimationsObservable reliably.
    if(scene.onAfterAnimationsObservable)scene.onAfterAnimationsObservable.add(applyHeadGaze);
    else scene.onBeforeRenderObservable.add(applyHeadGaze);
    // Read-only diagnostics for in-browser checking of the neck motion.
    window.AYLASurubimHeadStatus=()=>({loaded,hasHead:!!headNode,
      yawRadians:headYaw,pitchRadians:headPitch,lookTargetRadians:desiredYaw,
      phase:gazePhase});
    B.SceneLoader.ImportMeshAsync('', 'assets/characters/', 'surubim.glb?v=1', scene, undefined, '.glb')
      .then(result=>{
        const container=result.meshes[0];
        container.parent=visual;
        const head=result.transformNodes.find(node=>/(?:^|[|:_])head(?:\.\d+)?$/i.test(node.name)) ||
          result.transformNodes.find(node=>/head/i.test(node.name) && !/headend|headtip/i.test(node.name));
        const tail=result.transformNodes.find(node=>/tailbase/i.test(node.name));
        if(!head)console.warn('[AYLA] Surubim head rig not found:',result.transformNodes.map(n=>n.name));
        if(head&&tail&&head.getAbsolutePosition().z>tail.getAbsolutePosition().z)visual.rotation.y=Math.PI;
        headNode=head||null;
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
      {x:-4.0,z:.65},{x:-1.0,z:3.45},{x:3.2,z:2.0},
      {x:7.7,z:-1.5},{x:2.9,z:-1.15},{x:-2.3,z:-2.65},{x:-7.2,z:.05}
    ];
    let route=[];
    let nextDestination=0;
    let rest=1.2;
    let blockedFor=0;
    let destinationFailures=0;
    let sitUntil=0;
    let sitting=false;


    function walk(dt,navigation,people){
      if(rest>0){
        rest-=dt;
        return 0;
      }
      if(!route.length){
        const goal=destinations[nextDestination];
        nextDestination=(nextDestination+1)%destinations.length;
        // Do not keep retrying a target inside furniture. Skip unreachable
        // stops and allow the cat to choose another clear corridor.
        if(navigation.blocked(goal.x,goal.z,radius,null,null)){
          destinationFailures++;
          rest=.18;
          return 0;
        }
        route=navigation.path(root.position,goal,null);
        if(!route.length){
          destinationFailures++;
          rest=.25;
          return 0;
        }
        destinationFailures=0;
      }
      const point=route[0];
      const dx=point.x-root.position.x;
      const dz=point.z-root.position.z;
      const distance=Math.hypot(dx,dz);
      if(distance<.09){
        route.shift();
        if(!route.length){rest=2.4+Math.random()*2.1;sitUntil=time+rest;}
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
        destinationFailures++;
        nextDestination=(nextDestination+1)%destinations.length;
        rest=.20;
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
      sitting=active&&!calling&&moved<=.001&&time<sitUntil;
      updateGaze(dt,player,active,moved>.001,calling);
      const sitClip=[...actions.keys()].find(name=>/^(sit|sitting|sit_idle)$/i.test(name));
      animate(dt,calling?'Meow':moved>.001?'Walk':sitting&&sitClip?sitClip:'Idle');
    }

    return {
      meow,
      update,
      collider:()=>loaded?{x:root.position.x,z:root.position.z,r:radius}:null
    };
  }

  window.AYLASurubim={create};
})();
