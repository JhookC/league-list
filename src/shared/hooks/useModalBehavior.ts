import { useCallback, useEffect, useRef } from "react";

export function useModalBehavior(onClose: () => void) {
	const panelRef = useRef<HTMLDivElement>(null);
	const previousFocusRef = useRef<Element | null>(null);

	const handleKeyDown = useCallback(
		(e: KeyboardEvent) => {
			if (e.key === "Escape") {
				onClose();
				return;
			}

			if (e.key === "Tab") {
				const panel = panelRef.current;
				if (!panel) return;

				const focusable = panel.querySelectorAll<HTMLElement>(
					'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
				);
				if (focusable.length === 0) return;

				const first = focusable[0];
				const last = focusable[focusable.length - 1];

				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first.focus();
				}
			}
		},
		[onClose],
	);

	useEffect(() => {
		previousFocusRef.current = document.activeElement;
		document.addEventListener("keydown", handleKeyDown);

		const panel = panelRef.current;
		if (panel) {
			const firstFocusable = panel.querySelector<HTMLElement>("button");
			firstFocusable?.focus();
		}

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			if (previousFocusRef.current instanceof HTMLElement) {
				previousFocusRef.current.focus();
			}
		};
	}, [handleKeyDown]);

	const handleOverlayClick = useCallback(
		(e: React.MouseEvent) => {
			if (e.target === e.currentTarget) {
				onClose();
			}
		},
		[onClose],
	);

	return { panelRef, handleOverlayClick };
}
