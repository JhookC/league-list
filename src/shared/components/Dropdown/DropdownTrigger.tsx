import {
	Children,
	cloneElement,
	isValidElement,
	type KeyboardEvent,
	type ReactElement,
	type ReactNode,
	useCallback,
} from "react";
import { IS_DEV } from "@/shared/constants";
import { useDropdownContext } from "./DropdownContext";

interface DropdownTriggerProps {
	children: ReactNode;
}

export function DropdownTrigger({ children }: DropdownTriggerProps) {
	const {
		isOpen,
		setIsOpen,
		setHighlightedIndex,
		triggerRef,
		listboxId,
		highlightedIndex,
		registeredOptions,
		close,
	} = useDropdownContext();

	const handleKeyDown = useCallback(
		(e: KeyboardEvent) => {
			switch (e.key) {
				case "ArrowDown":
				case "ArrowUp":
				case "Enter":
				case " ":
					e.preventDefault();
					setIsOpen(true);
					setHighlightedIndex(0);
					break;
				case "Escape":
					close();
					break;
			}
		},
		[setIsOpen, setHighlightedIndex, close],
	);

	const handleClick = useCallback(() => {
		setIsOpen((prev) => {
			if (!prev) {
				setHighlightedIndex(0);
			}
			return !prev;
		});
	}, [setIsOpen, setHighlightedIndex]);

	if (IS_DEV) {
		const count = Children.count(children);
		if (count !== 1) {
			console.warn(`Dropdown.Trigger expects a single child element, received ${count}.`);
		}
	}

	const child = Children.only(children);

	if (!isValidElement(child)) {
		return null;
	}

	const activeDescendant =
		isOpen && highlightedIndex >= 0 && registeredOptions.current[highlightedIndex]
			? `${listboxId}-option-${highlightedIndex}`
			: undefined;

	return cloneElement(child as ReactElement<Record<string, unknown>>, {
		ref: triggerRef,
		role: "combobox",
		"aria-expanded": isOpen,
		"aria-haspopup": "listbox" as const,
		"aria-controls": listboxId,
		"aria-activedescendant": activeDescendant,
		onClick: handleClick,
		onKeyDown: handleKeyDown,
	});
}
