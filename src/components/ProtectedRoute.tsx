import { Navigate } from 'react-router';
import { tokenStore } from '../api/tokenStore';
import { useAuth } from '../hooks/useAuth';
import { Outlet } from 'react-router';

export default function ProtectedRoute() {
  const { data, isLoading } = useAuth();

  if (!tokenStore.get()) return <Navigate to={'/auth'} />;

  if (isLoading) return <>Loading...</>;

  if (!data) return <Navigate to={'/auth'} />;

  return <Outlet/>;
}
