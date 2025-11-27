// ✅ 수정된 import
import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import './styles/global.css';

import TopNavigation from './top';
import Home from './home';
import Contact from './form/Contact';
import FormInput from './form/forminput';
import ContactAdmin from './manage/ContactAdmin';
import ArtistAdmin from './manage/artist';
import Sidebtn from './nav/sidebtn';
import Page6 from './pages/page6';
import Page3 from './pages/page3';
import EngHome from './Enghome';

function App() {
  const location = useLocation();

  useEffect(() => {
    const updateScale = () => {
      const baseHeight = 1080;
      const currentHeight = window.innerHeight;
      const scale = currentHeight > baseHeight ? currentHeight / baseHeight : 1;
      document.documentElement.style.setProperty("--scale", scale);
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  // ❌ TopNavigation을 숨길 페이지 목록
  const hideNavRoutes = ["/contact", "/register"];

  const shouldShowNav = !hideNavRoutes.includes(location.pathname);

  return (
    <>
      {/* 🔥 여기서만 조건부 렌더링 */}
      {shouldShowNav && <TopNavigation />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eng" element={<EngHome />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/page" element={<Page3 />} />
        <Route path="/artist" element={<ArtistAdmin />} />
        <Route path="/register" element={<FormInput />} />
        <Route path="/manage" element={<ContactAdmin />} />
      </Routes>
          </>
  );
}

export default App;
