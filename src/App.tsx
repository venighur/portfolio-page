import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import { IProject, IData } from './models';
import './App.scss';

function App() {
  const [portfolio, setPortfolio] = useState<IProject[]>([]);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch('/data.json');
      const json: IData = await response.json();
      setPortfolio(json.portfolio);
    }

    fetchData();
  }, []);

  return (
    <div>
      <Header />
      <About />
      <Portfolio portfolio={portfolio} />
      <Footer />
    </div>
  );
}

export default App;