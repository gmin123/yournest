import React, { useEffect, useRef, useState } from 'react';
import './Engpage3.css';

export default function EngPage3() {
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
          “Our mission is to expand your atelier into a meaningful, revenue-generating <br />
           creative space and connect your artworks to the hearts of potential collectors <br />
            through Emotion AI. We help your work become not only easily discoverable and deeply <br />
             memorable but also anchored in data-driven value, establishing a sustainable income <br />
              model for your artistic career.”

We create a Next Era of the art ecosystem—where artists can focus solely on creation.    </p>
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
