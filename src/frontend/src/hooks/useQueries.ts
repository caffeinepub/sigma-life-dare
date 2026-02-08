import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Category, Difficulty, ContentType, UserRole, type TruthOrDare, type UserProfile } from '../backend';

export function useGetAllContent() {
  const { actor, isFetching } = useActor();

  return useQuery<TruthOrDare[]>({
    queryKey: ['content', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContent();
    },
    enabled: !!actor && !isFetching,
    staleTime: Infinity, // Content doesn't change often
  });
}

export function useGetContentByFilters(
  category: Category | null,
  difficulty: Difficulty,
  contentType: ContentType
) {
  const { actor, isFetching } = useActor();

  return useQuery<TruthOrDare[]>({
    queryKey: ['content', 'filtered', category, difficulty, contentType],
    queryFn: async () => {
      if (!actor) return [];
      
      if (category) {
        return actor.getContentByFilters(category, difficulty, contentType);
      } else {
        // Get all content of the type and difficulty
        const allContent = await actor.getAllContent();
        return allContent.filter(
          (item) => item.difficulty === difficulty && item.contentType === contentType
        );
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDailyChallenge() {
  const { actor, isFetching } = useActor();

  return useQuery<TruthOrDare | null>({
    queryKey: ['dailyChallenge', new Date().toDateString()],
    queryFn: async () => {
      if (!actor) return null;
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const today = days[new Date().getDay()];
      return actor.getDailyChallenge(today);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 60, // Cache for 1 hour
  });
}

export function useReportContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ contentId, reason }: { contentId: bigint; reason: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.reportContent(contentId, reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });
}

export function useInitializeContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addInitialContent();
      await actor.addInitialDailyChallenges();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
      queryClient.invalidateQueries({ queryKey: ['dailyChallenge'] });
    },
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserRole>({
    queryKey: ['currentUserRole'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetAdminMetrics() {
  const { actor, isFetching } = useActor();

  return useQuery<{
    totalUsers: bigint;
    totalRevenue: number;
    revenuePerUser: number;
  }>({
    queryKey: ['adminMetrics'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      
      const [totalUsers, totalRevenue, revenuePerUser] = await Promise.all([
        actor.getTotalUsers(),
        actor.getTotalRevenue(),
        actor.getRevenuePerUser(),
      ]);

      return {
        totalUsers,
        totalRevenue,
        revenuePerUser,
      };
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000, // Refetch every 30 seconds for real-time updates
  });
}
