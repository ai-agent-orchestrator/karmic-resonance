import React,{useEffect,useRef,useState} from 'react';
import {createFirstJourneyRenderer,JOURNEY_DURATION,JOURNEY_CHAPTERS} from './first-journey-renderer.js';

export function FirstJourney(){
 const host=useRef(null),canvas=useRef(null),caption=useRef(null),runtime=useRef(null),pausedRef=useRef(false);
 const [paused,setPaused]=useState(false),[reduced,setReduced]=useState(false);
 useEffect(()=>{
  const renderer=createFirstJourneyRenderer(canvas.current);if(!renderer)return;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed=.9,frame=0,last=0,lastPaint=0,onScreen=true,lastCycle=-1;
  const draw=()=>{
   const result=renderer.render(media.matches?13.4:elapsed);
   if(!result)return;
   caption.current.dataset.scene=result.chapter.id;
   caption.current.querySelector('.journey-chapter').textContent=result.chapter.label;
   caption.current.querySelector('.journey-title').textContent=result.chapter.title;
   caption.current.style.opacity=String(result.opacity);
   const cycle=Math.floor(elapsed/JOURNEY_DURATION);
   if(cycle!==lastCycle){host.current.dataset.cycle=String(cycle);lastCycle=cycle;}
  };
  const eligible=()=>!pausedRef.current&&!media.matches&&onScreen&&!document.hidden;
  const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;};
  const tick=now=>{
   frame=0;if(media.matches){motion();return;}if(!eligible())return;
   elapsed+=Math.min((now-last)/1000,.12);last=now;
   if(now-lastPaint>=1000/30){draw();lastPaint=now;}
   frame=requestAnimationFrame(tick);
  };
  const sync=()=>{
   host.current.dataset.playback=media.matches?'still':pausedRef.current?'paused':'running';
   if(!eligible()){stop();return;}
   if(!frame){last=performance.now();frame=requestAnimationFrame(tick);}
  };
  const resize=()=>{const box=host.current.getBoundingClientRect();renderer.resize(box.width,box.height,window.devicePixelRatio||1);draw();};
  const motion=()=>{setReduced(media.matches);draw();sync();};
  runtime.current={sync};
  const sizeObserver=new ResizeObserver(resize);sizeObserver.observe(host.current);
  const visibility=new IntersectionObserver(entries=>{onScreen=entries[0].isIntersecting;sync();},{threshold:.05});visibility.observe(host.current);
  document.addEventListener('visibilitychange',motion);window.addEventListener('focus',motion);media.addEventListener('change',motion);
  setReduced(media.matches);resize();sync();
  return()=>{stop();sizeObserver.disconnect();visibility.disconnect();document.removeEventListener('visibilitychange',motion);window.removeEventListener('focus',motion);media.removeEventListener('change',motion);runtime.current=null;};
 },[]);
 useEffect(()=>{pausedRef.current=paused;runtime.current?.sync();},[paused]);
 return <figure ref={host} className="first-journey" aria-label="은둔자의 등불, 탑, 별빛, Your story is still unfolding으로 이어지는 첫 티저의 반복 애니메이션">
  <canvas ref={canvas} className="journey-canvas" aria-hidden="true"/>
  <figcaption ref={caption} className="journey-caption"><span className="journey-chapter">{JOURNEY_CHAPTERS[0].label}</span><h2 className="journey-title">{JOURNEY_CHAPTERS[0].title}</h2></figcaption>
  <button className="journey-pause" type="button" onClick={()=>setPaused(!paused)} aria-pressed={paused} aria-label={paused?'티저 애니메이션 계속 재생':'티저 애니메이션 일시정지'} title={paused?'계속 재생':'잠시 멈춤'} hidden={reduced}>{paused?'▷':'Ⅱ'}</button>
 </figure>;
}
