import type { SVGAttributes } from "react";

interface ImagePlaceholderIconProps extends SVGAttributes<SVGSVGElement> {}

export function ImagePlaceholderIcon({ className, ...props }: ImagePlaceholderIconProps) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 120 120"
			fill="none"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<rect width="120" height="120" rx="16" fill="var(--color-surface-hover)" />
			<path
				d="M60 30C43.43 30 30 43.43 30 60s13.43 30 30 30 30-13.43 30-30S76.57 30 60 30Zm0 54c-13.23 0-24-10.77-24-24s10.77-24 24-24 24 10.77 24 24-10.77 24-24 24Z"
				fill="var(--color-text-muted)"
				opacity="0.4"
			/>
			<path
				d="M60 42a18 18 0 1 0 0 36 18 18 0 0 0 0-36Zm0 30a12 12 0 1 1 0-24 12 12 0 0 1 0 24Z"
				fill="var(--color-text-muted)"
				opacity="0.3"
			/>
		</svg>
	);
}
