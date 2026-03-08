import { useQuery } from "@tanstack/react-query";
import { fetchSeasonBadge } from "@/api/leagues";

export function useSeasonBadge(leagueId: string | null) {
	const {
		data: badgeUrl,
		isPending,
		error,
	} = useQuery<string | null>({
		queryKey: ["seasonBadge", leagueId],
		queryFn: async () => {
			const seasons = await fetchSeasonBadge(leagueId!);
			const latest = seasons.findLast((s) => s.strBadge != null);
			return latest?.strBadge ?? null;
		},
		enabled: !!leagueId,
		staleTime: 5 * 60 * 1000,
	});

	return { badgeUrl: badgeUrl ?? null, isPending, error };
}
