import React from 'react';
import {Lumi,OUTFITS} from './Lumi.jsx';

const base=import.meta.env.BASE_URL;

export function SiteHeader(){
 return <header className="celestial-header">
  <a className="brand celestial-brand" href={base} aria-label="Karmic Resonance 홈"><span className="brand-spark" aria-hidden="true">✦</span><span><b>KARMIC RESONANCE</b><small>YOUR LITTLE UNIVERSE</small></span></a>
  <nav aria-label="주요 메뉴"><a href={`${base}tarot/`}>Tarot <span aria-hidden="true">↗</span></a><a href="#lumi-dilemma">Lumi’s dilemma</a><a className="github" href="https://github.com/ai-agent-orchestrator/karmic-resonance" target="_blank" rel="noreferrer">GitHub</a></nav>
 </header>;
}

export function CelestialHero({code='INTJ'}){
 return <section className="hero celestial-hero" aria-labelledby="celestial-title">
  <div className="celestial-copy">
   <div className="overline celestial-eyebrow"><span aria-hidden="true">✧</span> YOUR STORY IS STILL UNFOLDING</div>
   <h1 id="celestial-title">작은 빛을 따라,<br/><em>나의 이야기를 펼치다.</em></h1>
   <p className="celestial-description">타로의 상징과 루미의 작은 질문으로,<br/>오늘의 고민을 조금 다른 시선으로 만나요.</p>
   <div className="celestial-actions"><a className="celestial-primary" href={`${base}tarot/`}><span aria-hidden="true">✦</span> 타로 카드 펼치기 <span aria-hidden="true">↗</span></a><a className="celestial-secondary" href="#lumi-dilemma">루미와 이야기하기 <span aria-hidden="true">↓</span></a></div>
   <div className="celestial-promises"><span>나를 읽는 재미</span><i aria-hidden="true">✧</i><span>연결을 발견하는 즐거움</span><i aria-hidden="true">✧</i><span>나만의 작은 한 걸음</span></div>
   <div className="celestial-motto"><span aria-hidden="true"/>A little insight. One small action.</div>
  </div>
  <div className="celestial-scene">
   <div className="celestial-halo" aria-hidden="true"><span className="halo-star">✧</span><span className="halo-star second">✦</span></div>
   <div className="celestial-orbit" aria-hidden="true"/>
   <a className="tarot-artwork" href={`${base}tarot/`} aria-label="은둔자 카드와 함께 타로 카드 펼치기">
    <img className="hero-card hero-card-back" src={`${base}celestial/card-back.webp`} alt="" width="420" height="630" decoding="async"/>
    <img className="hero-card hero-card-star" src={`${base}celestial/the-star.webp`} alt="" width="420" height="630" decoding="async"/>
    <img className="hero-card hero-card-hermit" src={`${base}celestial/the-hermit.webp`} alt="별과 금빛 등불 속에서 자신의 길을 찾는 은둔자 타로 원본 그림" width="760" height="1140" fetchPriority="high" decoding="async"/>
   </a>
   <div className="celestial-guide" aria-hidden="true"><Lumi code={code} colorOverride="#ffe38d"/></div>
   <div className="celestial-guide-note"><span>LUMI IS WITH YOU</span>{(OUTFITS[code]||OUTFITS.INTJ)[3]}</div>
   <div className="celestial-card-caption"><span>IX · THE HERMIT</span><small>Start with the light within.</small></div>
  </div>
 </section>;
}
