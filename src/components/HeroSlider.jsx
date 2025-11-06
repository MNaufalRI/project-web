import React, { useState, useEffect } from 'react';

const slidesData = [
  {
    imgUrl: '',
    title: 'Test',
    subtitle: 'Test',
  },
  {
    imgUrl: '',
    title: 'Test',
    subtitle: 'Test',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);
  };

  useEffect(() => {
    const sliderInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(sliderInterval);
  }, []);

  return (
    <section className="hero">
      {slidesData.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.imgUrl})` }}
        >
          <div className="slide-content">
            <h1>{slide.title}</h1>
            <p>{slide.subtitle}</p>
            <a href="#" className="btn btn-primary">teks</a>
          </div>
        </div>
      ))}

      <div className="slider-nav">
        <button id="prevSlide" onClick={prevSlide}>&larr;</button>
        <button id="nextSlide" onClick={nextSlide}>&rarr;</button>
      </div>
    </section>
  );
}