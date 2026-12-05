import React from 'react';
import {Lumi} from './Lumi.jsx';
import {Source} from './Interpretations.jsx';
import {DailyMission} from './ZodiacLumi.jsx';

function VectorNotes({seeds}){
 return <aside className="vector-notes" aria-label="비슷한 이야기와 코사인 유사도">
  <div className="vector-notes-heading"><h3>비슷한 이야기</h3><span>VECTOR · 근거 {seeds.length}개</span></div>
  <div className="vector-note-list">{seeds.map(card=><details key={card.id} className="vector-note">
   <summary><span>{card.title}</span><code>cosine {Number.isFinite(card.score)?card.score.toFixed(3):'—'}</code></summary>
   <div className="vector-note-body"><p>{card.text}</p><p className="fine">{card.document_title} · {card.id}<br/><Source card={card}/></p></div>
  </details>)}</div>
  <p className="vector-explanation">제목을 열면 원문과 출처를 볼 수 있어요. cosine은 문장 벡터의 유사도이며 확률·성격 점수가 아닙니다.</p>
 </aside>;
}

export function StoryAnswer({data,result,paths,active,onSelect,code,signId}){
 const path=paths[active]||paths[0];
 if(!path)return null;
 const trait=data.traits.find(t=>t.id===path.trait);
 const context=path.chunk.text;
 return <section className="story-answer" id="story-answer" aria-labelledby="story-answer-title">
  <div className="section-title reading-heading"><div className="reading-heading-copy"><span className="reading-step">01</span><div><div className="overline">TWO WAYS TO SEE YOUR STORY</div><h2 id="story-answer-title">비슷한 이야기에서, 연결된 관점으로.</h2></div></div><span className="pill">{result.example?'저장된 질문의 예제 결과':`브라우저 검색 ${result.ms}ms`}</span></div>
  <p className="answer-question">“{result.query}”</p>
  {result.example&&<p className="answer-example-note">현재는 미리 계산한 예제 벡터의 결과입니다. 위에서 검색하면 입력한 질문을 LiteRT-LM으로 직접 임베딩합니다.</p>}
  <article className="answer-perspective" key={path.chunk.id} data-evidence-id={path.chunk.id}>
   <div className="answer-main"><Lumi code={code} small/><div><span className="answer-trait">{trait?.title}</span><h3>{path.tip.text}</h3><p>{context}</p></div></div>
   <details className="answer-source"><summary>이 관점의 원문과 출처</summary><p><b>{path.chunk.title}</b><br/>{path.chunk.text}</p><p>{path.chunk.document_title} · {path.chunk.id}<br/><Source card={path.chunk}/></p></details>
  </article>
  {paths.length>1&&<div className="perspective-choices" role="group" aria-label="다른 연결된 관점"><span>다른 관점도 만나볼까요?</span><div>{paths.map((item,index)=><button key={item.chunk.id} type="button" aria-pressed={item===path} onClick={()=>onSelect(index)}>{data.traits.find(t=>t.id===item.trait)?.title}</button>)}</div></div>}
  <details className="additional-action"><summary>오늘의 작은 행동 · 기존 제안과 실천 카드 보기</summary><DailyMission data={data} paths={paths} code={code} signId={signId} example={result.example}/></details>
  <VectorNotes seeds={result.seeds}/>
 </section>;
}
