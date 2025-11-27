import React, { useState } from "react";
import "./page7.css";
import processImg from "../images/dropmenu.png"; // 왼쪽 고정 이미지

export default function Page7() {
  const [active, setActive] = useState(1);

  const steps = [
    {
      id: 1,
      title: "1. Apply",
      desc: [
        "진정성 데이터 구축: 온라인 신청서 작성으로 간편하게 시작합니다. (포트폴리오 제출은 선택) 수익화를 위해 작품별 감정 태그 작성을 완료하고, yourNEST 플랫폼과의 연결을 시작합니다.",
     
      ],
   
    },
    {
      id: 2,
      title: "2. Data-Fit",
      desc: [
        "감정 데이터 기반 매칭: 등록된 감정 태그와 데이터를 기반으로 감성 AI가 작동합니다. 컬렉터의 감정 데이터를 중심으로 작품을 매칭하여 판매 성공률을 극대화합니다. *(계약 시점: 본격적인 판매 및 협력 전, 작가 계약(서비스 이용 약관)을 체결합니다.)",
   
      ],

    },
    {
      id: 3,
      title: "3. Revenue",
      desc: [
        "판매 및 가치 프리미엄 확보: 감정적 연결(공감대)이 많이 형성된 작품에는 판매 가격 프리미엄이 적용되어 작가님의 가치를 극대화합니다. 아틀리에 투어를 선택하면 투어 수익이 추가되며, 미선택 시 감성 커머스를 통한 판매가 활성화됩니다.",
   
      ],
    },
    {
      id: 4,
      title: "4. Global Grow",
      desc: [
        "확장된 에이전시 파트너: 작가님의 의사에 따라 국내외 레지던시, 아트페어 등 전문 에이전시 역할을 수행합니다. 온/오프라인 전시나 B2B 프로젝트는 별도의 협의 계약으로 진행됩니다. yourNEST의 글로벌 진출과 함께 커리어를 세계 시장의 교두보로 확장하세요. 마무리: yourNEST의 혁신적인 로드맵과 함께 작가님의 예술적 진정성을 글로벌 시장에서 가치화하고 커리어를 확장하세요!"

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
            notes"> yourNEST의 혁신적인 로드맵과 함께 작가님의<br /> 예술적 진정성을 글로벌 시장에서 가치화하고 커리어를 확장하세요!</p>
        </div>
        </div>
      </div>

    

      {/* ✅ 하단 고정 footer */}
      <div className="process-footer">
        <h3 className="footertxt">Success Roadmap </h3>
      </div>
    </section>
  );
}
