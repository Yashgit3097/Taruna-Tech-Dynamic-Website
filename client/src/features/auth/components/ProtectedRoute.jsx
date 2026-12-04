import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api, clearToken, getToken } from '../../../app/api/apiClient';

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState(() => (getToken() ? 'checking' : 'unauthenticated'));

  useEffect(() => {
    if (!getToken()) return;
    api
      .me()
      .then(() => setStatus('authenticated'))
      .catch(() => {
        clearToken();
        setStatus('unauthenticated');
      });
  }, []);

  if (status === 'checking') {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center text-slate-400 text-sm">
        Verifying session...
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
