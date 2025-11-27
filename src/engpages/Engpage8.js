import React, { useState } from "react";
import "./Engpage8.css";
import faqImg from "../images/faq.png";

export default function Page8() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      q: " Can emerging or less-experienced artists participate?",
      a: "Yes. yourNEST prioritizes creative authenticity and emotional data over resume or career length. A minimum of 3 artworks with emotional tags is required for Emotion AI analysis.",
    },
    {
      q: "Do I need to have an atelier (studio)?",
      a: "No. Studio tours are optional. If you opt out, only Emotional Commerce is activated. For tour activation, we recommend preparing a minimal display of artworks and elements that reflect your artistic philosophy.",
    },
    {
      q: "oes yourNEST charge any fees? (What about commissions?)",
      a: "There are no registration or usage fees. yourNEST only charges a commission when sales or tour revenue occur. The exact rate is transparently discussed during the artist contract stage.",
    },
    {
      q: "Who owns the copyright (IP) and the physical artwork?",
      a: "The copyright and original artwork ownership remain 100% with the artist. This is a core principle of yourNEST.We act solely as your technical partner—focused on amplifying value and monetization.",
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
            <div className="faq-lefttxt">FAQ</div>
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
                  join as an artist
                </button>
          </div>
          
        </div>

        {/* 하단 주황색 구분선 */}
        <div className="faq-divider"></div>

        {/* 하단 정보 */}
        <div className="faq-info">
          <p className="faq-in"><strong>FOUNDER & CEO</strong> Elliot W.S. Shin</p>
          <p className="faq-in"><strong>ADRESS</strong> 1036 Jungang-ro, Ilsandong-gu, Goyang-si, Gyeonggi-do
          (Goyang Senior Startup Center, Room 3-2) <br/>
1036, Jungang-ro, Ilsandong-gu, Goyang-si, Gyeonggi-do, Republic of Korea</p>
          <p className="faq-in"><strong>MAIL</strong> elliot@urnest.space</p>
          <p className="faq-in"><strong>TEL</strong> M.010-3226-7699</p>
          <p className="faq-in"><strong>SNS</strong> <a href="https://litt.ly/atelier_tour" target="_blank" rel="noopener noreferrer">
    https://litt.ly/atelier_tour
  </a>
          </p>
        </div>
      </section>
    </div>
  );
}
