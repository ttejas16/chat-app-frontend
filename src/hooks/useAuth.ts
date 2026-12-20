import { useQuery } from '@tanstack/react-query';
import { getUser } from '../api/auth.api';

export function useAuth() {
  return useQuery({
    queryKey: ['me'],
    queryFn: getUser,
    staleTime: 60_000 * 5,
    retry: false,
  });
}

export function useUser() {
  const { data } = useAuth();
  if (!data) throw new Error('useUser must be called within ProtectedRoute');
  return data;
}
