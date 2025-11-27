import React, { useState } from "react";
import "./Engpage7.css";
import processImg from "../images/dropmenu.png"; // 왼쪽 고정 이미지

export default function  EngPage7() {
  const [active, setActive] = useState(1);

  const steps = [
    {
      id: 1,
      title: "1. Apply",
      desc: [
        "Build your emotional-data profile by completing the simple online application.(Portfolio submission optional.)Register at least 3 artworks with emotional tags to activate the revenue system.",
   
      ],
   
    },
    {
      id: 2,
      title: "2. Data-Fit",
      desc: [
        "Emotion AI analyzes your emotional tags and matches your works with collectors’ emotional data—maximizing sales probability.Contract Stage: Before formal activation, the artist contract (service agreement) is completed.",

      ],

    },
    {
      id: 3,
      title: "3. Revenue",
      desc: [
        "Works with strong emotional resonance receive value premiums, maximizing your artistic worth. If you opt for atelier tours, additional revenue is generated; if not, Emotion-AI Commerce becomes your primary channel.",
     ],
    },
    {
      id: 4,
      title: "4. Global Grow",
      desc: [
        "Based on your preference, yourNEST acts as an agency partner for residencies, art fairs, and global opportunities. Offline/online exhibitions and B2B projects are conducted through separate agreements. Grow your career worldwide as yourNEST expands globally.",

      ],
   
    },
  ];

  return (
    <section className="process-wrapper">
      <div className="process-container">
        {/* ✅ 왼쪽 고정 이미지 */}
        <div className="process-image">
          <img src={processImg} alt="artist tour" />
        </div>

        {/* ✅ 오른쪽 단계 메뉴 */}
        <div className="con">
        <div className="process-right">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`step-block ${active === step.id ? "active" : ""}`}
              onClick={() => setActive(step.id)}
            >
              {active === step.id ? (
                <div className="step-content">
                  <div className="step-title-wrapper">
                  <h2>{step.title}</h2>
                  </div>
                  <ul>
                    {step.desc.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="step-number">{step.id}</div>
              )}
            </div>
          ))}
          
        </div>
        <div className="
        notes-box">
            <p className="
            notes">Together with yourNEST’s roadmap,<br /> transform your artistic authenticity into<br />
             global value and long-term career expansion.</p>
        </div>
        </div>
      </div>

    

      {/* ✅ 하단 고정 footer */}
      <div className="process-footer">
        <h3 className="footertxt">Success Roadmap</h3>
      </div>
    </section>
  );
}
