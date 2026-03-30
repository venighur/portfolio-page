import React from 'react';
import { ImageCard } from './ImageCard';
import { IImage } from '../../models';
import './Portfolio.scss';

type Props = {
  portfolio: IImage[];
};

function Portfolio({ portfolio }: Props) {
  return (
    <div id="portfolio" className="portfolio">
      <h1 className="title">мои работы</h1>
      <div className="portfolio__list">
        {portfolio.map((image) => <ImageCard key={image.img} image={image} />)}
      </div>
    </div>
  );
}

export default Portfolio;