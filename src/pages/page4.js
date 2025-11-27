import React, { useState, useEffect } from "react";
import "./page4.css";
import mapImg from "../images/maps.png";

export default function Page4() {
  const [active, setActive] = useState(() => {
    return parseInt(localStorage.getItem("page4Active")) || null;
  });

  useEffect(() => {
    if (active !== null) {
      localStorage.setItem("page4Active", active);
    }
  }, [active]);

  return (
    <div className="page4-container">

      <div className="page4-content">

        {/* 상단 바 */}
        <div className="page4-first">
          <p className="page4-firstwords">작품의 가치를 증폭시키는 yourNEST의 2가지 혁신 <br/>우리는 
             HOME과 MISSION에서 약속한 ‘가치와 수익의 동시 극대화’를 <br/>이 두 가지 혁신을 통해 실현합니다.</p>
        </div>

        {/* 버튼 1 */}
        <div
          className={`btn-basic ${active === 1 ? "active" : ""}`}
          onClick={() => setActive(1)}
        >
          <p className="btn-title">Local Art Map</p>
        </div>

        {/* 버튼 2 */}
        <div
          className={`btn-basic ${active === 2 ? "active" : ""}`}
          onClick={() => setActive(2)}
        >
          <p className="btn-title">Emotional Curation


          </p>
       <button
  className="page4btn"
  onClick={() => window.open(
    "https://drive.google.com/file/d/1L_GpCXlL4pAasY1rbACHh6TMoYSyep7x/view",
    "_blank"
  )}
>
  기술 백서 다운로드
</button>

        </div>

        {/* 본문 */}
        <div className="page4-middle">
          <p className="page4-lastwords">
          <strong>1. Emotional Curation:</strong> 창작 의도를 <strong>컬렉터의 심장까지 관통하는 감성 AI</strong>. <br />
    우리는 단순 장르 분류나 스타일 태그를 넘어서, <strong>감성 AI는 작가님의 진정한 창작 의도를 읽어내고</strong>, 
    <strong>컬렉터의 감정 상태와 상황 태그</strong>를 기반으로 공명하는 작품을 1:1로 연결합니다. 
    이 지능적인 큐레이션은 <strong>판매 성공률을 예측하고 가치를 극대화하는 yourNEST만의 무기</strong>입니다.
   
   <br />
    <strong>2. Local Art Map:</strong> 당신의 아틀리에를 <strong>수익화된 예술 여행지</strong>로 확장. <br />
    <strong>Local Art Map</strong>은 컬렉터의 현재 위치를 중심으로 아틀리에, 갤러리 등 로컬 예술 공간을 
    실시간 지도에 노출합니다. 이로써 예술은 멀리 있는 것이 아닌, <strong>일상 속에서 만나는 경험</strong>이 됩니다. 
    유어네스트와 함께하면, 작가의 작업실은 <strong>작품 판매 외 새로운 수입을 창출하는 예술 여행지(POI)</strong>로 
    즉시 전환됩니다.
    <strong>Emotional Curation과 Local Art Map</strong>을 통해 yourNEST는 
    <strong>창작의 진정성과 경제적 가치</strong>를 동시에 확보하는 새로운 예술 생태계를 실현합니다.

          </p>
        </div>

        {/* 하단 */}
        <div className="page4-last">
          <p className="page4-lasttxt">자세히 알아보기</p>
          <div className="page4-icon">&gt;</div>
        </div>
      </div>

      {/* 오른쪽 지도 이미지 */}
      <div className="page4-image-wrap"
      
      >
        <img src={mapImg} alt="Map" className="map-image" />
      </div>
    </div>
  );
}
