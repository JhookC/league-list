import { useCallback, useState } from "react";
import { STORAGE_KEY_FAVORITES } from "@/shared/constants";
import { readStorage, writeStorage } from "@/shared/hooks/useLocalStorage";

function readFavorites(): string[] {
	const parsed = readStorage<unknown>(STORAGE_KEY_FAVORITES, []);
	return Array.isArray(parsed)
		? parsed.filter((item): item is string => typeof item === "string")
		: [];
}

export function useFavorites() {
	const [favorites, setFavorites] = useState<string[]>(readFavorites);

	const toggle = useCallback((id: string) => {
		setFavorites((prev) => {
			const next = prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id];
			writeStorage(STORAGE_KEY_FAVORITES, next);
			return next;
		});
	}, []);

	const isFavorite = useCallback(
		(id: string): boolean => {
			return favorites.includes(id);
		},
		[favorites],
	);

	return { favorites, toggle, isFavorite };
}
