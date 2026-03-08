import { memo, useEffect, useRef } from "react";
import { StarIcon } from "@/assets/icons";
import { IconButton } from "@/shared/components/Button";
import type { League } from "../types";

type LeagueCardProps = {
	league: League;
	isFavorite: boolean;
	isFocused?: boolean;
	isEven?: boolean;
	onClick: (league: League) => void;
	onFavoriteToggle: (leagueId: string) => void;
};

const SPORT_COLORS: Record<string, string> = {
	Soccer: "var(--color-sport-soccer)",
	Basketball: "var(--color-sport-basketball)",
	Motorsport: "var(--color-sport-motorsport)",
	Baseball: "var(--color-sport-baseball)",
	"Ice Hockey": "var(--color-sport-ice-hockey)",
	Tennis: "var(--color-sport-tennis)",
	"Fighting/MMA": "var(--color-sport-mma)",
	MMA: "var(--color-sport-mma)",
	Cricket: "var(--color-sport-cricket)",
};

const SPORT_ICONS: Record<string, string> = {
	Soccer: "⚽",
	Basketball: "🏀",
	Motorsport: "🏎️",
	Baseball: "⚾",
	"Ice Hockey": "🏒",
	Tennis: "🎾",
	MMA: "🥊",
	Cricket: "🏏",
	Rugby: "🏉",
};

const DEFAULT_SPORT_COLOR = "var(--color-text-secondary)";

function LeagueCardComponent({
	league,
	isFavorite,
	isFocused,
	isEven,
	onClick,
	onFavoriteToggle,
}: LeagueCardProps) {
	const sportColor = SPORT_COLORS[league.strSport] ?? DEFAULT_SPORT_COLOR;
	const cardRef = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (isFocused && cardRef.current?.scrollIntoView) {
			cardRef.current.scrollIntoView({ block: "nearest" });
		}
	}, [isFocused]);

	return (
		<div
			ref={cardRef}
			onClick={() => onClick(league)}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					onClick(league);
				}
			}}
			role="option"
			aria-selected={isFocused}
			tabIndex={-1}
			className={[
				"w-full flex items-center gap-(--space-3) px-(--space-4) py-(--space-3) cursor-pointer transition-colors duration-(--duration-fast) hover:bg-(--color-surface-hover)",
				isFocused ? "bg-(--color-surface-hover)" : isEven ? "" : "bg-(--color-surface-alt)",
			].join(" ")}
			style={{ minHeight: "48px" }}
		>
			<span
				className="shrink-0 inline-flex items-center justify-center"
				style={{ width: "28px", height: "28px", fontSize: "20px", lineHeight: 1 }}
				aria-hidden="true"
			>
				{SPORT_ICONS[league.strSport] ?? league.strSport.charAt(0)}
			</span>

			<div className="min-w-0 flex-1 flex items-baseline gap-(--space-2)">
				<span className="text-sm font-semibold text-(--color-text-primary) truncate">
					{league.strLeague}
				</span>
				{league.strLeagueAlternate && (
					<span className="text-xs text-(--color-text-muted) truncate hidden sm:inline">
						{league.strLeagueAlternate}
					</span>
				)}
			</div>

			<span className="shrink-0 text-xs font-medium hidden md:inline" style={{ color: sportColor }}>
				{league.strSport}
			</span>

			<IconButton
				variant="secondary"
				onClick={(e) => {
					e.stopPropagation();
					onFavoriteToggle(league.idLeague);
				}}
				aria-label={
					isFavorite
						? `Remove ${league.strLeague} from favorites`
						: `Add ${league.strLeague} to favorites`
				}
				className="shrink-0 border-none bg-transparent"
			>
				<StarIcon
					filled={isFavorite}
					fill={isFavorite ? "var(--color-accent)" : "none"}
					stroke={isFavorite ? "var(--color-accent)" : "var(--color-text-muted)"}
					className={`w-4 h-4${isFavorite ? " animate-star-pop" : ""}`}
				/>
			</IconButton>
		</div>
	);
}

export const LeagueCard = memo(LeagueCardComponent);
