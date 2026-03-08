import { type ComponentPropsWithoutRef, forwardRef } from "react";

export type SearchInputProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
	label?: string;
};

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
	{ label = "Search leagues", placeholder = "Search leagues…", className = "", ...props },
	ref,
) {
	return (
		<input
			ref={ref}
			type="search"
			aria-label={label}
			placeholder={placeholder}
			className={[
				"w-full bg-(--color-surface) text-(--color-text-primary) placeholder:(--color-text-muted)",
				"border border-(--color-border) rounded-md",
				"px-(--space-3) py-(--space-2) text-sm min-h-9",
				"transition-[border-color,box-shadow] duration-(--duration-normal) ease-linear",
				"focus:outline-none focus:border-(--color-accent) focus:shadow-[0_0_0_3px_var(--color-accent-subtle)]",
				className,
			]
				.filter(Boolean)
				.join(" ")}
			{...props}
		/>
	);
});
