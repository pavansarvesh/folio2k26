import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "folio-theme";
const THEME_COLORS: Record<Theme, string> = {
	light: "#fcfbf9",
	dark: "#141414",
};

export function getStoredTheme(): Theme | null {
	try {
		const stored = localStorage.getItem(THEME_STORAGE_KEY);
		return stored === "light" || stored === "dark" ? stored : null;
	} catch {
		return null;
	}
}

export function getSystemTheme(): Theme {
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

export function applyTheme(theme: Theme) {
	const root = document.documentElement;
	root.dataset.theme = theme;
	root.style.colorScheme = theme;

	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
}

export function persistTheme(theme: Theme) {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// Storage may be unavailable; the theme still applies for this session.
	}
}

export function useTheme() {
	const [theme, setTheme] = useState<Theme>(() => {
		const current = document.documentElement.dataset.theme;
		if (current === "light" || current === "dark") return current;
		return getStoredTheme() ?? getSystemTheme();
	});

	useEffect(() => {
		applyTheme(theme);
	}, [theme]);

	useEffect(() => {
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => {
			if (getStoredTheme()) return;
			setTheme(media.matches ? "dark" : "light");
		};

		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, []);

	useEffect(() => {
		const onStorage = (event: StorageEvent) => {
			if (event.key !== THEME_STORAGE_KEY) return;
			if (event.newValue === "light" || event.newValue === "dark") {
				setTheme(event.newValue);
			} else {
				setTheme(getSystemTheme());
			}
		};

		window.addEventListener("storage", onStorage);
		return () => window.removeEventListener("storage", onStorage);
	}, []);

	const toggleTheme = () => {
		const next = theme === "dark" ? "light" : "dark";
		persistTheme(next);
		applyTheme(next);
		setTheme(next);
	};

	return { theme, toggleTheme };
}
