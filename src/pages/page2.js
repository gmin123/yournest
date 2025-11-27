import React from 'react';
import './page2.css';
import heroVideo from '../images/home1.mp4'; // 비디오 파일 경로
import { useNavigate } from 'react-router-dom';

export default function Page2() {
  const navigate = useNavigate();
  return (
    <section className="hero-container">
      {/* 비디오 배경 */}
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* 그라디언트 오버레이 */}
      <div className="hero-overlay"></div>

      {/* 메인 콘텐츠 */}
      <div className="hero-content">
        <h1 className="hero-title">We are yourNEST</h1>
        <p className="hero-desc">
        예술이 데이터와 감성으로 공명하는 순간, yourNEST가 새로운 시장을 개척합니다.<br />

yourNEST는 감성 AI를 통해 작가와 컬렉터 사이의 감정적 거리를 좁히는, 가장 지능적인 아트 테크 플랫폼입니다.<br />

yourNEST는 모든 작가님께 두 가지 강력한 수익 채널을 제공합니다. <br />
첫째, 감성 AI 기반 작품 커머스를 통해 혁신적인 판매 경로와 가치 극대화를 보장합니다.<br />
 둘째, 아틀리에(혹은 창작 공간)를 창작 철학이 담긴 수익화 콘텐츠로 확장하여, <br />
 작품 판매 외의 새로운 수입원 및 커리어를 창출할 수 있도록 지원합니다.


           
        </p>

        <div className="hero-buttons">
        <button
  className="btn-register"
  onClick={() => (window.location.href = "https://urnest.space/login")}
>
         작가 등록하기</button>
          <button className="btn-consult"
               onClick={() => navigate("/contact")} // ✅ 상담 신청 페이지 이동
   
          >상담 신청하기</button>
        </div>
      </div>

      {/* 우측 하단 버튼 */}
      <div className="hero-tour-btn"   onClick={() => (window.location.href = "https://urnest.space/login")}>
        <button >투어 시작하기</button>
      </div>
    </section>
  );
}
