import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Landing from './pages/Landing';
import NematodeList from './pages/NematodeList';
import NematodeDetail from './pages/NematodeDetail';
import Search from './pages/Search';
import Diagnosis from './pages/Diagnosis';
import Analytics from './pages/Analytics';
import Comparison from './pages/Comparison';
import GeoMap from './pages/GeoMap';
import Settings from './pages/Settings';
import Bibliography from './pages/Bibliography';

function App() {
  const isPhdEnabled = import.meta.env.VITE_ENABLE_PHD_FEATURES === 'true';

  return (
    <LanguageProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-black">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/nematodes" element={<NematodeList />} />
              <Route path="/nematodes/:id" element={<NematodeDetail />} />
              <Route path="/search" element={<Search />} />
              <Route path="/diagnosis" element={<Diagnosis />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/bibliography" element={<Bibliography />} />
              
              {isPhdEnabled ? (
                <>
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/map" element={<GeoMap />} />
                  <Route path="/comparison" element={<Comparison />} />
                </>
              ) : (
                <>
                  <Route path="/analytics" element={<Navigate to="/" />} />
                  <Route path="/map" element={<Navigate to="/" />} />
                  <Route path="/comparison" element={<Navigate to="/" />} />
                </>
              )}
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
