import React from 'react';
import './Engpage2.css';
import heroVideo from '../images/home1.mp4'; // 비디오 파일 경로
import { useNavigate } from 'react-router-dom';

export default function EngPage2() {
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
        When art resonates with data and emotion, yourNEST opens a new market.<br />

yourNEST is the most intelligent art-tech platform, powered by Emotion AI that bridges<br />
 the emotional gap between artists and collectors. <br />
 <br />
We provide every artist with two powerful revenue channels:<br />

1.Emotion-AI Art Commerce<br />
— an innovative sales pathway that maximizes artwork value through emotional matching.<br /><br />

2.Atelier Expansion<br />
— transforming your studio (or any creative space) 
into a revenue-generating experience that shares<br />
 your philosophy and enhances your career beyond artwork sales.
</p>
        <div className="hero-buttons">
          <button className="btn-register" 
             onClick={() => window.location.href = "https://urnest.space/login"}
 
          >Join as an Artist</button>
          <button className="btn-consult"
               onClick={() => navigate("/contact")} // ✅ 상담 신청 페이지 이동
   
          >Reach out</button>
        </div>
      </div>

   {/* 우측 하단 버튼 */}
      <div className="hero-tour-btn"   onClick={() => (window.location.href = "https://urnest.space/login")}>
        <button >Join our tour</button>
      </div>
    </section>

  );
}