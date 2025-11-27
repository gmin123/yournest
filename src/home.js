import React, { useRef, useState, useEffect } from 'react';
import './styles/home.css';

import Page1 from './pages/page1';
import Page2 from './pages/page2';
import Page3 from './pages/page3';
import Page4 from './pages/page4';
import Page5 from './pages/page5';
import Page6 from './pages/page6';
import Page7 from './pages/page7';
import Page8 from './pages/page8';
import Sidebtn from './nav/sidebtn';

export default function Home() {
  const scrollRef = useRef(null);
  const containerRef = useRef(null);

  const [scrollX, setScrollX] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 750);

  /* 🔥 모바일 여부 체크 */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 750);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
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

  const barWidth = containerWidth * 0.1;
  const progress = maxScroll ? scrollX / maxScroll : 0;
  const maxBarLeft = containerWidth - barWidth;
  const barLeft = maxBarLeft * progress;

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

          <div className="content-box "><Page1 /></div>
          <div className="content-box"><Page2 /></div>
          <div className="content-box"><Page3 /></div>
          <div className="content-box"><Page4 /></div>
          <div className="content-box"><Page5 /></div>
          <div className="content-box" ><Page6/></div>
          <div className="content-box"><Page7 /></div>
          <div className="content-box"><Page8 /></div>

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
          작가 등록하기
        </button>
      )}
    </>
  );
}
