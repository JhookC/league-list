import type { RefObject } from "react";
import { Button, SecondaryButton } from "@/shared/components/Button";
import { Dropdown } from "@/shared/components/Dropdown";
import { SearchInput } from "@/shared/components/SearchInput";
import type { SortOption } from "../types";

interface LeagueFiltersProps {
	searchInput: string;
	setSearch: (value: string) => void;
	selectedSport: string;
	setSport: (value: string) => void;
	sports: { value: string; label: string }[];
	sortBy: SortOption;
	setSortBy: (value: SortOption) => void;
	showFavoritesOnly: boolean;
	toggleFavoritesOnly: () => void;
	totalCount: number;
	filteredCount: number;
	searchRef?: RefObject<HTMLInputElement | null>;
}

const sortOptions: { value: SortOption; label: string }[] = [
	{ value: "popular", label: "Popular" },
	{ value: "a-z", label: "A \u2192 Z" },
	{ value: "z-a", label: "Z \u2192 A" },
];

export function LeagueFilters({
	searchInput,
	setSearch,
	selectedSport,
	setSport,
	sports,
	sortBy,
	setSortBy,
	showFavoritesOnly,
	toggleFavoritesOnly,
	totalCount,
	filteredCount,
	searchRef,
}: LeagueFiltersProps) {
	const selectedSportLabel = sports.find((s) => s.value === selectedSport)?.label ?? "All Sports";
	const selectedSortLabel = sortOptions.find((s) => s.value === sortBy)?.label ?? "Sort";

	return (
		<section aria-label="League filters">
			<div className="flex flex-wrap items-center gap-(--space-2)">
				<div className="flex-1 min-w-40">
					<SearchInput
						ref={searchRef}
						value={searchInput}
						onChange={(e) => setSearch(e.target.value)}
					/>
				</div>
				<div className="w-36 shrink-0">
					<Dropdown value={selectedSport} onChange={setSport}>
						<Dropdown.Trigger>
							<SecondaryButton size="md" aria-label="Filter by sport" className="w-full text-left">
								{selectedSportLabel}
							</SecondaryButton>
						</Dropdown.Trigger>
						<Dropdown.Menu>
							<Dropdown.Option value="all">All Sports</Dropdown.Option>
							{sports.map((sport) => (
								<Dropdown.Option key={sport.value} value={sport.value}>
									{sport.label}
								</Dropdown.Option>
							))}
						</Dropdown.Menu>
					</Dropdown>
				</div>
				<div className="w-28 shrink-0">
					<Dropdown value={sortBy} onChange={(v) => setSortBy(v as SortOption)}>
						<Dropdown.Trigger>
							<SecondaryButton size="md" aria-label="Sort leagues" className="w-full text-left">
								{selectedSortLabel}
							</SecondaryButton>
						</Dropdown.Trigger>
						<Dropdown.Menu>
							{sortOptions.map((opt) => (
								<Dropdown.Option key={opt.value} value={opt.value}>
									{opt.label}
								</Dropdown.Option>
							))}
						</Dropdown.Menu>
					</Dropdown>
				</div>
				<Button
					variant={showFavoritesOnly ? "primary" : "secondary"}
					size="md"
					onClick={toggleFavoritesOnly}
					aria-pressed={showFavoritesOnly}
					className="shrink-0"
				>
					&#9733; Favorites
				</Button>
			</div>
			<p aria-live="polite" className="mt-(--space-1) text-xs text-(--color-text-muted)">
				{filteredCount} of {totalCount}
			</p>
		</section>
	);
}
