/* Surubim, a gray tabby built with the scene's Babylon materials and lighting. */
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

    function material(name,hex,roughness=.89){
      const mat=new B.PBRMaterial('surubim-'+name,scene);
      mat.albedoColor=B.Color3.FromHexString(hex);
      mat.roughness=roughness;
      mat.metallic=0;
      return mat;
    }
    const neutral=material('patterned-fur','#ffffff');
    const gray=material('gray-fur','#77777a');
    const pale=material('muzzle','#b5b2ad');
    const black=material('black-markings','#252528');
    const eye=material('iris','#acaa62',.36);
    const pink=material('inner-ear','#9b7576');
    const nose=material('nose','#674f52',.52);
    const fur=B.Color3.FromHexString('#929296').toLinearSpace();
    const stripe=B.Color3.FromHexString('#2e2d33').toLinearSpace();

    function part(mesh,parent,mat){
      mesh.parent=parent;
      mesh.material=mat;
      mesh.metadata={interaction:'surubim'};
      return mesh;
    }
    function colors(mesh,pattern){
      const points=mesh.getVerticesData(B.VertexBuffer.PositionKind);
      const result=[];
      for(let i=0;i<points.length;i+=3){
        const amount=pattern(points[i],points[i+1],points[i+2]);
        const color=B.Color3.Lerp(fur,stripe,amount);
        result.push(color.r,color.g,color.b,1);
      }
      mesh.setVerticesData(B.VertexBuffer.ColorKind,result);
    }
    function orb(name,pos,scale,mat,parent=root,pattern){
      const mesh=part(B.MeshBuilder.CreateSphere('surubim-'+name,{
        diameter:2,segments:pattern?32:14
      },scene),parent,mat);
      mesh.position.set(...pos);
      mesh.scaling.set(...scale);
      if(pattern)colors(mesh,pattern);
      return mesh;
    }
    function bands(angle,width){
      return B.Scalar.SmoothStep(0,1,(Math.cos(angle)-width)/(1-width));
    }

    const body=orb('body',[0,.32,.05],[.19,.27,.34],neutral,root,
      (x,y,z)=>bands(z*16-.9*Math.abs(x)+.8*y,.21)*B.Scalar.Clamp((y+.70)*2.7));
    const chest=orb('chest',[0,.30,-.17],[.146,.205,.151],pale);
    const legs=[-1,1].map(side=>({
      side,
      haunch:orb('haunch',[side*.14,.14,.16],[.107,.146,.166],neutral,root,
        (x,y,z)=>bands(z*9+y*2,.40)),
      foreleg:orb('foreleg',[side*.081,.134,-.21],[.049,.130,.051],neutral,root,
        (x,y,z)=>bands(y*7.5+z,.38)),
      forepaw:orb('paw',[side*.083,.037,-.254],[.061,.039,.081],pale),
      hindLeg:orb('hind-leg',[side*.118,.087,.19],[.044,.092,.054],gray),
      hindPaw:orb('hind-paw',[side*.133,.035,.206],[.060,.037,.068],pale)
    }));

    const head=new B.TransformNode('surubim-head',scene);
    head.parent=root;
    head.position.set(0,.529,-.175);
    orb('head-fur',[0,0,0],[.172,.145,.146],neutral,head,(x,y,z)=>{
      const forehead=bands((Math.abs(x)-.15*y)*19,.45)*B.Scalar.Clamp(y*1.9);
      const cheek=bands(y*12+Math.abs(x)*7,.42)*B.Scalar.Clamp((Math.abs(x)-.49)*3.2);
      return Math.max(forehead,cheek);
    });

    function ear(side){
      const pivot=new B.TransformNode('surubim-ear',scene);
      pivot.parent=head;
      pivot.position.set(side*.092,.078,.013);
      pivot.rotation.z=-side*.30;
      const outer=part(B.MeshBuilder.CreateCylinder('surubim-ear-fur',{
        diameterTop:.009,diameterBottom:.137,height:.178,tessellation:3
      },scene),pivot,gray);
      outer.scaling.z=.64;
      outer.position.y=.062;
      const inner=part(B.MeshBuilder.CreateCylinder('surubim-inner-ear',{
        diameterTop:.004,diameterBottom:.085,height:.100,tessellation:3
      },scene),pivot,pink);
      inner.scaling.z=.31;
      inner.position.set(0,.054,-.032);
    }

    const eyes=[];
    for(const side of [-1,1]){
      ear(side);
      const eyelid=new B.TransformNode('surubim-eye',scene);
      eyelid.parent=head;
      eyelid.position.set(side*.079,.018,-.121);
      eyelid.rotation.y=-side*.37;
      eyelid.rotation.z=side*.20;
      orb('eye-outline',[0,0,0],[.046,.029,.027],black,eyelid);
      orb('iris',[0,0,-.012],[.035,.024,.021],eye,eyelid);
      orb('pupil',[0,0,-.030],[.009,.020,.005],black,eyelid);
      eyes.push(eyelid);
      orb('muzzle',[side*.043,-.046,-.128],[.059,.043,.048],pale,head);
      for(let i=0;i<3;i++){
        const y=-.044-i*.014;
        const points=[
          new B.Vector3(side*.069,y,-.157),
          new B.Vector3(side*.135,y+.003,-.166),
          new B.Vector3(side*(.195-i*.013),y+.019-i*.014,-.161)
        ];
        part(B.MeshBuilder.CreateTube('surubim-whisker',{path:points,radius:.0015,tessellation:4},scene),head,pale).isPickable=false;
      }
    }
    const mouth=orb('mouth',[0,-.072,-.138],[.044,.013,.039],black,head);
    const jaw=orb('chin',[0,-.086,-.126],[.059,.030,.041],pale,head);
    orb('nose',[0,-.029,-.168],[.031,.019,.012],nose,head);

    const tail=new B.TransformNode('surubim-tail',scene);
    tail.parent=root;
    tail.position.set(.073,.146,.282);
    const tailPoints=[
      [.00,.00,.00],[.08,-.051,.084],[.20,-.081,.133],[.35,-.083,.126],
      [.46,-.071,.044],[.49,-.043,-.067],[.47,.005,-.139],[.43,.045,-.174]
    ].map(point=>new B.Vector3(...point));
    const path=B.Curve3.CreateCatmullRomSpline(tailPoints,7).getPoints();
    const tailMesh=part(B.MeshBuilder.CreateTube('surubim-tail-fur',{
      path,tessellation:12,
      radiusFunction:index=>.058*(1-.88*(index/(path.length-1))**2),
      cap:B.Mesh.CAP_END
    },scene),tail,neutral);
    colors(tailMesh,(x,y,z)=>bands((x-.23*z)*69,.11));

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
    let gait=0;
    let walking=0;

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
      const stride=Math.min(distance,.94*dt)*Math.max(0,Math.cos(turn));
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

    function pose(dt,distance){
      const target=distance>0?1:0;
      walking+=(target-walking)*Math.min(1,dt*11);
      gait+=distance*15;
      const bounce=Math.sin(gait*2)*.011*walking;
      body.position.y=.32+bounce;
      body.scaling.y=.27-.128*walking+.005*Math.sin(time*3.4);
      body.scaling.z=.34+.078*walking;
      chest.position.y=.30-.028*walking+bounce;
      chest.position.z=-.17-.082*walking;
      chest.scaling.y=.205-.055*walking;
      head.position.y=.529-.088*walking+bounce;
      head.position.z=-.175-.154*walking;
      tail.position.y=.146+.150*walking;
      tail.position.z=.282+.103*walking;
      tail.rotation.x=-.25*walking;
      tail.rotation.y=(.13+.15*walking)*Math.sin(time*1.9);
      tail.rotation.z=.08*Math.sin(time*1.45);
      for(const leg of legs){
        const phase=gait+(leg.side>0?Math.PI:0);
        const front=Math.sin(phase);
        const rear=Math.sin(phase+Math.PI*.65);
        const frontLift=Math.max(0,Math.cos(phase))*.065*walking;
        const rearLift=Math.max(0,Math.cos(phase+Math.PI*.65))*.065*walking;
        leg.foreleg.position.set(leg.side*.081,.134+frontLift*.5,-.21+(-.092+front*.09)*walking);
        leg.forepaw.position.set(leg.side*.083,.037+frontLift,-.254+(-.095+front*.135)*walking);
        leg.haunch.position.set(leg.side*.14,.14+.078*walking+bounce,.16+(.139+rear*.075)*walking);
        leg.hindLeg.position.set(leg.side*.118,.087+rearLift*.5,.19+(.143+rear*.088)*walking);
        leg.hindPaw.position.set(leg.side*.133,.035+rearLift,.206+(.11+rear*.13)*walking);
      }
    }


    function meow(){
      if(time<nextMeow)return;
      nextMeow=time+6;
      speakingUntil=time+2.1;
      subtitle.textContent='Surubim: Miau!';
      sound.currentTime=0;
      sound.play().catch(()=>{});
    }

    function update(dt,player,active,navigation,people){
      time+=dt;
      const moved=active&&time>=speakingUntil-.85?walk(dt,navigation,people):0;
      pose(dt,moved);
      const distance=Math.hypot(player.x-root.position.x,player.z-root.position.z);
      if(active&&distance<2.8&&!approached&&time>=nextMeow){
        approached=true;
        meow();
      }
      if(distance>3.6)approached=false;
      if((!active||time>=speakingUntil)&&subtitle.textContent)subtitle.textContent='';
      const calling=speakingUntil-time-1.15;
      const open=active&&calling>0?Math.max(0,Math.sin(calling*Math.PI/.95)):0;
      jaw.position.y=-.086-.044*open;
      mouth.scaling.y=.013+.027*open;
      head.rotation.x=-.11*open;
      head.rotation.y=.12*Math.sin(time*.7);
      const blink=time%5.1;
      const eyeHeight=blink<.18?Math.max(.10,Math.abs(blink-.09)/.09):1;
      for(const eyelid of eyes)eyelid.scaling.y=eyeHeight;
    }

    return {
      meow,
      update,
      collider:()=>({x:root.position.x,z:root.position.z,r:radius})
    };
  }

  window.AYLASurubim={create};
})();
