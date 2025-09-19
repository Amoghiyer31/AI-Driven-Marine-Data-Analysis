import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { RouterProvider, useRouter } from './contexts/RouterContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OceanographyPage from './components/OceanographyPage';

const AppContent: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentPage } = useRouter();

  const renderPage = () => {
    switch (currentPage) {
      case 'ocean':
        return <OceanographyPage />;
      case 'fisheries':
        return <div className="pt-20 p-8 text-center"><h1 className="text-3xl">Fisheries Module Coming Soon</h1></div>;
      case 'edna':
        return <div className="pt-20 p-8 text-center"><h1 className="text-3xl">eDNA Module Coming Soon</h1></div>;
      case 'taxonomy':
        return <div className="pt-20 p-8 text-center"><h1 className="text-3xl">Taxonomy Module Coming Soon</h1></div>;
      case 'visualization':
        return <div className="pt-20 p-8 text-center"><h1 className="text-3xl">Visualization Module Coming Soon</h1></div>;
      case 'api':
        return <div className="pt-20 p-8 text-center"><h1 className="text-3xl">API Documentation Coming Soon</h1></div>;
      case 'dashboard':
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      {renderPage()}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </ThemeProvider>
  );
}

export default App;
