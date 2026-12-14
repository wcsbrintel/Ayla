/* AYLA original procedural audio cues for FETRIS, JIBOIA and tabletop games. */
(function(){
 'use strict';
 if(window.AYLAArcadeSounds)return;
 let ctx=null,last={};
 const patterns={
   rotate:[[523,.065],[659,.065,.075]],move:[[360,.045]],drop:[[220,.095],[165,.12,.09]],
   lock:[[240,.09],[310,.08,.11]],line:[[440,.09],[554,.09,.10],[659,.12,.22],[880,.17,.35]],
   fail:[[340,.12],[240,.16,.15],[145,.22,.33]],
   start:[[392,.08],[494,.08,.10],[587,.10,.20]],
   eat:[[784,.075],[988,.105,.09]],turn:[[410,.038]],
   level:[[523,.09],[659,.09,.11],[784,.11,.22],[1046,.17,.36]],
   throw:[[350,.075],[250,.11,.075]],bull:[[784,.08],[988,.11,.09],[1175,.15,.22]],
   select:[[570,.045]],capture:[[400,.065],[670,.11,.07]]
 };
 function play(name,vol=.035){
   const t=performance.now();if(t-(last[name]||0)<35)return;last[name]=t;
   try{
     const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
     if(!ctx)ctx=new AC();
     if(ctx.state==='suspended')ctx.resume().catch(()=>{});
     const arr=patterns[name]||patterns.select;
     arr.forEach(([frequency,duration,delay=0],i)=>{
       const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+delay;
       osc.type=name==='fail'?'sawtooth':i===0?'triangle':'sine';
       osc.frequency.setValueAtTime(frequency,at);
       gain.gain.setValueAtTime(.0001,at);
       gain.gain.exponentialRampToValueAtTime(vol,at+.009);
       gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
       osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+duration+.025);
     });
   }catch(e){console.debug('[AYLA] Audio cue unavailable',name,e)}
 }
 window.AYLAArcadeSounds={play};
})();
