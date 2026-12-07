import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { api } from '../api/apiClient';
import PageLoader from '../../components/feedback/PageLoader';

const NavigationLoaderContext = createContext(null);

const ROUTE_PREFETCHERS = [
  {
    match: (p) => p === '/',
    chunk: () => import('../../features/home/pages/HomePage'),
    queryKey: ['page', 'home'],
    queryFn: api.getHome,
  },
  {
    match: (p) => p === '/about',
    chunk: () => import('../../features/about/pages/AboutPage'),
    queryKey: ['page', 'about'],
    queryFn: api.getAbout,
  },
  {
    match: (p) => p === '/services',
    chunk: () => import('../../features/services/pages/ServicesPage'),
    queryKey: ['page', 'services'],
    queryFn: api.getServices,
  },
  {
    match: (p) => p.startsWith('/services/'),
    chunk: () => import('../../features/services/pages/ServiceDetailPage'),
  },
  {
    match: (p) => p === '/products',
    chunk: () => import('../../features/products/pages/ProductsPage'),
    queryKey: ['page', 'products'],
    queryFn: api.getProducts,
  },
  {
    match: (p) => p === '/projects',
    chunk: () => import('../../features/projects/pages/ProjectsPage'),
    queryKey: ['page', 'projects'],
    queryFn: api.getProjects,
  },
  {
    match: (p) => p.startsWith('/projects/'),
    chunk: () => import('../../features/projects/pages/ProjectDetailPage'),
  },
  {
    match: (p) => p === '/education',
    chunk: () => import('../../features/education/pages/EducationPage'),
    queryKey: ['page', 'education'],
    queryFn: api.getEducation,
  },
  {
    match: (p) => p.startsWith('/education/'),
    chunk: () => import('../../features/education/pages/CourseDetailPage'),
  },
  {
    match: (p) => p === '/careers',
    chunk: () => import('../../features/careers/pages/CareersPage'),
    queryKey: ['page', 'careers'],
    queryFn: api.getCareers,
  },
  {
    match: (p) => p === '/global',
    chunk: () => import('../../features/global/pages/GlobalReachPage'),
    queryKey: ['page', 'global'],
    queryFn: api.getGlobal,
  },
  {
    match: (p) => p === '/blog',
    chunk: () => import('../../features/blog/pages/BlogPage'),
    queryKey: ['page', 'blog'],
    queryFn: api.getBlog,
  },
  {
    match: (p) => p.startsWith('/blog/'),
    chunk: () => import('../../features/blog/pages/BlogPostPage'),
  },
  {
    match: (p) => p === '/contact',
    chunk: () => import('../../features/contact/pages/ContactPage'),
    queryKey: ['page', 'contact'],
    queryFn: api.getContact,
  },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function NavigationLoaderProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const [isNavigating, setIsNavigating] = useState(false);
  const navIdRef = useRef(0);

  const navigateWithLoader = useCallback(
    async (target) => {
      if (!target) return;

      if (target.startsWith('/#')) {
        const hash = target.slice(1);
        if (location.pathname === '/') {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }

      if (target === location.pathname && !target.includes('#')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const currentNavId = ++navIdRef.current;
      setIsNavigating(true);

      const targetPath = target.startsWith('/#') ? '/' : target.split('#')[0];
      const matcher = ROUTE_PREFETCHERS.find((r) => r.match(targetPath));

      const tasks = [sleep(240)];
      if (matcher?.chunk) {
        tasks.push(matcher.chunk().catch(() => {}));
      }
      if (matcher?.queryKey && matcher?.queryFn) {
        tasks.push(
          queryClient
            .prefetchQuery({
              queryKey: matcher.queryKey,
              queryFn: matcher.queryFn,
              staleTime: 30_000,
            })
            .catch(() => {})
        );
      }

      await Promise.race([Promise.all(tasks), sleep(1800)]);

      if (navIdRef.current !== currentNavId) return;

      if (target.startsWith('/#')) {
        const hash = target.slice(1);
        navigate('/');
        setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        navigate(target);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      await sleep(80);
      if (navIdRef.current === currentNavId) {
        setIsNavigating(false);
      }
    },
    [location.pathname, navigate, queryClient]
  );

  return (
    <NavigationLoaderContext.Provider value={{ isNavigating, navigateWithLoader }}>
      {children}
      {isNavigating && <PageLoader />}
    </NavigationLoaderContext.Provider>
  );
}

export function useNavigationLoader() {
  return useContext(NavigationLoaderContext);
}
