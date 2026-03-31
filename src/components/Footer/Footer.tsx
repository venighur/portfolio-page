import React from 'react';
import './Footer.scss'

function Footer() {
  return (
    <div className="footer">
      <a href="#about">обо мне</a>
      <a href="#portfolio">мои работы</a>
      <div className="footer__socials">
        <a href="https://t.me/ivan_ivanov" target="_blank">telegram</a>
        <a href="https://vk.com/ivan_ivanov" target="_blank">вконтакте</a>
      </div>
    </div>
  );
}

export default Footer;