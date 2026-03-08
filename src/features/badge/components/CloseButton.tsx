import { CloseIcon } from "@/assets/icons";

type CloseButtonProps = {
	onClose: () => void;
	label: string;
};

export function CloseButton({ onClose, label }: CloseButtonProps) {
	return (
		<button
			type="button"
			onClick={onClose}
			aria-label={label}
			className="absolute top-(--space-3) right-(--space-3) min-w-11 min-h-11 flex items-center justify-center text-(--color-text-secondary) hover:text-(--color-text-primary) transition-colors duration-(--duration-fast) bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-(--color-accent-subtle) rounded-sm"
		>
			<CloseIcon className="w-6 h-6" />
		</button>
	);
}
