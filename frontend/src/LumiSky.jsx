import React from 'react';
import {Lumi} from './Lumi.jsx';

export function LumiSky(){
 return <div className="lumi-sky celestial-sky" aria-hidden="true">
  <div className="sky-nebula sky-nebula-violet"/><div className="sky-nebula sky-nebula-blue"/>
  <svg className="sky-constellations" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMin slice"><g fill="none" stroke="currentColor" strokeWidth=".7"><path d="M30 230 115 180 180 275 245 206 330 240"/><path d="m1010 105 110 65 105-86 70 116 105-38"/><path d="m1070 650 80 76 112-46 78 102"/><path d="m150 820 90-80 65 28 85-89"/></g>{[[30,230],[115,180],[180,275],[245,206],[330,240],[1010,105],[1120,170],[1225,84],[1295,200],[1400,162],[1070,650],[1150,726],[1262,680],[1340,782],[150,820],[240,740],[305,768],[390,679]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="currentColor"/>)}</svg>
  <div className="sky-dust">{Array.from({length:56},(_,i)=><span className={i%9===0?'dust-star dust-cross':'dust-star'} key={i} style={{'--x':`${((i*37+11)%101)}%`,'--y':`${((i*61+7)%97)}%`,'--delay':`${-(i%11)}s`,'--duration':`${4+i%6}s`,'--size':`${i%9===0?8:1+i%3}px`}}/>)}</div>
  {[0,1,2].map(index=><span className={`sky-lumi sky-lumi-${index}`} key={index}><Lumi code="ENFP" colorOverride="#ffe49a"/></span>)}
  <span className="sky-shooting-star"/><span className="sky-shooting-star second"/>
 </div>;
}
