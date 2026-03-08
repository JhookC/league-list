import basketballImg from "@/assets/carousel/basketball.webp";
import cricketImg from "@/assets/carousel/cricket.webp";
import formula1Img from "@/assets/carousel/formula1.webp";
import soccerImg from "@/assets/carousel/soccer.webp";
import ufcImg from "@/assets/carousel/ufc.webp";

const DARK_BASE = "#1a1a2e";

export interface SlideData {
	id: string;
	sport: string;
	headline: string;
	subtitle: string;
	accentColor: string;
	gradient: string;
	imageAlt: string;
	image?: string;
	imageStyle?: React.CSSProperties;
}

function twoTone(accent: string): string {
	return `linear-gradient(115deg, ${DARK_BASE} 0%, ${DARK_BASE} 38%, ${accent} 62%, ${accent} 100%)`;
}

export const slides: SlideData[] = [
	{
		id: "soccer",
		sport: "Soccer",
		headline: "Premier League",
		subtitle: "Season 2025-26",
		accentColor: "#10B981",
		gradient: twoTone("#10B981"),
		imageAlt: "Soccer player kicking a ball",
		image: soccerImg,
	},
	{
		id: "basketball",
		sport: "Basketball",
		headline: "NBA",
		subtitle: "The Road to Finals",
		accentColor: "#F97316",
		gradient: twoTone("#F97316"),
		imageAlt: "Basketball player dunking",
		image: basketballImg,
	},
	{
		id: "motorsport",
		sport: "Motorsport",
		headline: "Formula 1",
		subtitle: "Speed Awaits",
		accentColor: "#EF4444",
		gradient: twoTone("#EF4444"),
		imageAlt: "Formula 1 car illustration",
		image: formula1Img,
	},
	{
		id: "fighting",
		sport: "Fighting",
		headline: "UFC",
		subtitle: "Fight Night",
		accentColor: "#8B5CF6",
		gradient: twoTone("#8B5CF6"),
		imageAlt: "MMA fighter illustration",
		image: ufcImg,
	},
	{
		id: "cricket",
		sport: "Cricket",
		headline: "IPL",
		subtitle: "Cricket Fever",
		accentColor: "#F59E0B",
		gradient: twoTone("#F59E0B"),
		imageAlt: "Cricket player illustration",
		image: cricketImg,
	},
];
