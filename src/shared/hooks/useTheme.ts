import { useCallback, useEffect, useSyncExternalStore } from "react";
import { STORAGE_KEY_THEME } from "../constants";

type Theme = "light" | "dark";

function getSystemTheme(): Theme {
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredTheme(): Theme | null {
	const stored = localStorage.getItem(STORAGE_KEY_THEME);
	if (stored === "light" || stored === "dark") return stored;
	return null;
}

function resolveTheme(): Theme {
	return getStoredTheme() ?? getSystemTheme();
}

function applyTheme(theme: Theme): void {
	document.documentElement.dataset.theme = theme;
}

let listeners: Array<() => void> = [];
function emitChange() {
	for (const listener of listeners) {
		listener();
	}
}

function subscribe(listener: () => void): () => void {
	listeners = [...listeners, listener];
	return () => {
		listeners = listeners.filter((l) => l !== listener);
	};
}

function getSnapshot(): Theme {
	return (document.documentElement.dataset.theme as Theme) || resolveTheme();
}

export function useTheme() {
	const theme = useSyncExternalStore(subscribe, getSnapshot);

	useEffect(() => {
		applyTheme(resolveTheme());

		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = (e: MediaQueryListEvent) => {
			if (!getStoredTheme()) {
				applyTheme(e.matches ? "dark" : "light");
				emitChange();
			}
		};

		mediaQuery.addEventListener("change", handleChange);
		return () => mediaQuery.removeEventListener("change", handleChange);
	}, []);

	const setTheme = useCallback((next: Theme) => {
		localStorage.setItem(STORAGE_KEY_THEME, next);
		applyTheme(next);
		emitChange();
	}, []);

	const toggleTheme = useCallback(() => {
		const next = getSnapshot() === "dark" ? "light" : "dark";
		setTheme(next);
	}, [setTheme]);

	return { theme, setTheme, toggleTheme } as const;
}
