import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { enrichLeagues } from "./data/mockLeagueDetails";
import { LeagueFilters } from "./features/leagues/components/LeagueFilters";
import { LeagueList } from "./features/leagues/components/LeagueList";
import { useLeagueFilters } from "./features/leagues/hooks/useLeagueFilters";
import { useLeagues } from "./features/leagues/hooks/useLeagues";
import type { LeagueWithMeta } from "./features/leagues/types";

function AppContent() {
	const { leagues, isPending } = useLeagues();
	const enrichedLeagues = useMemo(() => enrichLeagues(leagues), [leagues]);

	const { filtered, searchInput, setSearch, sports, selectedSport, setSport, sortBy, setSortBy } =
		useLeagueFilters(enrichedLeagues);

	const handleLeagueClick = (_league: LeagueWithMeta) => {};

	return (
		<div className="h-screen flex flex-col bg-(--color-bg) text-(--color-text-primary)">
			<header className="relative shrink-0">
				<div className="absolute inset-0 bg-(--color-bg) border-b border-(--color-border) z-10" />
				<div className="relative mx-auto max-w-5xl px-(--space-4) py-(--space-3) flex items-center justify-between">
					<h1 className="relative z-10 text-xl font-bold sm:text-2xl">League List</h1>
				</div>
			</header>

			<main className="mx-auto max-w-5xl w-full px-(--space-4) py-(--space-4) flex flex-col gap-(--space-6) flex-1 min-h-0 overflow-x-hidden overflow-y-auto pb-(--space-6)">
				<LeagueFilters
					searchInput={searchInput}
					setSearch={setSearch}
					selectedSport={selectedSport}
					setSport={setSport}
					sports={sports}
					sortBy={sortBy}
					setSortBy={setSortBy}
					totalCount={enrichedLeagues.length}
					filteredCount={filtered.length}
				/>

				<div className="flex-1 min-h-0 flex flex-col">
					<LeagueList
						leagues={filtered}
						isLoading={isPending}
						focusedIndex={-1}
						onLeagueClick={handleLeagueClick}
					/>
				</div>
			</main>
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
