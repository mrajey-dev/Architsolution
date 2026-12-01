import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { EcommercePage } from './pages/EcommercePage';
import { AdminPage } from './pages/AdminPage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { BusinessLeadModal } from './components/BusinessLeadModal';
import { SiteContentProvider } from './context/SiteContentContext';

import './styles/global.css';
import './styles/animations.css';

const AppShell = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
    );
  }

  return (
    <>
      <CustomCursor />
      <Navbar />
      <BusinessLeadModal />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ecommerce" element={<EcommercePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
};

export default function App() {
  return (
    <SiteContentProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </SiteContentProvider>
  );
}
