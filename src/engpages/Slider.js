// Slider.jsx
import React, { useEffect } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import "./slider.css";

export default function Slider({ images = [] }) {
  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "snap",
    renderMode: "performance",
    slides: {
      perView: 5,
      spacing: 20,
    },
  });

  // 🔥 자동재생 (Keen v6 공식 방식)
  useEffect(() => {
    if (!slider) return;

    const interval = setInterval(() => {
      slider.current?.next();
    }, 2500);

    return () => clearInterval(interval);
  }, [slider]);

  return (
    <div className="slider-basic-container">
      <div ref={sliderRef} className="keen-slider slider-basic">
        {images.map((src, i) => (
          <div className="keen-slider__slide slider-card" key={i}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
