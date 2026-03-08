import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import { enrichLeagues } from "@/data/mockLeagueDetails";
import type { DataSource } from "@/shared/components/DataSourceToggle";
import { useFavorites } from "../hooks/useFavorites";
import { useLeagueFilters } from "../hooks/useLeagueFilters";
import { useLeagues } from "../hooks/useLeagues";
import type { LeagueWithMeta, SortOption } from "../types";

interface LeagueContextValue {
	leagues: LeagueWithMeta[];
	filtered: LeagueWithMeta[];
	sports: { value: string; label: string }[];
	isLoading: boolean;
	isFilterPending: boolean;
	searchInput: string;
	setSearch: (value: string) => void;
	selectedSport: string;
	setSport: (value: string) => void;
	sortBy: SortOption;
	setSortBy: (value: SortOption) => void;
	showFavoritesOnly: boolean;
	toggleFavoritesOnly: () => void;
	clearFilters: () => void;
	favoriteIds: Set<string>;
	toggleFavorite: (id: string) => void;
	dataSource: DataSource;
	setDataSource: (source: DataSource) => void;
}

const LeagueContext = createContext<LeagueContextValue | null>(null);

export function LeagueProvider({ children }: { children: ReactNode }) {
	const [dataSource, setDataSource] = useState<DataSource>("api");

	const { leagues, isPending: isLoading } = useLeagues(dataSource);
	const enrichedLeagues = useMemo(() => enrichLeagues(leagues), [leagues]);
	const { favorites, toggle: toggleFavorite } = useFavorites();
	const favoriteIds = useMemo(() => new Set(favorites), [favorites]);

	const {
		filtered,
		sports,
		searchInput,
		setSearch,
		selectedSport,
		setSport,
		isPending: isFilterPending,
		sortBy,
		setSortBy,
		showFavoritesOnly,
		toggleFavoritesOnly,
	} = useLeagueFilters(enrichedLeagues, favoriteIds);

	const clearFilters = useMemo(
		() => () => {
			setSearch("");
			setSport("all");
			setSortBy("popular");
			if (showFavoritesOnly) toggleFavoritesOnly();
		},
		[setSearch, setSport, setSortBy, showFavoritesOnly, toggleFavoritesOnly],
	);

	const value = useMemo<LeagueContextValue>(
		() => ({
			leagues: enrichedLeagues,
			filtered,
			sports,
			isLoading,
			isFilterPending,
			searchInput,
			setSearch,
			selectedSport,
			setSport,
			sortBy,
			setSortBy,
			showFavoritesOnly,
			toggleFavoritesOnly,
			clearFilters,
			favoriteIds,
			toggleFavorite,
			dataSource,
			setDataSource,
		}),
		[
			enrichedLeagues,
			filtered,
			sports,
			isLoading,
			isFilterPending,
			searchInput,
			setSearch,
			selectedSport,
			setSport,
			sortBy,
			setSortBy,
			showFavoritesOnly,
			toggleFavoritesOnly,
			clearFilters,
			favoriteIds,
			toggleFavorite,
			dataSource,
		],
	);

	return <LeagueContext.Provider value={value}>{children}</LeagueContext.Provider>;
}

export function useLeagueContext(): LeagueContextValue {
	const context = useContext(LeagueContext);
	if (!context) {
		throw new Error("useLeagueContext must be used within a LeagueProvider");
	}
	return context;
}
