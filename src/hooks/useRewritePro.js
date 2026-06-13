import { useUser } from '@clerk/clerk-react';

export function useRewritePro() {
  const { user, isLoaded } = useUser();
  const meta = user?.publicMetadata ?? {};

  return {
    isLoaded,
    isPro: meta.status === 'active',
    isMax: meta.status === 'active' && meta.plan === 'max',
    plan: meta.plan ?? 'free',
  };
}
