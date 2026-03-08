import { PrimaryButton } from "@/shared/components/Button";
import { Skeleton } from "@/shared/components/Skeleton";
import { ROW_HEIGHT } from "@/shared/constants";
import type { LeagueWithMeta } from "../types";
import { LeagueCard } from "./LeagueCard";

type LeagueListProps = {
	leagues: LeagueWithMeta[];
	isLoading: boolean;
	focusedIndex: number;
	favoriteIds: Set<string>;
	onLeagueClick: (league: LeagueWithMeta) => void;
	onFavoriteToggle: (id: string) => void;
	onClearFilters?: () => void;
};

const SKELETON_WIDTHS = [140, 180, 160, 140, 220, 180, 160, 200];

export function LeagueList({
	leagues,
	isLoading,
	focusedIndex,
	favoriteIds,
	onLeagueClick,
	onFavoriteToggle,
	onClearFilters,
}: LeagueListProps) {
	if (isLoading) {
		return (
			<output
				aria-busy="true"
				aria-label="Loading leagues"
				className="rounded-md border border-(--color-border) bg-(--color-surface) flex flex-col"
			>
				{SKELETON_WIDTHS.map((width, i) => (
					<div
						key={width}
						className={[
							"flex items-center gap-(--space-3) px-(--space-4) py-(--space-3)",
							i > 0 ? "border-t border-(--color-border)" : "",
							i % 2 !== 0 ? "bg-(--color-surface-alt)" : "",
						].join(" ")}
						style={{ minHeight: `${ROW_HEIGHT}px` }}
					>
						<Skeleton width={28} height={28} borderRadius="var(--radius-sm)" />
						<div className="flex-1 flex items-baseline gap-(--space-2)">
							<Skeleton width={width} height={14} />
							<Skeleton width={80} height={12} className="hidden sm:block" />
						</div>
						<Skeleton width={60} height={12} className="hidden md:block" />
						<Skeleton width={16} height={16} borderRadius="50%" />
					</div>
				))}
			</output>
		);
	}

	if (leagues.length === 0) {
		return (
			<div className="flex flex-col items-center justify-center py-(--space-16) text-center">
				<p className="text-(--color-text-secondary) text-lg">No leagues match your search</p>
				{onClearFilters && (
					<PrimaryButton size="md" onClick={onClearFilters} className="mt-(--space-4)">
						Clear filters
					</PrimaryButton>
				)}
			</div>
		);
	}

	return (
		<div
			className="overflow-auto rounded-md border border-(--color-border) bg-(--color-surface)"
			role="listbox"
			aria-label="League list"
			tabIndex={-1}
		>
			{leagues.map((league, index) => (
				<div key={league.idLeague} className={index > 0 ? "border-t border-(--color-border)" : ""}>
					<LeagueCard
						league={league}
						isFavorite={favoriteIds.has(league.idLeague)}
						isFocused={index === focusedIndex}
						isEven={index % 2 === 0}
						onClick={onLeagueClick}
						onFavoriteToggle={onFavoriteToggle}
					/>
				</div>
			))}
		</div>
	);
}
