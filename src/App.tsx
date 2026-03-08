import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";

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
import { LeagueProvider, useLeagueContext } from "./features/leagues/context/LeagueContext";
import type { League } from "./features/leagues/types";
import { DataSourceToggle } from "./shared/components/DataSourceToggle";
import { ErrorBoundary } from "./shared/components/ErrorBoundary";
import { ThemeToggle } from "./shared/components/ThemeToggle";
import { MOBILE_BREAKPOINT } from "./shared/constants";
import { useMediaQuery } from "./shared/hooks/useMediaQuery";

function AppContent() {
	const { leagues, filtered, setSport, dataSource, setDataSource } = useLeagueContext();

	const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);
	const [focusedIndex, setFocusedIndex] = useState(-1);
	const searchRef = useRef<HTMLInputElement>(null);

	const { badgeUrl, isPending: isBadgePending } = useSeasonBadge(selectedLeagueId);
	const selectedLeague = useMemo(
		() => leagues.find((l) => l.idLeague === selectedLeagueId) ?? null,
		[leagues, selectedLeagueId],
	);
	const isMobile = useMediaQuery(MOBILE_BREAKPOINT);

	// Reset focused index when filtered list changes
	const prevFilteredLengthRef = useRef(filtered.length);
	if (prevFilteredLengthRef.current !== filtered.length) {
		prevFilteredLengthRef.current = filtered.length;
		if (focusedIndex !== -1) {
			setFocusedIndex(-1);
		}
	}

	// Global keyboard shortcuts
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			// Don't intercept when modal is open
			if (selectedLeagueId) return;

			// "/" focuses search (unless already in an input)
			if (
				e.key === "/" &&
				!(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
			) {
				e.preventDefault();
				searchRef.current?.focus();
				return;
			}

			// Arrow keys navigate list (only when not in an input/combobox)
			if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

			if (e.key === "ArrowDown") {
				e.preventDefault();
				setFocusedIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : prev));
			} else if (e.key === "ArrowUp") {
				e.preventDefault();
				setFocusedIndex((prev) => (prev > 0 ? prev - 1 : prev));
			} else if (e.key === "Enter" && focusedIndex >= 0 && focusedIndex < filtered.length) {
				e.preventDefault();
				const league = filtered[focusedIndex];
				setSelectedLeagueId(league.idLeague);
			}
		};
		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [selectedLeagueId, filtered, focusedIndex]);

	const handleLeagueClick = useCallback((league: League) => {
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
						<DataSourceToggle value={dataSource} onChange={setDataSource} />
						<ThemeToggle />
					</div>
				</div>
			</header>

			<main className="mx-auto max-w-5xl w-full px-(--space-4) py-(--space-4) flex flex-col gap-(--space-6) flex-1 min-h-0 overflow-x-hidden overflow-y-auto pb-(--space-6)">
				<HeroCarousel onSportSelect={setSport} />

				<RecentWinsTicker />

				<LeagueFilters searchRef={searchRef} />

				<div className="flex-1 min-h-0 flex flex-col">
					<LeagueList onLeagueClick={handleLeagueClick} focusedIndex={focusedIndex} />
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
			<LeagueProvider>
				<ErrorBoundary>
					<AppContent />
				</ErrorBoundary>
			</LeagueProvider>
		</QueryClientProvider>
	);
}

export default App;
