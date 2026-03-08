import { createPortal } from "react-dom";
import { useModalBehavior } from "@/shared/hooks/useModalBehavior";

type ModalProps = {
	onClose: () => void;
	"aria-labelledby": string;
	children: React.ReactNode;
	className?: string;
};

export function Modal({
	onClose,
	"aria-labelledby": ariaLabelledBy,
	children,
	className,
}: ModalProps) {
	const { panelRef, handleOverlayClick } = useModalBehavior(onClose);

	const modalRoot = document.getElementById("modal-root");
	if (!modalRoot) {
		if (import.meta.env.DEV) {
			console.warn("Modal: #modal-root element not found in DOM");
		}
		return null;
	}

	const panelClasses = [
		"relative w-full max-w-[480px] mx-[var(--space-4)] bg-[var(--color-surface-elevated)] rounded-[var(--radius-xl)] shadow-[var(--shadow-xl)] p-[var(--space-6)] animate-modal-enter",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return createPortal(
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-(--color-overlay) animate-overlay-fade"
			onClick={handleOverlayClick}
			onKeyDown={() => {}}
			role="dialog"
			aria-modal="true"
			aria-labelledby={ariaLabelledBy}
		>
			<div ref={panelRef} className={panelClasses}>
				{children}
			</div>
		</div>,
		modalRoot,
	);
}
