import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import type { LeagueWithMeta, SortOption } from "../types";

type FuseClass = typeof import("fuse.js").default;

let FuseModule: FuseClass | null = null;
const fuseReadyPromise = import("fuse.js").then((m) => {
	FuseModule = m.default;
});

const FUSE_OPTIONS = {
	threshold: 0.4,
	keys: ["strLeague", "strSport", "strLeagueAlternate"],
	ignoreLocation: true,
	shouldSort: true,
	minMatchCharLength: 2,
};

export function useLeagueFilters(leagues: LeagueWithMeta[], favoriteIds?: Set<string>) {
	const [searchInput, setSearchInput] = useState("");
	const [selectedSport, setSelectedSport] = useState("all");
	const [sortBy, setSortBy] = useState<SortOption>("popular");
	const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
	const [isPending, startTransition] = useTransition();
	const [fuseLoaded, setFuseLoaded] = useState(FuseModule !== null);

	useEffect(() => {
		if (!fuseLoaded) {
			fuseReadyPromise.then(() => setFuseLoaded(true));
		}
	}, [fuseLoaded]);

	const debouncedSearch = useDebounce(searchInput, 300);

	const sports = useMemo(() => {
		const unique = [...new Set(leagues.map((l) => l.strSport))].sort();
		return unique.map((s) => ({ value: s, label: s }));
	}, [leagues]);

	const fuseIndex = useMemo(() => {
		if (!fuseLoaded || !FuseModule) return null;
		return new FuseModule(leagues, FUSE_OPTIONS);
	}, [leagues, fuseLoaded]);

	const toggleFavoritesOnly = useCallback(() => {
		setShowFavoritesOnly((prev) => !prev);
	}, []);

	const filtered = useMemo(() => {
		let result = leagues;

		if (debouncedSearch.length >= 2 && fuseIndex) {
			result = fuseIndex.search(debouncedSearch).map((r) => r.item);
		}

		if (selectedSport !== "all") {
			result = result.filter((l) => l.strSport === selectedSport);
		}

		if (showFavoritesOnly && favoriteIds) {
			result = result.filter((l) => favoriteIds.has(l.idLeague));
		}

		if (sortBy === "a-z") {
			result = [...result].sort((a, b) => a.strLeague.localeCompare(b.strLeague));
		} else if (sortBy === "z-a") {
			result = [...result].sort((a, b) => b.strLeague.localeCompare(a.strLeague));
		} else if (sortBy === "popular") {
			result = [...result].sort((a, b) => b.popularity - a.popularity);
		}

		return result;
	}, [leagues, debouncedSearch, selectedSport, fuseIndex, showFavoritesOnly, favoriteIds, sortBy]);

	const setSport = useCallback((value: string) => {
		startTransition(() => {
			setSelectedSport(value);
		});
	}, []);

	return {
		filtered,
		sports,
		searchInput,
		setSearch: setSearchInput,
		selectedSport,
		setSport,
		isPending,
		sortBy,
		setSortBy,
		showFavoritesOnly,
		toggleFavoritesOnly,
	};
}
