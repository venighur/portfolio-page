import React from 'react';
import Project from '../Project/Project';
import { IProject } from '../../models';
import './Portfolio.scss';

type Props = {
  portfolio: IProject[];
};

function Portfolio({ portfolio }: Props) {
  return (
    <div id="portfolio" className="portfolio">
      <h1 className="title">мои работы</h1>
      <div className="portfolio__list">
        {portfolio.map((project, i) => <Project key={`project-${i}`} project={project} />)}
      </div>
    </div>
  );
}

export default Portfolio;