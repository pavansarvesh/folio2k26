import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import ThemeToggle from "./ThemeToggle";

const links = [
	{ to: "/projects", label: "Projects" },
	{ to: "/about", label: "About" },
	{ to: "/blogs", label: "Writing" },
	{ to: "/contacts", label: "Contact" },
];

const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		if (!menuOpen) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMenuOpen(false);
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [menuOpen]);

	const closeMenu = () => setMenuOpen(false);

	const menuLinkClass = ({ isActive }: { isActive: boolean }) =>
		[
			"block rounded-sm px-2 py-3 text-tagline transition-colors",
			isActive ? "text-primary" : "text-ink hover:text-primary",
		].join(" ");

	return (
		<header className='fixed inset-x-0 top-0 z-50 border-b border-hairline bg-canvas text-ink'>
			<div className='mx-auto flex h-14 w-full max-w-shell items-center justify-between gap-4 px-4 sm:px-8'>
				<NavLink
					to='/'
					className='flex min-w-0 items-baseline gap-2'
					onClick={closeMenu}
				>
					<span className='truncate text-body-strong tracking-tight text-ink'>
						Pavan Sarvesh
					</span>
					<span className='hidden font-code text-fine-print uppercase tracking-wide text-ink-muted-48 sm:inline'>
						/ Full Stack
					</span>
				</NavLink>

				<div className='flex shrink-0 items-center gap-2 sm:gap-3'>
					<ThemeToggle />

					<NavLink
						to='/resume'
						className='inline-flex rounded-pill bg-primary px-2.5 py-1.5 text-fine-print text-on-primary transition-colors hover:bg-primary-focus active:scale-95 sm:px-4 sm:py-2 sm:text-caption-strong'
					>
						Résumé
					</NavLink>

					<button
						type='button'
						className='rounded-pill border border-hairline px-3 py-2 text-caption-strong text-ink-muted-80 transition-colors hover:border-ink hover:text-ink'
						aria-expanded={menuOpen}
						aria-controls='site-menu'
						onClick={() => setMenuOpen((open) => !open)}
					>
						{menuOpen ? "Close" : "Menu"}
					</button>
				</div>
			</div>

			<div
				id='site-menu'
				className={menuOpen ? "border-t border-hairline bg-canvas" : "hidden"}
			>
				<nav
					aria-label='Main navigation'
					className='mx-auto grid w-full max-w-shell gap-1 px-4 py-4 sm:grid-cols-2 sm:px-8'
				>
					{links.map((link) => (
						<NavLink
							key={link.to}
							to={link.to}
							className={menuLinkClass}
							onClick={closeMenu}
						>
							{link.label}
						</NavLink>
					))}
					<NavLink
						to='/resume'
						className='mt-2 inline-flex w-fit rounded-pill bg-primary px-5 py-2.5 text-body-base text-on-primary transition-colors hover:bg-primary-focus sm:hidden'
						onClick={closeMenu}
					>
						Résumé
					</NavLink>
				</nav>
			</div>
		</header>
	);
};

export default Navbar;
