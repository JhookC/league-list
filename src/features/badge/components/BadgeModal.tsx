import { Modal } from "@/shared/components/Modal";
import { BadgeContent } from "./BadgeContent";
import { CloseButton } from "./CloseButton";

type BadgeModalProps = {
	badgeUrl: string | null;
	isPending: boolean;
	leagueName: string;
	sport: string;
	onClose: () => void;
};

export function BadgeModal({ badgeUrl, isPending, leagueName, sport, onClose }: BadgeModalProps) {
	return (
		<Modal onClose={onClose} aria-labelledby="badge-modal-title">
			<CloseButton onClose={onClose} label="Close badge modal" />
			<BadgeContent
				badgeUrl={badgeUrl}
				isPending={isPending}
				leagueName={leagueName}
				sport={sport}
				titleId="badge-modal-title"
				imageWidth="w-48"
			/>
		</Modal>
	);
}
