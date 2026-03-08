import { recentWins } from "../data";

function formatAmount(amount: number): string {
	return `$${amount.toLocaleString()}`;
}

function WinEntry({ name, amount, league }: { name: string; amount: number; league: string }) {
	return (
		<span className="inline-flex items-center gap-(--space-2) whitespace-nowrap text-sm font-medium">
			<span aria-hidden="true" style={{ fontSize: "1rem" }}>
				&#127942;
			</span>
			<span style={{ color: "var(--color-text-secondary)" }}>{name} won</span>
			<span style={{ color: "var(--color-success)", fontWeight: 600 }}>{formatAmount(amount)}</span>
			<span style={{ color: "var(--color-text-secondary)" }}>on {league}</span>
		</span>
	);
}

function WinsList() {
	return (
		<div className="flex shrink-0 items-center">
			{recentWins.map((win) => (
				<span key={`${win.name}-${win.league}`} className="inline-flex items-center">
					<WinEntry name={win.name} amount={win.amount} league={win.league} />
					<span
						aria-hidden="true"
						className="mx-(--space-3)"
						style={{ color: "var(--color-text-muted)" }}
					>
						&middot;
					</span>
				</span>
			))}
		</div>
	);
}

export function RecentWinsTicker() {
	return (
		<section
			aria-label="Recent wins"
			className="relative overflow-hidden"
			style={{
				background: "var(--color-surface)",
				borderTop: "1px solid var(--color-border)",
				borderBottom: "1px solid var(--color-border)",
				height: "44px",
				maskImage:
					"linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
				WebkitMaskImage:
					"linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
			}}
		>
			<div
				data-testid="ticker-track"
				className="absolute top-0 left-0 flex h-full items-center animate-ticker"
			>
				<WinsList />
				<WinsList />
			</div>
		</section>
	);
}
