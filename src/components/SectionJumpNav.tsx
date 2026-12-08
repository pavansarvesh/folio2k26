type Section = {
	id: string;
	label: string;
};

type Props = {
	sections: Section[];
	label?: string;
};

export default function SectionJumpNav({
	sections,
	label = "Jump to section",
}: Props) {
	return (
		<nav
			aria-label={label}
			className='section-jump-nav flex gap-6 overflow-x-auto border-y border-hairline lg:hidden'
		>
			{sections.map((section) => (
				<a
					key={section.id}
					href={`#${section.id}`}
					className='inline-flex min-h-11 shrink-0 items-center text-caption text-ink-muted-80 transition-colors hover:text-primary'
				>
					{section.label}
				</a>
			))}
		</nav>
	);
}
