import React from "react";
import "./page5.css";
import groupImg from "../images/groupimg.png";

export default function Page5() {
  return (
    <section className="pg5-section">
      {/* 왼쪽 텍스트 영역 */}
      <div className="pg5-left">

        {/* 상단 타이틀 */}
        <div className="pg5-box pg5-top">
          <h1 className="pg5-title">
            YOUR PARTNERSHIP: 
            창작자의 진정성을 위한 <br />
            yourNEST의 약속
          </h1>
        </div>

        {/* 중간 본문 */}
        <div className="pg5-box pg5-middle">
          <p className="pg5-description">
            yourNEST는 단순 거래 플랫폼을 넘어, 감성 AI와 로컬 문화예술 맵을 통해 '작가의 진정성'을 <br />
            '고객의 감정 데이터 기반의 합리적인 가치'로 전환하는 새로운 유통 구조를 제시합니다. <br /><br />

            이 새로운 유통 구조는 작가님의 다음 세 가지 축을 중심으로 작동합니다
          </p>

          <ul className="pg5-list">
            <li>작가의 지속가능성 확보</li>
            <li>글로벌 컬렉터 네트워크 접근성 확보</li>
            <li>데이터 기반의 합리적인 가격 결정 권한 부여</li>
          </ul>
        </div>

        {/* 하단 문구 */}
        <div className="pg5-box pg5-bottom">
          <h2 className="pg5-subtitle">We Work With</h2>
        </div>
      </div>

      {/* 오른쪽 이미지 */}
      <div className="pg5-right">
        <img src={groupImg} alt="artists" className="pg5-image" />
      </div>

    </section>
  );
}
