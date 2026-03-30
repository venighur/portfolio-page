import React from 'react';
import './Header.scss';

function Header() {
  return (
    <header className="header">
      <div className="header__container"></div>
      <div className="header__container">
        <a className="header__link" href="#about">обо мне</a>
        <a className="header__link" href="#portfolio">мои работы</a>
      </div>
    </header>
  );
}

export default Header;