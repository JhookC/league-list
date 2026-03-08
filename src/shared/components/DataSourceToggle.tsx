export type DataSource = "api" | "sample";

interface DataSourceToggleProps {
	value: DataSource;
	onChange: (source: DataSource) => void;
}

const options: { value: DataSource; label: string }[] = [
	{ value: "api", label: "Live API" },
	{ value: "sample", label: "Sample Data" },
];

export function DataSourceToggle({ value, onChange }: DataSourceToggleProps) {
	return (
		<fieldset
			className="inline-flex rounded-md p-(--space-1) gap-(--space-1)"
			style={{ backgroundColor: "var(--color-surface-hover)", border: "none", margin: 0 }}
		>
			<legend className="sr-only">Data source</legend>
			{options.map((option) => {
				const isActive = value === option.value;
				return (
					<label
						key={option.value}
						className="cursor-pointer rounded-sm px-(--space-3) py-(--space-2) text-sm font-medium transition-all min-h-9 flex items-center has-focus-visible:ring-3 has-focus-visible:ring-(--color-accent-subtle)"
						style={{
							backgroundColor: isActive ? "var(--color-surface)" : "transparent",
							color: isActive ? "var(--color-text-primary)" : "var(--color-text-secondary)",
							boxShadow: isActive ? "var(--shadow-sm)" : "none",
							transitionDuration: "var(--duration-fast)",
						}}
					>
						<input
							type="radio"
							name="data-source"
							value={option.value}
							checked={isActive}
							onChange={() => onChange(option.value)}
							className="sr-only"
						/>
						{option.label}
					</label>
				);
			})}
		</fieldset>
	);
}
