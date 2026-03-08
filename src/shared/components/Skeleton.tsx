interface SkeletonProps {
	width?: string | number;
	height?: string | number;
	borderRadius?: string;
	className?: string;
}

export function Skeleton({
	width,
	height,
	borderRadius = "var(--radius-sm)",
	className = "",
}: SkeletonProps) {
	return (
		<div
			aria-hidden="true"
			className={["animate-shimmer", className].filter(Boolean).join(" ")}
			style={{
				width: typeof width === "number" ? `${width}px` : width,
				height: typeof height === "number" ? `${height}px` : height,
				borderRadius,
				background: `linear-gradient(90deg, var(--skeleton-base) 25%, var(--skeleton-shimmer) 50%, var(--skeleton-base) 75%)`,
				backgroundSize: "200% 100%",
			}}
		/>
	);
}
