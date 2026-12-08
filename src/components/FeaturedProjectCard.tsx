import type { Project } from "../data/projects";
import { Link } from "react-router-dom";

type Props = {
	project: Project;
	tone?: 1 | 2 | 3;
};

const tones = {
	1: "bg-surface-tile-1",
	2: "bg-surface-tile-2",
	3: "bg-surface-tile-3",
} as const;

export default function FeaturedProjectCard({ project, tone = 1 }: Props) {
	const demoHref = project.links.demo;
	const showDemo = Boolean(demoHref && demoHref !== "/");
	const canPreview = showDemo;
	const eyebrow = project.tech.slice(0, 2).join(" / ");

	return (
		<section className={`${tones[tone]} text-ink`}>
			<div className='mx-auto flex w-full max-w-article flex-col items-center px-6 py-16 text-center sm:py-section'>
				<p className='text-caption-strong text-primary'>{eyebrow}</p>

				<Link to={`/projects/${project.slug}`} className='mt-3'>
					<h2 className='font-display-md text-display-md text-ink transition-colors hover:text-primary sm:text-display-lg'>
						{project.title}
					</h2>
				</Link>

				<p className='mt-3 max-w-2xl font-lead-airy text-lead-airy text-ink-muted-80 sm:text-lead'>
					{project.tagline}
				</p>

				<div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
					<Link
						to={`/projects/${project.slug}`}
						className='inline-flex items-center justify-center rounded-pill bg-primary px-6 py-3 text-body-base text-on-primary transition-colors hover:bg-primary-focus active:scale-95'
					>
						Case study
					</Link>
					{showDemo ? (
						<a
							href={demoHref}
							target='_blank'
							rel='noreferrer'
							className='inline-flex items-center justify-center rounded-pill border border-primary px-6 py-3 text-body-base text-primary transition-colors hover:bg-primary hover:text-on-primary active:scale-95'
						>
							Live site
						</a>
					) : null}
				</div>

				<div className='mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2'>
					{project.tech.slice(0, 4).map((tech) => (
						<span
							key={tech}
							className='rounded-pill border border-hairline px-3 py-1 text-caption text-ink-muted-80'
						>
							{tech}
						</span>
					))}
				</div>
			</div>

			<div className='mx-auto w-full max-w-article px-6 pb-16 sm:pb-section'>
				{canPreview ? (
					<div className='shadow-product overflow-hidden rounded-lg border border-hairline bg-canvas'>
						<div className='relative aspect-[16/10] w-full'>
							<iframe
								src={demoHref}
								title={`${project.title} preview`}
								loading='lazy'
								scrolling='no'
								referrerPolicy='no-referrer'
								className='pointer-events-none h-full w-full border-0 bg-canvas'
							/>
						</div>
					</div>
				) : (
					<div className='shadow-product overflow-hidden rounded-lg border border-hairline bg-canvas'>
						<div className='flex items-center gap-2 border-b border-hairline px-4 py-3'>
							<span className='h-2 w-2 rounded-full bg-hairline' />
							<span className='h-2 w-2 rounded-full bg-hairline' />
							<span className='h-2 w-2 rounded-full bg-hairline' />
							<span className='ml-2 font-code text-fine-print text-ink-muted-48'>
								pavansarvesh.me
							</span>
						</div>
						<div className='flex aspect-[16/10] flex-col items-center justify-center px-6 text-center'>
							<p className='font-display-md text-display-md text-ink sm:text-display-lg'>
								{project.title}
							</p>
							<p className='mt-2 text-caption text-primary'>
								Full Stack · Design · Deployment
							</p>
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
