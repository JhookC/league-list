import type { ReactNode } from "react";
import { useEffect } from "react";
import { useDropdownContext } from "./DropdownContext";

interface DropdownOptionProps {
	value: string;
	children: ReactNode;
}

export function DropdownOption({ value: optionValue, children }: DropdownOptionProps) {
	const {
		value,
		highlightedIndex,
		select,
		listboxId,
		registeredOptions,
		registerOption,
		unregisterOption,
	} = useDropdownContext();

	useEffect(() => {
		registerOption(optionValue);
		return () => unregisterOption(optionValue);
	}, [optionValue, registerOption, unregisterOption]);

	const index = registeredOptions.current.findIndex((o) => o.value === optionValue);

	return (
		<div
			id={`${listboxId}-option-${index}`}
			role="option"
			tabIndex={-1}
			aria-selected={optionValue === value}
			data-highlighted={index === highlightedIndex || undefined}
			onClick={() => select(optionValue)}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					select(optionValue);
				}
			}}
			className={[
				"px-(--space-3) py-(--space-2) cursor-pointer text-sm min-h-9 flex items-center transition-colors duration-(--duration-fast)",
				index === highlightedIndex
					? "bg-(--color-surface-hover)"
					: "hover:bg-(--color-surface-hover)",
				optionValue === value ? "text-(--color-accent) font-medium" : "text-(--color-text-primary)",
			].join(" ")}
		>
			{children}
		</div>
	);
}
