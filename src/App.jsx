import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import QuoteModal from './components/QuoteModal';
import WhatsAppButton from './components/WhatsAppButton';

import Preloader from './components/Preloader';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import GalleryPage from './pages/GalleryPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';
import FAQPage from './pages/FAQPage';
import { CMSProvider } from './context/CMSContext';
import AdminDashboard from './admin/AdminDashboard';

function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Wall Texture');
  
  // Theme State (Default: light)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenQuote = (serviceName) => {
    if (serviceName && typeof serviceName === 'string') {
      setSelectedService(serviceName);
    } else {
      setSelectedService('Wall Texture');
    }
    setQuoteModalOpen(true);
  };

  const handleCloseQuote = () => {
    setQuoteModalOpen(false);
  };

  return (
    <CMSProvider>
      <Router>
        <Preloader />
        <ScrollToTop />
        <Routes>
          {/* Standalone Admin Route with Live Split-Screen Dashboard */}
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Public Website Layout */}
          <Route 
            path="*" 
            element={
              <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Header 
                  onOpenQuote={() => handleOpenQuote('Wall Texture')} 
                  theme={theme}
                  onToggleTheme={toggleTheme}
                />
                <main style={{ flexGrow: 1 }}>
                  <Routes>
                    <Route path="/" element={<HomePage onOpenQuote={handleOpenQuote} />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/products" element={<ProductsPage onOpenQuote={handleOpenQuote} />} />
                    <Route path="/product/:productId" element={<ProductDetailPage onOpenQuote={handleOpenQuote} />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/process" element={<ProcessPage />} />
                    <Route path="/contact" element={<ContactPage onOpenQuote={handleOpenQuote} />} />
                    <Route path="/faq" element={<FAQPage onOpenQuote={handleOpenQuote} />} />
                  </Routes>
                </main>
                <Footer onOpenQuote={() => handleOpenQuote('Wall Texture')} />
                
                {/* Floating Action Button */}
                <WhatsAppButton />

                {/* Pop-up Interactive Quote Modal */}
                <QuoteModal 
                  isOpen={quoteModalOpen} 
                  onClose={handleCloseQuote} 
                  selectedService={selectedService} 
                />
              </div>
            }
          />
        </Routes>
      </Router>
    </CMSProvider>
  );
}

export default App;
