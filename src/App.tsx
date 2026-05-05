/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ImpactPage from './pages/ImpactPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import TrackerPage from './pages/TrackerPage';
import SignupPage from './pages/SignupPage';
import AttendancePage from './pages/AttendancePage';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import FeeApplicationPage from './pages/FeeApplicationPage';
import { AuthProvider } from './lib/AuthProvider';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="impact" element={<ImpactPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="tracker" element={<TrackerPage />} />
            <Route path="signup" element={<SignupPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="apply" element={<FeeApplicationPage />} />
            <Route path="admin/*" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
