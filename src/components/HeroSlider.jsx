import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 

const slidesData = [
  {
    imgUrl: '/kue3.jpg', 
    title: 'Ciptakan Momen Manis Anda',
    subtitle: 'Temukan koleksi kue, pastry, dan hidangan penutup terbaik kami.',
    buttonText: 'Lihat Koleksi',
    buttonLink: '/shop' 
  },
  {
  
    imgUrl: '/kue1.jpg', 
    title: 'Kue Impian Anda, Jadi Nyata',
    subtitle: 'Pesan kue kustom untuk ulang tahun, pernikahan, atau acara spesial Anda.',
    buttonText: 'Pesan Sekarang',
    buttonLink: '/custom-cake' 
  },
  {
 
    imgUrl: '/kue6.jpg', 
    title: 'Selalu Hangat, Selalu Lezat',
    subtitle: 'Dibuat setiap hari hanya dengan bahan-bahan pilihan terbaik.',
    buttonText: 'Belanja Sekarang',
    buttonLink: '/shop'
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sliderInterval = setInterval(nextSlide, 5000); 
    return () => clearInterval(sliderInterval);
  }, []);

  return (
    <section className="hero">
      {slidesData.map((slide, index) => {
        
        const parallaxYOffset = scrollY * 0.4;
        
        return (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ 
              backgroundImage: `url(${slide.imgUrl})`,
              backgroundPosition: `center ${parallaxYOffset}px`
            }}
          >
            <div className="slide-content">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              {}
              <Link to={slide.buttonLink} className="btn btn-primary">
                {slide.buttonText}
              </Link>
            </div>
          </div>
        );
      })}

      <div className="slider-nav">
        <button id="prevSlide" onClick={prevSlide}>&larr;</button>
        <button id="nextSlide" onClick={nextSlide}>&rarr;</button>
      </div>
    </section>
  );
}