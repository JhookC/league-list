import type { Dispatch, RefObject, SetStateAction } from "react";
import { createContext, useContext } from "react";

export interface RegisteredOption {
	value: string;
}

export interface DropdownContextValue {
	value: string;
	onChange: (value: string) => void;
	isOpen: boolean;
	setIsOpen: Dispatch<SetStateAction<boolean>>;
	highlightedIndex: number;
	setHighlightedIndex: Dispatch<SetStateAction<number>>;
	listboxId: string;
	triggerRef: RefObject<HTMLElement | null>;
	listRef: RefObject<HTMLDivElement | null>;
	close: () => void;
	select: (optionValue: string) => void;
	registeredOptions: RefObject<RegisteredOption[]>;
	registerOption: (value: string) => void;
	unregisterOption: (value: string) => void;
}

export const DropdownContext = createContext<DropdownContextValue | null>(null);

export function useDropdownContext(): DropdownContextValue {
	const ctx = useContext(DropdownContext);
	if (!ctx) {
		throw new Error("Dropdown compound components must be used within <Dropdown>");
	}
	return ctx;
}
