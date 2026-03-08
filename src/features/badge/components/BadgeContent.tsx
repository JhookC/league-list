import { BadgeImage } from "./BadgeImage";

type BadgeContentProps = {
	badgeUrl: string | null;
	isPending: boolean;
	leagueName: string;
	sport: string;
	titleId: string;
	imageWidth: string;
};

export function BadgeContent({
	badgeUrl,
	isPending,
	leagueName,
	sport,
	titleId,
	imageWidth,
}: BadgeContentProps) {
	return (
		<div className="flex flex-col items-center gap-(--space-4)">
			{isPending ? (
				<div
					className={`${imageWidth} aspect-square rounded-lg bg-(--color-border) animate-pulse`}
				/>
			) : badgeUrl ? (
				<div className={`${imageWidth} aspect-square`}>
					<BadgeImage src={badgeUrl} alt={`${leagueName} badge`} />
				</div>
			) : (
				<p className="text-sm text-(--color-text-secondary) text-center py-(--space-4)">
					No badge data available for any season.
				</p>
			)}
			<h2 id={titleId} className="text-xl font-semibold text-(--color-text-primary) text-center">
				{leagueName}
			</h2>
			<p className="text-sm text-(--color-text-secondary) text-center">{sport}</p>
		</div>
	);
}
