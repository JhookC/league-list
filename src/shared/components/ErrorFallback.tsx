export interface ErrorFallbackProps {
	error: Error;
	onRetry?: () => void;
}

export function ErrorFallback({ error, onRetry }: ErrorFallbackProps) {
	return (
		<div role="alert" className="flex flex-col items-center gap-(--space-4) p-(--space-6)">
			<p className="text-(--color-error) text-lg font-semibold">Something went wrong</p>
			<p className="text-(--color-text-secondary) text-sm text-center">{error.message}</p>
			{onRetry && (
				<button
					type="button"
					onClick={onRetry}
					className={[
						"bg-(--color-accent) text-(--color-accent-foreground)",
						"rounded-(--radius-full) px-(--space-6) py-(--space-2)",
						"text-base font-semibold cursor-pointer",
						"hover:bg-(--color-accent-hover)",
						"focus:outline-none focus:shadow-[0_0_0_3px_var(--color-accent-subtle)]",
					].join(" ")}
				>
					Try again
				</button>
			)}
		</div>
	);
}
