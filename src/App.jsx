import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TabSection from './components/TabSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="font-body-md text-on-surface">
      <Navbar onTabSwitch={setActiveTab} />
      <main>
        <Hero onTabSwitch={setActiveTab} />
        <TabSection activeTab={activeTab} onTabSwitch={setActiveTab} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
