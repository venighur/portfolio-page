import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import { IAbout, IImage, IData } from './models';
import './App.scss';

function App() {
  const [about, setAbout] = useState<IAbout>({ avatar: '', text: '' });
  const [portfolio, setPortfolio] = useState<IImage[]>([]);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch('/data.json');
      const json: IData = await response.json();
      setAbout(json.about);
      setPortfolio(json.portfolio);
    }

    fetchData();
  }, []);

  return (
    <div>
      <Header />
      <About data={about} />
      <Portfolio portfolio={portfolio} />
      <Footer />
    </div>
  );
}

export default App;