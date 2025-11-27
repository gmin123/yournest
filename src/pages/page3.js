import React, { useEffect, useRef, useState } from 'react';
import './page3.css';

export default function Page3() {
  const titleRef = useRef(null);
  const [titleWidth, setTitleWidth] = useState(0);
  const [hoverTop, setHoverTop] = useState(false);
  const [hoverBottom, setHoverBottom] = useState(false);

  // ✅ title의 width를 실시간으로 추적
  useEffect(() => {
    const updateWidth = () => {
      if (titleRef.current) {
        setTitleWidth(titleRef.current.offsetWidth);
      }
    };
    updateWidth();

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  return (
   
    <div className="hero-root" style={{ '--title-width': `${titleWidth}px` }}>
      {/* ✅ 상단 hero 섹션 */}
      <section className="hero-top">
        <video
          className="hero-bg-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source src={require('../images/home2.mp4')} type="video/mp4" />
        </video>

        <div className="hero-top-content">
          <h1 className="hero-title" ref={titleRef}>
          MISSION
          </h1>
          <p className="hero-desc">
          "우리는 작가님의 아틀리에를 창작의 철학이 담긴 수익화 공간으로 확장하고, <br />
           감성 AI 기반의 작품 판매를 통해 잠재 컬렉터의 심장까지 연결합니다. 작가님의 작품이 <br />
            '쉽게 연결, 오래 기억'되는 것을 넘어, 데이터 기반의 합리적인 가치를 확보하고 지속 가능한 <br />
                  수입원으로 자리 잡도록 지원하는 것이 우리의 유일한 사명입니다."       <br />
                  작가님이 창작에만 전념할 수 있는 아트 생태계의 Next Era를 실현합니다.
          </p>
        </div>
      </section>

      {/* ✅ 중간 섹션 (상단 애니메이션 적용) */}
      <section
        className="hero-angle-section"
        onMouseEnter={() => setHoverTop(true)}
        onMouseLeave={() => setHoverTop(false)}
      >
        <div className="hero-left-flex">
          <span className={`hero-main-txt ${hoverTop ? 'expanded' : ''}`}>
          Emotional-AI
          </span>
          <div className="hero-left-icon">
            <div className="hero-left-icon-inner"></div>
          </div>
        </div>
      </section>

      {/* ✅ 하단 섹션 (하단 애니메이션 적용) */}
      <section
        className="hero-angle-section bottom"
        onMouseEnter={() => setHoverBottom(true)}
        onMouseLeave={() => setHoverBottom(false)}
      >
        <div className="hero-btm-left">
          <div className="hero-btm-icon-inner"></div>
        </div>
        <div className={`hero-btm-main ${hoverBottom ? 'expanded' : ''}`}>
        Atelier Tour & Art Commerce
        </div>
      </section>
    </div>
  );
}
