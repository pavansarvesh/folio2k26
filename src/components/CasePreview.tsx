import type { Project } from "../data/projects";

type Props = {
	project: Project;
	className?: string;
};

export default function CasePreview({ project, className = "" }: Props) {
	const demoHref = project.links.demo;
	const showDemo = Boolean(demoHref);

	return (
		<div
			className={`overflow-hidden rounded-lg border border-hairline bg-canvas shadow-product ${className}`}
		>
			{showDemo ? (
				<>
					<div className='relative aspect-[16/10] w-full'>
						<iframe
							src={demoHref}
							title={`${project.title} live preview`}
							loading='lazy'
							scrolling='no'
							referrerPolicy='no-referrer'
							className='pointer-events-none h-full w-full border-0 bg-canvas'
						/>
					</div>
					{/* <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-hairline bg-canvas-parchment px-4 py-3'>
						<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
							{project.proof.value} · {project.proof.label}
						</p>
						<p className='text-fine-print uppercase tracking-wide text-primary'>
							Live preview
						</p>
					</div> */}
				</>
			) : (
				<div className='flex aspect-[16/10] flex-col items-center justify-center bg-canvas-parchment px-6 text-center'>
					<p className='font-display text-display-lg leading-none text-ink sm:text-hero-display'>
						{project.proof.value}
					</p>
					<p className='mt-3 max-w-tight text-caption-strong uppercase tracking-wide text-primary'>
						{project.proof.label}
					</p>
				</div>
			)}
		</div>
	);
}
