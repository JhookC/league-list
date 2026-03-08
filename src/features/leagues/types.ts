/** League object matching TheSportsDB "all_leagues" API response shape. */
export type League = {
	idLeague: string;
	strLeague: string;
	strSport: string;
	strLeagueAlternate: string | null;
};

/** Extended league with discovery metadata (mocked for fields the API doesn't provide). */
export type LeagueWithMeta = League & {
	logoUrl: string | null;
	sportIcon: string;
	popularity: number;
	description: string | null;
	isFeatured: boolean;
};

export type SortOption = "popular" | "a-z" | "z-a";
