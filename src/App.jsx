import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import DesktopNav from './components/DesktopNav';
import BottomNav from './components/BottomNav';
import SidebarDrawer from './components/SidebarDrawer';

import HomePage from './pages/HomePage';
import BrowseSchemesPage from './pages/BrowseSchemesPage';
import SchemeDetailsPage from './pages/SchemeDetailsPage';
import AiVoiceAssistantPage from './pages/AiVoiceAssistantPage';
import EligibilityCheckerPage from './pages/EligibilityCheckerPage';
import DocumentChecklistPage from './pages/DocumentChecklistPage';
import SavedSchemesPage from './pages/SavedSchemesPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#222222] flex flex-col antialiased selection:bg-[#F5B91B] selection:text-[#172554]">
      {/* Top Header */}
      <Header onOpenMenu={() => setDrawerOpen(true)} />

      {/* Desktop Navigation Bar */}
      <DesktopNav />

      {/* Slide-over Drawer Menu */}
      <SidebarDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<BrowseSchemesPage />} />
          <Route path="/scheme/:id" element={<SchemeDetailsPage />} />
          <Route path="/assistant" element={<AiVoiceAssistantPage />} />
          <Route path="/eligibility" element={<EligibilityCheckerPage />} />
          <Route path="/checklist" element={<DocumentChecklistPage />} />
          <Route path="/saved" element={<SavedSchemesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>

      {/* Mobile Bottom Fixed Navigation (strictly 4 items as requested) */}
      <BottomNav />
    </div>
  );
}
