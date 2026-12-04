import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../app/api/apiClient';

/**
 * Fetches only the specific page's endpoint along with lightweight shared brand/contact layout data.
 */
export function usePageData(fetcher) {
  const [pageData, setPageData] = useState(null);
  const [layout, setLayout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tabLoading, setTabLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetcher(), api.getBrand(), api.getContact()])
      .then(([pageRes, brandRes, contactRes]) => {
        if (!active) return;
        setPageData(pageRes);
        setLayout({
          brand: brandRes.settings,
          contact: contactRes.settings,
          services: contactRes.services || [],
        });
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetcher]);

  const navigateWithLoader = useCallback(
    (target) => {
      if (!target) return;
      setTabLoading(true);
      setTimeout(() => {
        if (target.startsWith('/#')) {
          const hash = target.slice(1);
          if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
              document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
              setTabLoading(false);
            }, 220);
          } else {
            document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
            setTabLoading(false);
          }
          return;
        }
        navigate(target);
        window.scrollTo({ top: 0, behavior: 'instant' });
        setTimeout(() => setTabLoading(false), 260);
      }, 240);
    },
    [location.pathname, navigate]
  );

  return {
    data: pageData,
    brand: layout?.brand,
    contact: layout?.contact,
    footerServices: layout?.services || [],
    loading: loading || tabLoading,
    error,
    navigateWithLoader,
  };
}
