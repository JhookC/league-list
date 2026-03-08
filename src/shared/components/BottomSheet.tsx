import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SWIPE_THRESHOLD } from "@/shared/constants";
import { useModalBehavior } from "@/shared/hooks/useModalBehavior";

type BottomSheetProps = {
	onClose: () => void;
	"aria-labelledby": string;
	children: React.ReactNode;
	className?: string;
};

export function BottomSheet({
	onClose,
	"aria-labelledby": ariaLabelledBy,
	children,
	className,
}: BottomSheetProps) {
	const touchStartY = useRef(0);
	const closeTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
	const [translateY, setTranslateY] = useState(0);
	const [isClosing, setIsClosing] = useState(false);
	const [isEntered, setIsEntered] = useState(false);

	const handleClose = useCallback(() => {
		if (closeTimeoutRef.current) return;
		setIsClosing(true);
		closeTimeoutRef.current = setTimeout(onClose, 300);
	}, [onClose]);

	const { panelRef, handleOverlayClick } = useModalBehavior(handleClose);

	useEffect(() => {
		requestAnimationFrame(() => setIsEntered(true));
	}, []);

	useEffect(() => {
		return () => {
			if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
		};
	}, []);

	const handleTouchStart = useCallback((e: React.TouchEvent) => {
		touchStartY.current = e.touches[0].clientY;
	}, []);

	const handleTouchMove = useCallback((e: React.TouchEvent) => {
		const deltaY = e.touches[0].clientY - touchStartY.current;
		if (deltaY > 0) {
			setTranslateY(deltaY);
		}
	}, []);

	const handleTouchEnd = useCallback(() => {
		if (translateY > SWIPE_THRESHOLD) {
			handleClose();
		} else {
			setTranslateY(0);
		}
	}, [translateY, handleClose]);

	const modalRoot = document.getElementById("modal-root");
	if (!modalRoot) {
		if (import.meta.env.DEV) {
			console.warn("BottomSheet: #modal-root element not found in DOM");
		}
		return null;
	}

	const panelClasses = [
		"w-full bg-[var(--color-surface-elevated)] rounded-t-[var(--radius-xl)] shadow-[var(--shadow-xl)] p-[var(--space-6)] pb-[var(--space-8)] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-spring)]",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return createPortal(
		<div
			className="fixed inset-0 z-50 flex items-end bg-(--color-overlay) animate-overlay-fade"
			onClick={handleOverlayClick}
			onKeyDown={() => {}}
			role="dialog"
			aria-modal="true"
			aria-labelledby={ariaLabelledBy}
		>
			<div
				ref={panelRef}
				data-testid="bottom-sheet-panel"
				className={panelClasses}
				style={{
					transform: isClosing || !isEntered ? "translateY(100%)" : `translateY(${translateY}px)`,
				}}
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={handleTouchEnd}
			>
				<div
					data-testid="drag-bar"
					className="w-10 h-1 rounded-(--radius-full) bg-(--color-border-strong) mx-auto"
					aria-hidden="true"
				/>
				{children}
			</div>
		</div>,
		modalRoot,
	);
}
