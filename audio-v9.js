/* Office ambience follows the central and gives way to the arcade soundtrack. */
(function(){
  'use strict';
  const ambience=new Audio('assets/sound/office-ambience.m4a');
  ambience.preload='auto';
  ambience.loop=true;
  ambience.volume=.48;
  let inOffice=false;
  let inArcade=false;
  const boomboxTrack=new Audio('assets/music/chopin/chopin-001.mp3');
  boomboxTrack.preload='none';
  boomboxTrack.loop=true;
  boomboxTrack.volume=.32;
  let boomboxEnabled=false;

  function syncPlayback(){
    if(!inOffice||inArcade||document.hidden||boomboxEnabled){
      ambience.pause();
    }else if(ambience.paused){
      // Browsers can require a trusted gesture. Retry on normal game input.
      ambience.play().catch(()=>{});
    }
    if(!inOffice||inArcade||document.hidden){boomboxTrack.pause();}
    else if(boomboxEnabled&&boomboxTrack.paused){boomboxTrack.play().catch(()=>{});}
  }

  document.addEventListener('click',syncPlayback);
  document.addEventListener('keydown',syncPlayback);
  document.addEventListener('visibilitychange',syncPlayback);
  window.addEventListener('pagehide',()=>{ambience.pause();boomboxTrack.pause();});
  window.addEventListener('pageshow',syncPlayback);

  window.AYLAAudioV9={
    toggleBoombox(){boomboxEnabled=!boomboxEnabled;syncPlayback();return boomboxEnabled;},
    boomboxIsOn(){return boomboxEnabled;},
    stopBoombox(){boomboxEnabled=false;boomboxTrack.pause();syncPlayback();},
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
