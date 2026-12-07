import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../app/api/apiClient';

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
  if (pathname.startsWith('/services/')) return 'services';
  if (pathname.startsWith('/projects/')) return 'projects';
  if (pathname.startsWith('/blog/')) return 'blog';
  return pathname || 'page';
}

/**
 * Fetches page data + shared brand/contact layout via TanStack Query
 * with automatic real-time Socket.IO cache invalidation.
 */
export function usePageData(fetcher) {
  const navigate = useNavigate();
  const location = useLocation();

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
    [location.pathname, navigate]
  );

  const loading = pageQuery.isLoading || brandQuery.isLoading || contactQuery.isLoading;
  const error =
    pageQuery.error?.message || brandQuery.error?.message || contactQuery.error?.message || '';

  return {
    data: pageQuery.data || null,
    brand: brandQuery.data?.settings || null,
    contact: contactQuery.data?.settings || null,
    footerServices: contactQuery.data?.services || [],
    loading,
    error,
    navigateWithLoader,
  };
}
