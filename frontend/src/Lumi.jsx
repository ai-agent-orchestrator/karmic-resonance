import React from 'react';

// Playful type-specific names and encouragement, not personality measurements.
// Lumi shares the soft golden-star artwork across all types.
export const OUTFITS={
 INTJ:['#c9b7f2','별지도 설계자','map','차근차근, 내 방식대로.'],
 INTP:['#b8c7f3','호기심 탐험가','orbit','다른 가능성도 열어볼까?'],
 ENTJ:['#d5a4df','작은 원정대장','flag','작은 한 걸음부터 시작!'],
 ENTP:['#c1aceb','반짝 아이디어 수집가','wand','이렇게 해보면 어떨까?'],
 INFJ:['#b6c5df','조용한 별빛 안내자','moon','마음의 속도로 가도 좋아.'],
 INFP:['#f0bfce','꿈꾸는 이야기꾼','book','네 이야기를 듣고 싶어.'],
 ENFJ:['#efbe9d','다정한 응원단장','heart','네 마음도 함께 챙기자.'],
 ENFP:['#f3d17d','상상력 산책가','flower','오늘의 작은 발견은 뭘까?'],
 ISTJ:['#b3c9d0','차분한 기록가','list','하나씩 정리해보자.'],
 ISFJ:['#b8d7c0','포근한 차 한 잔','tea','잠깐 쉬어가도 괜찮아.'],
 ESTJ:['#dfbd95','든든한 길잡이','compass','우리, 순서부터 정해볼까?'],
 ESFJ:['#eec3b8','따뜻한 모임지기','ribbon','같이여서 좋은 순간도 있어.'],
 ISTP:['#a9d2ce','작은 실험가','tool','가볍게 한번 해보자.'],
 ISFP:['#dec1df','감각적인 순간 수집가','brush','마음에 드는 순간을 담아봐.'],
 ESTP:['#ecb586','씩씩한 모험 친구','cap','작게 움직여보면 알 거야!'],
 ESFP:['#efb7cd','반짝 무대 친구','spark','오늘의 작은 즐거움을 찾자!'],
};
export function Lumi({small=false,code='ENFP',caption=false}){
 const [,name,,line]=OUTFITS[code]||OUTFITS.ENFP;
 return <span className={'lumi-wrap '+(small?'mini-lumi':'')}><img className={small?'star small':'star'} src={import.meta.env.BASE_URL+'celestial/lumi-golden.webp'} width="600" height="400" alt={`황금빛 별 루미 · ${name}`} decoding="async"/>{caption&&<span className="lumi-caption">{code} 루미 · {name}<small>{line}</small></span>}</span>;
}
