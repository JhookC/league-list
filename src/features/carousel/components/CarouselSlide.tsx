import type { SlideData } from "../data";

interface CarouselSlideProps {
	slide: SlideData;
	isActive: boolean;
	onClick: () => void;
}

export function CarouselSlide({ slide, isActive, onClick }: CarouselSlideProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			tabIndex={isActive ? 0 : -1}
			aria-hidden={!isActive}
			className="w-full text-left relative overflow-visible cursor-pointer shrink-0 border-none focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-(--color-accent-subtle)"
			style={{
				borderRadius: "var(--radius-lg)",
				background: slide.gradient,
				opacity: isActive ? 1 : 0,
				position: isActive ? "relative" : "absolute",
				inset: isActive ? undefined : 0,
				transition: "opacity var(--duration-carousel) ease-in-out",
			}}
		>
			<div className="p-5 sm:p-8 min-h-40 sm:min-h-45 flex items-center">
				<div className="flex flex-col justify-center flex-1 z-10 max-w-[40%]">
					<p
						className="text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2"
						style={{ color: "rgba(255,255,255,0.7)" }}
					>
						{slide.sport}
					</p>
					<h2
						className="text-2xl sm:text-3xl font-bold mb-1"
						style={{ color: "#FFFFFF", textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
					>
						{slide.headline}
					</h2>
					<p
						className="text-base sm:text-lg"
						style={{ color: "rgba(255,255,255,0.85)", textShadow: "0 1px 2px rgba(0,0,0,0.2)" }}
					>
						{slide.subtitle}
					</p>
				</div>
			</div>
		</button>
	);
}
