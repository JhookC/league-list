import type { KeyboardEvent, ReactNode } from "react";
import { useEffect } from "react";
import { useDropdownContext } from "./DropdownContext";

interface DropdownMenuProps {
	children: ReactNode;
}

export function DropdownMenu({ children }: DropdownMenuProps) {
	const {
		isOpen,
		highlightedIndex,
		setHighlightedIndex,
		listRef,
		listboxId,
		close,
		select,
		registeredOptions,
	} = useDropdownContext();

	const handleKeyDown = (e: KeyboardEvent) => {
		const opts = registeredOptions.current;
		if (opts.length === 0) return;
		switch (e.key) {
			case "ArrowDown":
				e.preventDefault();
				setHighlightedIndex((i) => (i + 1) % opts.length);
				break;
			case "ArrowUp":
				e.preventDefault();
				setHighlightedIndex((i) => (i - 1 + opts.length) % opts.length);
				break;
			case "Enter":
			case " ":
				e.preventDefault();
				if (highlightedIndex >= 0 && opts[highlightedIndex]) {
					select(opts[highlightedIndex].value);
				}
				break;
			case "Escape":
				e.preventDefault();
				close();
				break;
			case "Home":
				e.preventDefault();
				setHighlightedIndex(0);
				break;
			case "End":
				e.preventDefault();
				setHighlightedIndex(opts.length - 1);
				break;
		}
	};

	useEffect(() => {
		if (!isOpen || highlightedIndex < 0) return;
		const list = listRef.current;
		const item = list?.children[highlightedIndex] as HTMLElement | undefined;
		if (typeof item?.scrollIntoView === "function") {
			item.scrollIntoView({ block: "nearest" });
		}
	}, [highlightedIndex, isOpen, listRef]);

	useEffect(() => {
		if (isOpen) {
			listRef.current?.focus();
		}
	}, [isOpen, listRef]);

	if (!isOpen) return null;

	return (
		<div
			ref={listRef}
			id={listboxId}
			role="listbox"
			tabIndex={-1}
			onKeyDown={handleKeyDown}
			className={[
				"absolute z-50 mt-1 w-full max-h-60 overflow-auto",
				"bg-(--color-surface-elevated) rounded-md shadow-(--shadow-xl)",
				"py-1 focus:outline-none",
			].join(" ")}
		>
			{children}
		</div>
	);
}
