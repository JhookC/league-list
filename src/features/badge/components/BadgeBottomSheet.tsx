import { BottomSheet } from "@/shared/components/BottomSheet";
import { BadgeContent } from "./BadgeContent";
import { CloseButton } from "./CloseButton";

type BadgeBottomSheetProps = {
	badgeUrl: string | null;
	isPending: boolean;
	leagueName: string;
	sport: string;
	onClose: () => void;
};

export function BadgeBottomSheet({
	badgeUrl,
	isPending,
	leagueName,
	sport,
	onClose,
}: BadgeBottomSheetProps) {
	return (
		<BottomSheet onClose={onClose} aria-labelledby="badge-sheet-title">
			<div className="flex justify-between items-start mb-(--space-4)">
				<CloseButton onClose={onClose} label="Close" />
			</div>
			<BadgeContent
				badgeUrl={badgeUrl}
				isPending={isPending}
				leagueName={leagueName}
				sport={sport}
				titleId="badge-sheet-title"
				imageWidth="w-36"
			/>
		</BottomSheet>
	);
}
