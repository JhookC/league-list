import { MoonIcon, SunIcon } from "@/assets/icons";
import { useTheme } from "../hooks/useTheme";

export function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();
	const isDark = theme === "dark";

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
			className="inline-flex items-center justify-center rounded-full p-2 cursor-pointer transition-colors duration-(--duration-fast) hover:bg-(--color-surface-hover) focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-(--color-accent-subtle)"
		>
			{isDark ? <SunIcon width={20} height={20} /> : <MoonIcon width={20} height={20} />}
		</button>
	);
}
