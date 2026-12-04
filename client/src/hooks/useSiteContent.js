import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../app/api/apiClient';

export function useSiteContent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tabLoading, setTabLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    api
      .getContent()
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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
    data,
    loading: loading || tabLoading,
    error,
    navigateWithLoader,
  };
}
