import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { enrichLeagues } from "./data/mockLeagueDetails";

const BadgeBottomSheet = lazy(() =>
	import("./features/badge/components/BadgeBottomSheet").then((m) => ({
		default: m.BadgeBottomSheet,
	})),
);
const BadgeModal = lazy(() =>
	import("./features/badge/components/BadgeModal").then((m) => ({ default: m.BadgeModal })),
);

import { useSeasonBadge } from "./features/badge/hooks/useSeasonBadge";
import { HeroCarousel } from "./features/carousel/components/HeroCarousel";
import { RecentWinsTicker } from "./features/discovery/components/RecentWinsTicker";
import { LeagueFilters } from "./features/leagues/components/LeagueFilters";
import { LeagueList } from "./features/leagues/components/LeagueList";
import { useFavorites } from "./features/leagues/hooks/useFavorites";
import { useLeagueFilters } from "./features/leagues/hooks/useLeagueFilters";
import { useLeagues } from "./features/leagues/hooks/useLeagues";
import type { LeagueWithMeta } from "./features/leagues/types";
import { ThemeToggle } from "./shared/components/ThemeToggle";
import { MOBILE_BREAKPOINT } from "./shared/constants";
import { useMediaQuery } from "./shared/hooks/useMediaQuery";

function AppContent() {
	const { leagues, isPending } = useLeagues();
	const enrichedLeagues = useMemo(() => enrichLeagues(leagues), [leagues]);

	const { favorites, toggle: toggleFavorite } = useFavorites();
	const favoriteIds = useMemo(() => new Set(favorites), [favorites]);

	const {
		filtered,
		searchInput,
		setSearch,
		sports,
		selectedSport,
		setSport,
		sortBy,
		setSortBy,
		showFavoritesOnly,
		toggleFavoritesOnly,
	} = useLeagueFilters(enrichedLeagues, favoriteIds);

	const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);
	const { badgeUrl, isPending: isBadgePending } = useSeasonBadge(selectedLeagueId);
	const selectedLeague = useMemo(
		() => enrichedLeagues.find((l) => l.idLeague === selectedLeagueId) ?? null,
		[enrichedLeagues, selectedLeagueId],
	);
	const isMobile = useMediaQuery(MOBILE_BREAKPOINT);

	const handleLeagueClick = useCallback((league: LeagueWithMeta) => {
		setSelectedLeagueId(league.idLeague);
	}, []);

	const handleCloseModal = useCallback(() => {
		setSelectedLeagueId(null);
	}, []);

	return (
		<div className="h-screen flex flex-col bg-(--color-bg) text-(--color-text-primary)">
			<header className="relative shrink-0">
				<div className="absolute inset-0 bg-(--color-bg) border-b border-(--color-border) z-10" />
				<div className="relative mx-auto max-w-5xl px-(--space-4) py-(--space-3) flex items-center justify-between">
					<h1 className="relative z-10 text-xl font-bold sm:text-2xl">League List</h1>
					<div className="relative z-30 flex items-center gap-(--space-3)">
						<ThemeToggle />
					</div>
				</div>
			</header>

			<main className="mx-auto max-w-5xl w-full px-(--space-4) py-(--space-4) flex flex-col gap-(--space-6) flex-1 min-h-0 overflow-x-hidden overflow-y-auto pb-(--space-6)">
				<HeroCarousel onSportSelect={setSport} />

				<RecentWinsTicker />

				<LeagueFilters
					searchInput={searchInput}
					setSearch={setSearch}
					selectedSport={selectedSport}
					setSport={setSport}
					sports={sports}
					sortBy={sortBy}
					setSortBy={setSortBy}
					showFavoritesOnly={showFavoritesOnly}
					toggleFavoritesOnly={toggleFavoritesOnly}
					totalCount={enrichedLeagues.length}
					filteredCount={filtered.length}
				/>

				<div className="flex-1 min-h-0 flex flex-col">
					<LeagueList
						leagues={filtered}
						isLoading={isPending}
						focusedIndex={-1}
						favoriteIds={favoriteIds}
						onLeagueClick={handleLeagueClick}
						onFavoriteToggle={toggleFavorite}
					/>
				</div>
			</main>

			{selectedLeague && (
				<Suspense fallback={null}>
					{isMobile ? (
						<BadgeBottomSheet
							badgeUrl={badgeUrl}
							isPending={isBadgePending}
							leagueName={selectedLeague.strLeague}
							sport={selectedLeague.strSport}
							onClose={handleCloseModal}
						/>
					) : (
						<BadgeModal
							badgeUrl={badgeUrl}
							isPending={isBadgePending}
							leagueName={selectedLeague.strLeague}
							sport={selectedLeague.strSport}
							onClose={handleCloseModal}
						/>
					)}
				</Suspense>
			)}
		</div>
	);
}

function App() {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: { queries: { retry: false } },
			}),
	);

	return (
		<QueryClientProvider client={queryClient}>
			<AppContent />
		</QueryClientProvider>
	);
}

export default App;
