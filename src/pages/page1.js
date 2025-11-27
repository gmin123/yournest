import React from "react";
import "./page1.css";

import bgImg from "../images/pagemain.png";
import centerImg from "../images/page1txt.png";
import logoImg from "../images/page1logo.png";

export default function Page1() {
  return (
    <section 
      className="page1-wrapper"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      
      {/* 상단 오른쪽 로고 */}
      <div className="page1-top">
        <img src={logoImg} className="page1-logo" alt="logo" />
      </div>

      {/* 중앙 이미지 */}
      <div className="page1-center-wrap">
        <img src={centerImg} className="page1-center" alt="center" />
      </div>

    </section>
  );
}
