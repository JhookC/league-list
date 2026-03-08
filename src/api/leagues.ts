import type { SeasonBadge } from "@/features/badge/types";
import type { League } from "@/features/leagues/types";
import { apiFetch } from "./client";

type AllLeaguesResponse = {
	leagues: League[] | null;
};

type SeasonBadgeResponse = {
	seasons: SeasonBadge[] | null;
};

export async function fetchAllLeagues(): Promise<League[]> {
	const data = await apiFetch<AllLeaguesResponse>("/all_leagues.php");
	return data.leagues ?? [];
}

export async function fetchSeasonBadge(leagueId: string): Promise<SeasonBadge[]> {
	const data = await apiFetch<SeasonBadgeResponse>(
		`/search_all_seasons.php?badge=1&id=${encodeURIComponent(leagueId)}`,
	);
	return data.seasons ?? [];
}
