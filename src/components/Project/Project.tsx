import React, { useState } from 'react';
import Carousel from '../Carousel';
import { IProject } from '../../models';
import './Project.scss';

type Props = {
  project: IProject;
}

function Project({ project }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="project">
      <div className={`project__expanded ${expanded ? 'show' : ''}`}>
        <div className="project__header">
          <button className="button" type="button" onClick={() => setExpanded(false)}>
            <span className="material-symbols-outlined project__close">close</span>
          </button>
        </div>
        <div className="project__content">
          <Carousel images={project.img} />
          <div className="project__info">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        </div>
      </div>
      <button type="button" className="button project__scale" onClick={() => setExpanded(true)}>
        <img src={project.img[0]} alt={project.name} />
      </button>
      <h3>{project.name}</h3>
    </div>
  );
}

export default Project;
