import React from "react";
import "./Engpage5.css";
import groupImg from "../images/groupimg.png";

export default function EngPage5() {
  return (
    <section className="pg5-section">
      
      <div className="pg5-left">

        {/* 상단 타이틀 */}
        <div className="pg5-box pg5-top">
          <h1 className="pg5-title">
            PARTNERSHIP — <br />Our Commitment to Your<br /> Creative Integrity
          </h1>
        </div>

        {/* 중간 본문 */}
        <div className="pg5-box pg5-middle">
          <p className="pg5-description">
            yourNEST is more than a marketplace. <br />
            Through Emotion AI and the Local Art Map, we introduce <br />
            a new distribution model that transforms “artistic authenticity” <br />
            into “emotion-data-based value” for collectors.
            <br />
            This model empowers artists through three essential pillars:
          </p>

          <ul className="pg5-list">
            <li>Ensuring creative sustainability</li>
            <li>Expanding access to a global collector network</li>
            <li>Providing data-driven, transparent pricing authority</li>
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
