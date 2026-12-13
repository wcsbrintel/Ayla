/* AYLA: responsive, distortion-free storyboard panels.
 * The original seven-panel illustration remains the only art source.
 * Crop its native pixels on narrow viewports rather than stretching one
 * full-width image independently across seven different mobile panels.
 */
(function(){
  'use strict';
  const source='assets/ayla-introduction.webp?v=1.5.0';
  const mobile=window.matchMedia('(max-width:800px)');
  const elements=Array.from(document.querySelectorAll('#introStoryboard .intro-frame-photo'));
  if(elements.length!==7)return;
  const slices=[
    [0,0,.36,.29], [.36,0,.69,.29], [.69,0,1,.29],
    [0,.29,.35,.56], [.35,.29,.70,.56], [.70,.29,1,.56],
    [0,.56,.71,1]
  ];
  let encoded=null;
  let loading=false;
  let ready=false;
  const original=new Image();
  original.decoding='async';

  function restore(){
    elements.forEach(img=>{
      img.src=source;
      img.removeAttribute('data-mobile-crop');
    });
  }
  function display(){
    if(!mobile.matches){restore();return;}
    if(!ready||!encoded)return;
    elements.forEach((img,i)=>{
      img.src=encoded[i];
      img.dataset.mobileCrop='ready';
    });
  }
  function createSlices(){
    if(!original.naturalWidth||!original.naturalHeight)return;
    const width=original.naturalWidth,height=original.naturalHeight;
    try{
      encoded=slices.map(([x0,y0,x1,y1])=>{
        const sx=Math.round(x0*width),sy=Math.round(y0*height);
        const ex=Math.round(x1*width),ey=Math.round(y1*height);
        const cropWidth=ex-sx,cropHeight=ey-sy;
        const canvas=document.createElement('canvas');
        canvas.width=cropWidth;canvas.height=cropHeight;
        const context=canvas.getContext('2d');
        if(!context)throw new Error('Canvas 2D unavailable');
        context.drawImage(original,sx,sy,cropWidth,cropHeight,0,0,cropWidth,cropHeight);
        return canvas.toDataURL('image/webp',.92);
      });
      ready=true;
      display();
    }catch(error){
      console.warn('[AYLA] Mobile story artwork crops unavailable:',error);
      // Keep the original source visible if this browser cannot crop images.
      restore();
    }
  }
  function update(){
    if(!mobile.matches){restore();return;}
    if(ready){display();return;}
    if(!loading){
      loading=true;
      original.addEventListener('load',createSlices,{once:true});
      original.addEventListener('error',()=>restore(),{once:true});
      original.src=source;
      if(original.complete&&original.naturalWidth)createSlices();
    }
  }
  if(mobile.addEventListener)mobile.addEventListener('change',update);
  else if(mobile.addListener)mobile.addListener(update);
  update();
})();
