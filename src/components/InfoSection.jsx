import React from 'react';
import { Link } from 'react-router-dom';
import FadeInOnScroll from './FadeInOnScroll'; 

export default function InfoSection({ 
  layout, 
  title, 
  subtitle, 
  description, 
  buttonText, 
  buttonLink, 
  imageUrl, 
  imageAlt,
  isParallax 
}) {
  
  const layoutClass = `layout-${layout || 'left'}`; 
  
  const sectionStyle = {
    backgroundImage: `url(${imageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center' 
  };

  if (isParallax) {
    sectionStyle.backgroundAttachment = 'fixed';
  }
  
  return (
    <FadeInOnScroll>
      <section 
        className={`info-section ${layoutClass}`} 
        style={sectionStyle} 
      >
        <div className="info-section-overlay"></div> {}
        <div className="container">
          <div className="info-section-content">
            {}
            <div className="info-card">
              <span className="info-card-subtitle">{subtitle}</span>
              <h2 className="info-card-title">{title}</h2>
              <div className="info-card-divider"></div> {}
              <p className="info-card-description">{description}</p>
              <Link to={buttonLink} className="btn btn-primary">
                {buttonText}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </FadeInOnScroll>
  );
}