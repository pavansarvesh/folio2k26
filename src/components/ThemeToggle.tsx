import { useTheme } from "../lib/theme";

export default function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();
	const isDark = theme === "dark";
	const label = isDark ? "Switch to light mode" : "Switch to dark mode";

	return (
		<button
			type='button'
			onClick={toggleTheme}
			aria-label={label}
			aria-pressed={isDark}
			title={label}
			className='inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline text-ink-muted-80 transition-colors hover:border-ink hover:text-ink active:scale-95'
		>
			{isDark ? (
				<svg
					viewBox='0 0 24 24'
					className='h-4 w-4'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.8'
					strokeLinecap='round'
					aria-hidden='true'
				>
					<circle cx='12' cy='12' r='4' />
					<path d='M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41' />
				</svg>
			) : (
				<svg
					viewBox='0 0 24 24'
					className='h-4 w-4'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.8'
					strokeLinecap='round'
					strokeLinejoin='round'
					aria-hidden='true'
				>
					<path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z' />
				</svg>
			)}
		</button>
	);
}
