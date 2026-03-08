import { useCallback, useEffect, useRef, useState } from "react";

export function useCarousel(totalSlides: number, interval = 5000) {
	const [current, setCurrent] = useState(0);
	const [isPaused, setIsPaused] = useState(false);
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const next = useCallback(() => {
		setCurrent((prev) => (prev + 1) % totalSlides);
	}, [totalSlides]);

	const goTo = useCallback(
		(index: number) => {
			setCurrent(((index % totalSlides) + totalSlides) % totalSlides);
		},
		[totalSlides],
	);

	const pause = useCallback(() => setIsPaused(true), []);
	const resume = useCallback(() => setIsPaused(false), []);

	useEffect(() => {
		if (isPaused || interval <= 0) {
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
				intervalRef.current = null;
			}
			return;
		}

		intervalRef.current = setInterval(next, interval);

		return () => {
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
			}
		};
	}, [isPaused, interval, next]);

	return { current, goTo, pause, resume };
}
