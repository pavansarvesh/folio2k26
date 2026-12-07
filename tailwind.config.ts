import type { Config } from "tailwindcss";

// Tailwind v4 uses the @theme tokens in src/design-tokens.css.
// This file is kept for tooling compatibility only.
export default {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				sans: [
					"SF Pro Text",
					"-apple-system",
					"BlinkMacSystemFont",
					"Inter",
					"system-ui",
					"sans-serif",
				],
			},
		},
	},
	plugins: [],
} satisfies Config;
