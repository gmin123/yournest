// Page6.jsx
import React from "react";
import "./page6.css";

import s1 from "../images/s1.png";
import s2 from "../images/s2.png";
import s3 from "../images/s3.png";
import s4 from "../images/s4.png";
import s5 from "../images/s5.png";
import s6 from "../images/s6.png";
import s7 from "../images/s7.png";

import Slider from "./Slider";

const images = [s1, s2, s3, s4, s5, s6, s7];

export default function Page6() {
  return (
    <div className="pg6-wrapper">
      <h2 className="pg6-title"></h2>

      <p className="pg6-desc">
        예술이 탄생하는 공간, 그 안의 이야기를 직접 만난 순간들. <br />
        작가와 관람자가 연결된 아뜰리에 투어의 생생한 후기와 사례를 소개합니다.
      </p>

      <div className="pg6-slider-bg" />

      <div className="pg6-slider-area">
        <Slider images={images} />
      </div>
    </div>
  );
}
