import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../app/api/apiClient';
import { useNavigationLoader } from '../app/navigation/NavigationLoaderContext';
import { FALLBACK_DATA } from '../data/fallbackData';

function inferDomainKey(fetcher, pathname) {
  if (fetcher === api.getHome) return 'home';
  if (fetcher === api.getAbout) return 'about';
  if (fetcher === api.getServices) return 'services';
  if (fetcher === api.getProducts) return 'products';
  if (fetcher === api.getProjects) return 'projects';
  if (fetcher === api.getEducation) return 'education';
  if (fetcher === api.getGlobal) return 'global';
  if (fetcher === api.getBlog) return 'blog';
  if (fetcher === api.getContact) return 'contact';
  if (fetcher === api.getCareers) return 'careers';
  if (pathname.startsWith('/services/')) return 'services';
  if (pathname.startsWith('/projects/')) return 'projects';
  if (pathname.startsWith('/blog/')) return 'blog';
  return pathname || 'page';
}

function resolveFallbackForRoute(domainKey, pathname) {
  if (pathname.startsWith('/services/')) {
    const slug = decodeURIComponent(pathname.replace('/services/', '').split('/')[0] || '');
    const allServices = FALLBACK_DATA.services?.services || [];
    const service = allServices.find((s) => s.slug === slug || String(s.id) === slug) || null;
    return service ? { service, allServices } : null;
  }
  if (pathname.startsWith('/projects/')) {
    const slug = decodeURIComponent(pathname.replace('/projects/', '').split('/')[0] || '');
    const allProjects = FALLBACK_DATA.projects?.projects || [];
    const project = allProjects.find((p) => p.slug === slug || String(p.id) === slug) || null;
    if (!project) return null;
    const related = allProjects.filter((p) => p.id !== project.id).slice(0, 3);
    return { project, related };
  }
  if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.replace('/blog/', '').split('/')[0] || '');
    const allPosts = FALLBACK_DATA.blog?.posts || [];
    const post = allPosts.find((b) => b.slug === slug || String(b.id) === slug) || null;
    if (!post) return null;
    const related = allPosts.filter((b) => b.id !== post.id).slice(0, 3);
    return { post, related };
  }
  return FALLBACK_DATA[domainKey] || null;
}

/**
 * Fetches page data + shared brand/contact layout via TanStack Query
 * with automatic real-time Socket.IO cache invalidation and offline fallback data.
 */
export function usePageData(fetcher) {
  const navigate = useNavigate();
  const location = useLocation();
  const navLoader = useNavigationLoader();

  const domainKey = inferDomainKey(fetcher, location.pathname);
  const isDetailPage =
    location.pathname.startsWith('/blog/') ||
    location.pathname.startsWith('/projects/') ||
    location.pathname.startsWith('/services/');

  const pageQuery = useQuery({
    queryKey: isDetailPage ? ['page', domainKey, location.pathname] : ['page', domainKey],
    queryFn: fetcher,
  });

  const brandQuery = useQuery({
    queryKey: ['page', 'brand'],
    queryFn: api.getBrand,
    staleTime: 60_000,
  });

  const contactQuery = useQuery({
    queryKey: ['page', 'contact'],
    queryFn: api.getContact,
    staleTime: 60_000,
  });

  const navigateWithLoader = useCallback(
    (target) => {
      if (navLoader?.navigateWithLoader) {
        navLoader.navigateWithLoader(target);
        return;
      }
      if (!target) return;
      if (target.startsWith('/#')) {
        const hash = target.slice(1);
        if (location.pathname !== '/') {
          navigate('/');
          setTimeout(() => {
            document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        } else {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
      navigate(target);
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [location.pathname, navLoader, navigate]
  );

  const loading = pageQuery.isLoading || brandQuery.isLoading || contactQuery.isLoading;

  const fallbackPageData = pageQuery.isError ? resolveFallbackForRoute(domainKey, location.pathname) : null;
  const resolvedData = pageQuery.data || fallbackPageData || null;
  const resolvedBrand = brandQuery.data?.settings || (brandQuery.isError ? FALLBACK_DATA.brand?.settings : null) || null;
  const resolvedContactData = contactQuery.data || (contactQuery.isError ? FALLBACK_DATA.contact : null);

  // Only surface an error if neither live data nor fallback data is available
  const error = !resolvedData && pageQuery.error ? pageQuery.error.message : '';

  return {
    data: resolvedData,
    brand: resolvedBrand,
    contact: resolvedContactData?.settings || null,
    footerServices: resolvedContactData?.services || [],
    loading,
    error,
    navigateWithLoader,
  };
}
