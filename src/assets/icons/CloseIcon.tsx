import type { SVGAttributes } from "react";

interface CloseIconProps extends SVGAttributes<SVGSVGElement> {}

export function CloseIcon({ className, ...props }: CloseIconProps) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			aria-hidden="true"
			className={className}
			{...props}
		>
			<path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
		</svg>
	);
}
