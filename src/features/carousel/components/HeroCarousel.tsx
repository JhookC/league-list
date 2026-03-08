import { CAROUSEL_INTERVAL_MS } from "@/shared/constants";
import { slides } from "../data";
import { useCarousel } from "../hooks/useCarousel";
import { CarouselSlide } from "./CarouselSlide";

interface HeroCarouselProps {
	onSportSelect: (sport: string) => void;
}

export function HeroCarousel({ onSportSelect }: HeroCarouselProps) {
	const { current, goTo, pause, resume } = useCarousel(slides.length, CAROUSEL_INTERVAL_MS);
	return (
		<section
			aria-label="Featured sports carousel"
			aria-roledescription="carousel"
			onMouseEnter={pause}
			onMouseLeave={resume}
			onFocus={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node)) {
					pause();
				}
			}}
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node)) {
					resume();
				}
			}}
			className="relative pt-10 sm:pt-12"
		>
			<div className="relative overflow-visible" style={{ borderRadius: "var(--radius-lg)" }}>
				{slides.map((slide, index) => (
					<CarouselSlide
						key={slide.id}
						slide={slide}
						isActive={index === current}
						onClick={() => onSportSelect(slide.sport)}
					/>
				))}
			</div>

			{slides.map((slide, index) =>
				slide.image ? (
					<div
						key={slide.id}
						className="absolute pointer-events-none z-20"
						style={{
							left: "75%",
							transform: `translateX(-50%) scale(${index === current ? 1 : 0.9})`,
							height: "260px",
							bottom: "44px",
							opacity: index === current ? 1 : 0,
							transition: "opacity 600ms ease-in-out, transform 600ms ease-in-out",
							...slide.imageStyle,
						}}
					>
						<img
							src={slide.image}
							alt={slide.imageAlt}
							className="h-full w-auto object-contain"
							draggable={false}
							style={{
								filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.5))",
							}}
						/>
					</div>
				) : null,
			)}

			<div
				className="flex items-center justify-center gap-2 mt-3"
				role="tablist"
				aria-label="Carousel navigation"
			>
				{slides.map((slide, index) => (
					<button
						key={slide.id}
						type="button"
						role="tab"
						aria-selected={index === current}
						aria-label={`Go to ${slide.sport} slide`}
						onClick={() => goTo(index)}
						className="relative flex items-center justify-center min-w-11 min-h-11 focus-visible:outline-none"
					>
						<span
							className="block rounded-full transition-all focus-visible:ring-3 focus-visible:ring-(--color-accent-subtle)"
							style={{
								width: index === current ? "24px" : "8px",
								height: "8px",
								backgroundColor:
									index === current ? "var(--color-accent)" : "var(--color-text-muted)",
								transitionDuration: "var(--duration-normal)",
								transitionTimingFunction: "var(--ease-out)",
							}}
						/>
					</button>
				))}
			</div>
		</section>
	);
}
