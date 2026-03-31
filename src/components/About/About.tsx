import React from 'react';
import './About.scss';

function About() {
  return (
    <div id="about" className="about">
      <div className="about__personal">
        <h1>иван иванов</h1>
        <p>3D-художник</p>
      </div>
      <div className="about__text">
        <div className="text">
          <h2>коротко обо мне</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut debitis explicabo nobis quae voluptatem!
            Deleniti dolorum enim eos excepturi, facilis odio quam repellendus sit tempora vero?
            Corporis numquam pariatur praesentium.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut debitis explicabo nobis quae voluptatem!
            Deleniti dolorum enim eos excepturi, facilis odio quam repellendus sit tempora vero?
            Corporis numquam pariatur praesentium.
          </p>
        </div>
        <div className="photo">
          <img src="photo.webp" alt="photo" />
        </div>
      </div>
      <div className="about__skills">
        <div>
          <h2>образование</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            <br />
            Amet deleniti eius facere odio qui quia ratione reprehenderit voluptatum. Ad amet ducimus eos id impedit non omnis ratione vero vitae voluptatibus.
          </p>
        </div>
        <div>
          <h2>скиллы</h2>
          <p>
            <span className="underline">Эксперт: </span> ПО1, ПО2
            <br/>
            <span className="underline">Продвинутый пользователь: </span> ПО3, ПО4
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;