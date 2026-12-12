/* Office ambience follows the central and gives way to the arcade soundtrack. */
(function(){
  'use strict';
  const ambience=new Audio('assets/sound/office-ambience.m4a');
  ambience.preload='auto';
  ambience.loop=true;
  ambience.volume=.48;
  let inOffice=false;
  let inArcade=false;

  function syncPlayback(){
    if(!inOffice||inArcade||document.hidden){
      ambience.pause();
    }else if(ambience.paused){
      // Browsers can require a trusted gesture. Retry on normal game input.
      ambience.play().catch(()=>{});
    }
  }

  document.addEventListener('click',syncPlayback);
  document.addEventListener('keydown',syncPlayback);
  document.addEventListener('visibilitychange',syncPlayback);
  window.addEventListener('pagehide',()=>ambience.pause());
  window.addEventListener('pageshow',syncPlayback);

  window.AYLAAudioV9={
    setInOffice(active){
      inOffice=active;
      syncPlayback();
    },
    suspendForGame(){
      inArcade=true;
      syncPlayback();
      return true;
    },
    resumeAfterGame(){
      inArcade=false;
      syncPlayback();
    }
  };
})();
