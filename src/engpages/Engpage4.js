import React, { useState, useEffect } from "react";
import "./Engpage4.css";
import mapImg from "../images/maps.png";

export default function EngPage4() {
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
          <p className="page4-firstwords">The Two Breakthroughs that Amplify <br />Your Artwork’s Value

yourNEST fulfills its promise of maximizing both value<br />
 and revenue through two core innovations</p>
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
          <p className="btn-title">Emotional Curation</p>
                 <button
  className="page4btn"
  onClick={() => window.open(
    "https://drive.google.com/file/d/1L_GpCXlL4pAasY1rbACHh6TMoYSyep7x/view",
    "_blank"
  )}
>
  Download document
</button>

        </div>

        {/* 본문 */}
        <div className="page4-middle">
          <p className="page4-lastwords">
          1. Emotional Curation — Emotion AI that delivers your creative 
           intention straight to the collector’s heart

We go beyond genre labels or visual style tags.

Our Emotion AI interprets your true creative intention 
and connects your works 1:1 with collectors based on their emotional
 states and contextual tags.
This intelligent curation is yourNEST’s 
exclusive engine that predicts sales success and maximizes value.
2. Local Art Map — Transform your studio into a monetized art destination
The Local Art Map displays your atelier, gallery, or any creative space on
 a real-time map centered around the collector’s location.
Art becomes a nearby, everyday cultural encounter—not something distant.

With yourNEST, your workspace is instantly transformed into a revenue-generating
 art destination (POI) that creates new income streams beyond artwork sales.

Through Emotional Curation and Local Art Map, yourNEST builds a new art
 ecosystem that secures both creative authenticity and economic value.
          </p>
        </div>

        {/* 하단 */}
        <div className="page4-last">
          <p className="page4-lasttxt">Learn more</p>
          <div className="page4-icon">&gt;</div>
        </div>
      </div>

      {/* 오른쪽 지도 이미지 */}
      <div className="page4-image-wrap">
        <img src={mapImg} alt="Map" className="map-image" />
      </div>
    </div>
  );
}
