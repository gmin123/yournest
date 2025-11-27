import React, { useRef, useState, useEffect } from 'react';
import './styles/home.css';

import EngPage1 from './engpages/Engpage1';
import EngPage2 from './engpages/Engpage2';
import EngPage3 from './engpages/Engpage3';
import EngPage4 from './engpages/Engpage4';
import EngPage5 from './engpages/Engpage5';
import EngPage6 from './engpages/Engpage6';
import EngPage7 from './engpages/Engpage7';
import EngPage8 from './engpages/Engpage8';
import Sidebtn from './nav/sidebtn';

export default function EngHome() {
  const scrollRef = useRef(null);
  const containerRef = useRef(null);

  const [scrollX, setScrollX] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 750);
useEffect(() => {
  const handleHash = () => {
    if (window.location.hash === "#page1") {
      setTimeout(() => scrollToPage(0), 80); 
    }
  };

  // 최초 로딩 + 이후 hash 변경 모두 대응
  handleHash();
  window.addEventListener("hashchange", handleHash);

  return () => window.removeEventListener("hashchange", handleHash);
}, []);

  /* 🔥 모바일 여부 체크 */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 750);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* 🔥 데스크탑에서만 휠 → 가로 스크롤 */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || isMobile) return;

    const SCROLL_SPEED = 6;

    const onWheel = (e) => {
      e.preventDefault();
      el.scrollLeft += e.deltaY * SCROLL_SPEED;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [isMobile]);

  /* 🔥 사이즈 업데이트 */
  useEffect(() => {
    const updateSizes = () => {
      if (containerRef.current && scrollRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
        setMaxScroll(scrollRef.current.scrollWidth - scrollRef.current.clientWidth);
      }
    };

    updateSizes();
    window.addEventListener('resize', updateSizes);

    const el = scrollRef.current;
    const onScroll = () => setScrollX(el.scrollLeft);
    el.addEventListener('scroll', onScroll);

    return () => {
      window.removeEventListener('resize', updateSizes);
      el.removeEventListener('scroll', onScroll);
    };
  }, []);

  /* 🔥 진행바 */
  const barWidth = containerWidth * 0.1;
  const progress = maxScroll ? scrollX / maxScroll : 0;
  const maxBarLeft = containerWidth - barWidth;
  const barLeft = maxBarLeft * progress;

  /* 🔥 사이드버튼 → 특정 페이지로 이동 */
  const scrollToPage = (pageIndex) => {
    if (!scrollRef.current) return;
    const targetX = pageIndex * containerWidth;
    scrollRef.current.scrollTo({
      left: targetX,
      behavior: "smooth",
    });
  };

  return (
    <>
      {!isMobile && <Sidebtn onPageChange={scrollToPage} />}

      <div className="page-container" ref={containerRef}>
        <div className="scroll-wrapper" ref={scrollRef}>

          <div className="content-box "><EngPage1 /></div>
          <div className="content-box"><EngPage2 /></div>
          <div className="content-box"><EngPage3 /></div>
          <div className="content-box"><EngPage4 /></div>
          <div className="content-box"><EngPage5 /></div>
          <div className="content-box" ><EngPage6/></div>
          <div className="content-box"><EngPage7 /></div>
          <div className="content-box"><EngPage8 /></div>

</div>
        {/* 진행바 */}
        {!isMobile && (
          <div className="homebarbox">
            <div
              className="moving-bar-track"
              style={{
                width: `${barWidth}px`,
                left: `${barLeft}px`,
              }}
            >
              <div className="moving-bar-thumb" />
            </div>
          </div>
        )}
      </div>
          {!isMobile && (
        <button
          className="floating-artist-btn"
          onClick={() => {
            window.location.href = "https://urnest.space/login";
          }}
        >
      Join as an Artist
        </button>
      )}
    </>
  );
}
