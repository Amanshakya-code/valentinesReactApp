import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import MessagePage from './components/MessagePage';

const App: React.FC = () => {
  const [route, setRoute] = useState<'landing' | 'view'>('landing');
  const [decodedName, setDecodedName] = useState<string>('');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      
      // Check for format: #/val/someUniqueId?name=TheName
      if (hash.startsWith('#/val/')) {
        // Split the hash at the '?' to separate path and query params
        const [path, queryString] = hash.split('?');
        
        // Extract query parameters
        const params = new URLSearchParams(queryString);
        const name = params.get('name');
        
        if (name) {
          setDecodedName(name);
          setRoute('view');
        } else {
          setRoute('landing');
        }
      } else {
        setRoute('landing');
      }
    };

    // Initial check
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden font-sans selection:bg-rose-200">
      <main className="relative w-full h-full">
        {route === 'landing' ? (
          <LandingPage />
        ) : (
          <MessagePage name={decodedName} />
        )}
      </main>
      
      <footer className="fixed bottom-2 w-full text-center text-slate-400/50 text-xs z-0 pointer-events-none">
        Made with ❤️
      </footer>
    </div>
  );
};

export default App;