import "./Slider.css";
import { useState } from "react";

import prevButton from "./prevButton.svg";
import nextButton from "./nextButton.svg";

const slides = [
  "https://i.ibb.co/ncrXc2V/1.png",
  "https://i.ibb.co/B3s7v4h/2.png",
  "https://i.ibb.co/ncrXc2V/1.png",
  "https://i.ibb.co/B3s7v4h/2.png",
];

export default function Slider() {
  const [curr, setCurr] = useState(0);

  const prev = () =>
    setCurr(c => (c === 0 ? slides.length - 1 : c - 1));
  const next = () =>
    setCurr(c => (c === slides.length - 1 ? 0 : c + 1));

  return (
    <div className="slider__box">
      <div className="slider__header">
        <h2 className="slider__header-text">
          Примеры наших решений
        </h2>
      </div>

      <div className="slider-images">
        {slides.map((src, idx) => (
          <div
            key={idx}
            className="slider-item"
            style={{ transform: `translateX(-${curr * 100}%)` }}
          >
            <img src={src} alt={`slide-${idx}`} className="slider-item__img" />
          </div>
        ))}
      </div>

      <div className="slider-buttons">
        <button className="slider-button" onClick={prev}>
          <img src={prevButton} alt="prev" />
        </button>

        <button className="slider-button" onClick={next}>
          <img src={nextButton} alt="next" />
        </button>
      </div>
    </div>
  );
}

