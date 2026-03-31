import React, { useState } from 'react';
import './Carousel.scss';

type Props = {
  images: string[];
};

function Carousel({ images }: Props) {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="carousel__container">
      <div className="carousel__wrapper">
        {images.map((item, i) => (
          <div key={`slide-${i}`} id={`slide-${i}`} className="carousel__item">
            <a
              className="carousel__arrow carousel__arrow--back"
              href={`#slide-${i === 0 ? images.length - 1 : i - 1}`}
              onClick={() => setActiveSlide(i === 0 ? images.length - 1 : i - 1)}>
              <span className="material-symbols-outlined">
                arrow_back_ios_new
              </span>
            </a>
            <img src={item} alt={item} />
            <a
              className="carousel__arrow carousel__arrow--forward"
              href={`#slide-${i === images.length - 1 ? 0 : i + 1}`}
              onClick={() => setActiveSlide(i === images.length - 1 ? 0 : i + 1)}>
              <span className="material-symbols-outlined">
                arrow_forward_ios
              </span>
            </a>
          </div>
        ))}
      </div>
      <div className="carousel__navigation">
        {images.map((img, i) => (
          <a
            key={img}
            className={`carousel__link ${i === activeSlide ? 'active' : ''}`}
            href={`#slide-${i}`}
            onClick={() => setActiveSlide(i)}>
            <img src={img} alt={img} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Carousel;