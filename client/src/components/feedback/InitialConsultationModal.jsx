import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useIsFetching, useQuery } from '@tanstack/react-query';
import { api } from '../../app/api/apiClient';
import { FALLBACK_DATA } from '../../data/fallbackData';
import ConsultationModal from './ConsultationModal';

/**
 * Opens the consultation modal once on initial app load (for public routes),
 * without re-opening on subsequent client-side navigation back to Home.
 */
export default function InitialConsultationModal() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const hasTriggeredRef = useRef(false);
  const isFetchingPages = useIsFetching({ queryKey: ['page'] });

  const contactQuery = useQuery({
    queryKey: ['page', 'contact'],
    queryFn: api.getContact,
    staleTime: 60_000,
    enabled: !location.pathname.startsWith('/admin'),
  });

  useEffect(() => {
    if (hasTriggeredRef.current) return;
    if (location.pathname.startsWith('/admin')) return;
    if (isFetchingPages > 0 || contactQuery.isLoading) return;

    const timer = setTimeout(() => {
      hasTriggeredRef.current = true;
      setOpen(true);
    }, 400);

    return () => clearTimeout(timer);
  }, [location.pathname, isFetchingPages, contactQuery.isLoading]);

  const services =
    contactQuery.data?.services ||
    (contactQuery.isError ? FALLBACK_DATA.contact?.services : null) ||
    [];

  return <ConsultationModal open={open} onClose={() => setOpen(false)} services={services} />;
}
