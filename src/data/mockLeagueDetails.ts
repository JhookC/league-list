import type { League, LeagueWithMeta } from "@/features/leagues/types";

/** Sport emoji icons — rendered directly as text, no background. */
const SPORT_ICONS: Record<string, string> = {
	Soccer: "\u26BD",
	Basketball: "\uD83C\uDFC0",
	Motorsport: "\uD83C\uDFCE\uFE0F",
	Baseball: "\u26BE",
	"Ice Hockey": "\uD83C\uDFD2",
	Tennis: "\uD83C\uDFBE",
	"Fighting/MMA": "\uD83E\uDD4A",
	MMA: "\uD83E\uDD4A",
	Cricket: "\uD83C\uDFCF",
	Rugby: "\uD83C\uDFC9",
	"American Football": "\uD83C\uDFC8",
	Golf: "\u26F3",
	Cycling: "\uD83D\uDEB4",
	Boxing: "\uD83E\uDD4A",
	Volleyball: "\uD83C\uDFD0",
	Handball: "\uD83E\uDD3E",
	ESports: "\uD83C\uDFAE",
};

/** Deterministic hash to generate stable popularity scores from league ID. */
function hashCode(str: string): number {
	let hash = 0;
	for (let i = 0; i < str.length; i++) {
		hash = (hash * 31 + str.charCodeAt(i)) | 0;
	}
	return Math.abs(hash);
}

/** Hand-picked featured league IDs -- first match wins. */
const FEATURED_IDS = new Set(["1", "4506", "4328", "4391"]);

const DESCRIPTIONS: Record<string, string> = {
	"1": "The top tier of English football, featuring 20 clubs competing for the most-watched league title in the world.",
	"2": "Spain's premier football competition, home to legendary clubs and some of the greatest players in history.",
	"3": "Germany's top professional football league, known for its passionate fan culture and high-scoring matches.",
	"4": "Italy's elite football competition, renowned for tactical mastery and historic rivalries.",
	"5": "The top division of French football, showcasing rising talent and fierce competition across 18 clubs.",
	"6": "North America's premier soccer league, growing rapidly with expansion teams and international stars.",
	"4328":
		"The premier professional basketball league in the world, featuring 30 teams across the US and Canada.",
	"4391":
		"The pinnacle of open-wheel racing, with teams competing across iconic circuits worldwide.",
	"4506":
		"The world's leading mixed martial arts organization, hosting championship bouts across weight classes.",
};

const GENERIC_DESCRIPTIONS = [
	"A premier league competition bringing together the best teams and athletes in the sport.",
	"One of the top professional leagues, featuring elite competition and passionate fans.",
	"A leading competition in its sport, with teams competing for the championship title each season.",
];

export function enrichLeagues(leagues: League[]): LeagueWithMeta[] {
	return leagues.map((league) => {
		const hash = hashCode(league.idLeague);
		return {
			...league,
			logoUrl: null,
			sportIcon: SPORT_ICONS[league.strSport] ?? "\uD83C\uDFC6",
			popularity: hash % 100,
			description:
				DESCRIPTIONS[league.idLeague] ?? GENERIC_DESCRIPTIONS[hash % GENERIC_DESCRIPTIONS.length],
			isFeatured: FEATURED_IDS.has(league.idLeague),
		};
	});
}

export function getFeaturedLeague(leagues: LeagueWithMeta[]): LeagueWithMeta | undefined {
	return leagues.find((l) => l.isFeatured);
}
