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
    const officeAudible=inOffice&&!inArcade&&!document.hidden;
    // Office ambience and Chopin are independent. The radio switch MUST
    // NEVER stop office ambience or turn Chopin on when switched off.
    if(!officeAudible){ambience.pause();}
    else if(ambience.paused){ambience.play().catch(()=>{});}
    if(!officeAudible||!boomboxEnabled){boomboxTrack.pause();}
    else if(boomboxTrack.paused){boomboxTrack.play().catch(()=>{});}
  }

  document.addEventListener('click',syncPlayback);
  document.addEventListener('keydown',syncPlayback);
  document.addEventListener('visibilitychange',syncPlayback);
  window.addEventListener('pagehide',()=>{ambience.pause();boomboxTrack.pause();});
  window.addEventListener('pageshow',syncPlayback);

  window.AYLAAudioV9={
    toggleBoombox(){
      boomboxEnabled=!boomboxEnabled;
      if(!boomboxEnabled){boomboxTrack.pause();boomboxTrack.currentTime=0;}
      syncPlayback();
      return boomboxEnabled;
    },
    boomboxIsOn(){return boomboxEnabled;},
    stopBoombox(){boomboxEnabled=false;boomboxTrack.pause();boomboxTrack.currentTime=0;syncPlayback();},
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
