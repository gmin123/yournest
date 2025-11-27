import React, { useState } from "react";
import "./sidebtn.css";

export default function Sidebtn({ onPageChange }) {
  const [active, setActive] = useState("HOME");
  const menuItems = ["HOME", "MISSION", "PARTNERSHIP",  "INNOVATION", "ROADMAP","FAQ"];

  // ✅ 각 메뉴에 대응되는 페이지 인덱스 직접 지정
  const pageMap = {
    HOME: 0,
    MISSION: 1,
    PARTNERSHIP: 2,
    INNOVATION: 3,
    ROADMAP: 6,
    FAQ: 7,
  };
  

  const handleClick = (item) => {
    setActive(item);
    if (onPageChange && pageMap[item] !== undefined) {
      onPageChange(pageMap[item]); // ✅ 지정된 페이지 번호로 이동
    }
  };

  return (
    <nav className="side-nav">
      {menuItems.map((item) => (
        <div
          key={item}
          className={`nav-item ${active === item ? "active" : ""}`}
          onClick={() => handleClick(item)}
        >
          <div className="shape-wrapper">
            <div className="active-shape"></div>
          </div>
          <span className="label">{item}</span>
        </div>
      ))}
    </nav>
  );
}
