import React, { useState } from "react";
import "./page8.css";
import faqImg from "../images/faq.png";

export default function Page8() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      q: "경력이 부족한 작가도 참여할 수 있나요?",
      a: "네, 참여 가능합니다. yourNEST는 경력보다는 창작의 진정성과 감정 데이터에 중점을 둡니다. 다만, 감성 AI 분석을 위해 최소 3점 이상의 작품 등록과 작품별 감정 태그 작성은 필수입니다.",
    },
    {
      q: "꼭 아틀리에(작업실)이 있어야 하나요?",
      a: "아닙니다, 없어도 괜찮습니다. 아틀리에 투어는 선택 사항이며, 투어 미선택 시 감성 커머스만 활성화됩니다. 다만, 투어 시 최소한의 작품 비치와 창작 철학을 담은 요소는 권장합니다.",
    },
    {
      q: "yourNEST 이용에 비용이 드나요? (수수료는?)",
      a: "작품 등록 및 이용료는 전혀 없습니다. yourNEST는 오직 작품 판매 또는 투어 수익 발생 시에만 수수료를 받습니다. 정확한 수수료율은 온라인 신청 후 작가 계약서 작성 시 투명하게 논의합니다.",
    },
    {
      q: "작품의 저작권(IP)과 소유권은 누구에게 귀속되나요?",
      a: "저작권과 원본 소유권은 작가님께 100% 귀속됩니다. 이는 yourNEST의 확고한 원칙입니다. 우리는 작가님의 기술적 파트너로서, 가치 증폭과 수익화에만 집중합니다.",
    },
   
  ];


  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-frame">
      <section className="faq-wrapper">
        <div className="faq-container">
          {/* 왼쪽 이미지 + FAQ 타이틀 */}
          <div className="faq-left">
            <img className="faq-img" src={faqImg} alt="faq visual" />
            <div className="faq-lefttxt">FAQ


            </div>
          </div>

          {/* 오른쪽 질문 리스트 */}
          <div className="faq-right">
            {faqs.map((item, i) => (
              <div key={i} className="faq-item">
                <button className="faq-question" onClick={() => toggleFAQ(i)}>
                  <span className="faq-iq">{`Q${i + 1}. ${item.q}`}</span>
                  <span className="arrow">{openIndex === i ? "▲" : "▼"}</span>
                </button>
                {openIndex === i && (
                  <div className="faq-answer">
                    <p className="faq-ia">{`A${i + 1}. ${item.a}`}</p>
                  </div>
                )}
                
              </div>
            ))}
            <button className="faqbtn"   onClick={() => {
            window.location.href = "https://urnest.space/login";
          }}>
                  작가등록하기
                </button>
          </div>
        </div>

        {/* 하단 주황색 구분선 */}
        <div className="faq-divider"></div>

        {/* 하단 정보 */}
        <div className="faq-info">
          <p className="faq-in"><strong></strong> Contact yourNEST</p>
          <p  className="faq-in"><strong>주소</strong> 경기도 고양시 일산동구 중앙로 1036 고양중장년기술창업센터 3-2</p>
          <p  className="faq-in"><strong>대표 이메일:</strong> elliot@urnest.space </p>
          <p  className="faq-in"><strong>대표 전화:</strong> M.010-3226-7697</p>
          <p  className="faq-in"><strong>사업자 정보</strong> 883-34-01302 </p>
          <p  className="faq-in"><strong>소셜</strong>   <a href="https://litt.ly/atelier_tour" target="_blank" rel="noopener noreferrer">
    https://litt.ly/atelier_tour
  </a> </p>
        </div>
      </section>
    </div>
  );
}
