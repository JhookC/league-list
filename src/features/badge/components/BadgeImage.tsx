import { useCallback, useRef, useState } from "react";
import { ImagePlaceholderIcon } from "@/assets/icons";

type BadgeImageProps = {
	src: string | null;
	alt: string;
};

export function BadgeImage({ src, alt }: BadgeImageProps) {
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(false);
	const prevSrcRef = useRef(src);

	if (prevSrcRef.current !== src) {
		prevSrcRef.current = src;
		setLoaded(false);
		setError(false);
	}

	const handleLoad = useCallback(() => setLoaded(true), []);
	const handleError = useCallback(() => setError(true), []);

	if (!src || error) {
		return (
			<div className="w-full aspect-square flex items-center justify-center">
				<ImagePlaceholderIcon
					role="img"
					aria-label={alt}
					aria-hidden={undefined}
					className="w-full h-full"
				/>
			</div>
		);
	}

	return (
		<div className="w-full aspect-square flex items-center justify-center relative">
			<img
				src={src}
				alt={alt}
				loading="lazy"
				decoding="async"
				onLoad={handleLoad}
				onError={handleError}
				className="w-full h-full object-contain transition-[filter,opacity] duration-400 ease-in-out"
				style={{
					filter: loaded ? "blur(0)" : "blur(10px)",
					opacity: loaded ? 1 : 0.6,
				}}
			/>
		</div>
	);
}
