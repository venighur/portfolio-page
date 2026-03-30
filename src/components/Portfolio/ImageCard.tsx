import React, { useState } from 'react';
import { IImage } from '../../models';

type Props = {
  image: IImage;
}

export function ImageCard({ image }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="image-card">
      <div className={`image-card__expanded ${expanded ? 'show' : ''}`}>
        <div className="image-card__header">
          <button className="button" type="button" onClick={() => {}}>
            <span className="material-symbols-outlined image-card__close">fullscreen</span>
          </button>
          <button className="button" type="button" onClick={() => setExpanded(false)}>
            <span className="material-symbols-outlined image-card__close">close</span>
          </button>
        </div>
        <div className="image-card__content">
          <div className="image-card__img">
            <img src={image.img} alt={image.name} />
          </div>
          <div className="image-card__info">
            <h3>{image.name}</h3>
            <p>{image.description}</p>
          </div>
        </div>
      </div>
      <button type="button" className="button image-card__scale" onClick={() => setExpanded(true)}>
        <img src={image.img} alt={image.name} />
      </button>
    </div>
  );
}
