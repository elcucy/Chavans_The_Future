import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { ChatWidget } from './components/ChatWidget';
import { EdgeAssessment } from './components/EdgeAssessment';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'edge-assessment'>('home');

  const handleNavigation = (page: string) => {
    if (page === 'edge-assessment' || page === 'home') {
      setCurrentPage(page as 'home' | 'edge-assessment');
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onNavigate={handleNavigation} />
      
      {currentPage === 'home' ? (
        <>
          <Hero />
          <Services />
          
          {/* Placeholder sections for navigation targets */}
          <section id="ai" className="h-0"></section>
          <section id="intelligent-infrastructure" className="h-0"></section>
          <section id="security" className="h-0"></section>
          <section id="resources" className="h-0"></section>
          <section id="pricing" className="h-0"></section>
          
          <Contact />
        </>
      ) : (
        <>
           <EdgeAssessment />
           <Contact />
        </>
      )}

      <ChatWidget />
      
      <footer className="bg-slate-900 text-slate-500 py-8 border-t border-slate-800 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Chavans. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;