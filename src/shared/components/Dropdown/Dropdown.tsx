import type { ReactNode } from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { RegisteredOption } from "./DropdownContext";
import { DropdownContext } from "./DropdownContext";
import { DropdownMenu } from "./DropdownMenu";
import { DropdownOption } from "./DropdownOption";
import { DropdownTrigger } from "./DropdownTrigger";

interface DropdownProps {
	value: string;
	onChange: (value: string) => void;
	className?: string;
	children: ReactNode;
}

function Dropdown({ value, onChange, className = "", children }: DropdownProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [highlightedIndex, setHighlightedIndex] = useState(-1);
	const triggerRef = useRef<HTMLElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const listboxId = useId();
	const registeredOptions = useRef<RegisteredOption[]>([]);

	const close = useCallback(() => {
		setIsOpen(false);
		setHighlightedIndex(-1);
		triggerRef.current?.focus();
	}, []);

	const select = useCallback(
		(optionValue: string) => {
			onChange(optionValue);
			close();
		},
		[onChange, close],
	);

	const registerOption = useCallback((optionValue: string) => {
		registeredOptions.current = [
			...registeredOptions.current.filter((o) => o.value !== optionValue),
			{ value: optionValue },
		];
	}, []);

	const unregisterOption = useCallback((optionValue: string) => {
		registeredOptions.current = registeredOptions.current.filter((o) => o.value !== optionValue);
	}, []);

	useEffect(() => {
		if (!isOpen) return;
		const handler = (e: MouseEvent) => {
			const target = e.target as Node;
			if (!triggerRef.current?.contains(target) && !listRef.current?.contains(target)) {
				close();
			}
		};
		document.addEventListener("mousedown", handler);
		return () => document.removeEventListener("mousedown", handler);
	}, [isOpen, close]);

	return (
		<DropdownContext.Provider
			value={{
				value,
				onChange,
				isOpen,
				setIsOpen,
				highlightedIndex,
				setHighlightedIndex,
				listboxId,
				triggerRef,
				listRef,
				close,
				select,
				registeredOptions,
				registerOption,
				unregisterOption,
			}}
		>
			<div className={`relative ${className}`}>{children}</div>
		</DropdownContext.Provider>
	);
}

const DropdownObject = Object.assign(Dropdown, {
	Trigger: DropdownTrigger,
	Menu: DropdownMenu,
	Option: DropdownOption,
});

export { DropdownObject as Dropdown };
