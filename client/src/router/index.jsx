import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PageLoader from '../components/feedback/PageLoader';
import InitialConsultationModal from '../components/feedback/InitialConsultationModal';
import { NavigationLoaderProvider } from '../app/navigation/NavigationLoaderContext';
import ProtectedRoute from '../features/auth/components/ProtectedRoute';

const HomePage = lazy(() => import('../features/home/pages/HomePage'));
const AboutPage = lazy(() => import('../features/about/pages/AboutPage'));
const ServicesPage = lazy(() => import('../features/services/pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('../features/services/pages/ServiceDetailPage'));
const ProductsPage = lazy(() => import('../features/products/pages/ProductsPage'));
const ProjectsPage = lazy(() => import('../features/projects/pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('../features/projects/pages/ProjectDetailPage'));
const EducationPage = lazy(() => import('../features/education/pages/EducationPage'));
const CourseDetailPage = lazy(() => import('../features/education/pages/CourseDetailPage'));
const CareersPage = lazy(() => import('../features/careers/pages/CareersPage'));
const GlobalReachPage = lazy(() => import('../features/global/pages/GlobalReachPage'));
const BlogPage = lazy(() => import('../features/blog/pages/BlogPage'));
const BlogPostPage = lazy(() => import('../features/blog/pages/BlogPostPage'));
const ContactPage = lazy(() => import('../features/contact/pages/ContactPage'));
const AdminLoginPage = lazy(() => import('../features/auth/pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('../features/dashboard/pages/AdminDashboardPage'));

export default function AppRouter() {
  return (
    <BrowserRouter>
      <NavigationLoaderProvider>
        <InitialConsultationModal />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/education/:slug" element={<CourseDetailPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/global" element={<GlobalReachPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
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
        </Suspense>
      </NavigationLoaderProvider>
    </BrowserRouter>
  );
}
