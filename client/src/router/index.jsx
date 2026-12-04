import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import HomePage from '../features/home/pages/HomePage';
import AboutPage from '../features/about/pages/AboutPage';
import ServicesPage from '../features/services/pages/ServicesPage';
import ProductsPage from '../features/products/pages/ProductsPage';
import EducationPage from '../features/education/pages/EducationPage';
import ContactPage from '../features/contact/pages/ContactPage';
import AdminLoginPage from '../features/auth/pages/AdminLoginPage';
import ProtectedRoute from '../features/auth/components/ProtectedRoute';
import AdminDashboardPage from '../features/dashboard/pages/AdminDashboardPage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
