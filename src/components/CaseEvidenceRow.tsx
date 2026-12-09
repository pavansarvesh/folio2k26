import { Link } from "react-router-dom";

import type { Project } from "../data/projects";
import { projectCaseNumber, projectRole } from "../lib/projectMeta";
import CasePreview from "./CasePreview";

type Props = {
	project: Project;
	index: number;
	layoutIndex?: number;
	hidePreviewOnMobile?: boolean;
};

export default function CaseEvidenceRow({
	project,
	index,
	layoutIndex,
	hidePreviewOnMobile = false,
}: Props) {
	const isEven = (layoutIndex ?? index) % 2 === 0;
	const demoHref = project.links.demo;
	const showDemo = Boolean(demoHref && demoHref !== "/");
	const mediaOrder = isEven ? "lg:order-1" : "lg:order-2";
	const textOrder = isEven ? "lg:order-2" : "lg:order-1";
	const statusColor =
		project.status === "Live" ? "bg-status-success" : "bg-primary";

	return (
		<article
			id={project.slug}
			className={`scroll-mt-24 border-t border-hairline ${
				hidePreviewOnMobile
					? "py-14 sm:py-14 lg:py-16"
					: "py-10 sm:py-14 lg:py-16"
			}`}
		>
			<div className='grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10'>
				<div
					className={`min-w-0 ${
						hidePreviewOnMobile ? "hidden sm:block" : ""
					} lg:col-span-7 ${mediaOrder}`}
				>
					<CasePreview project={project} />
				</div>

				<div className={`min-w-0 lg:col-span-5 ${textOrder}`}>
					<p className='font-code text-caption uppercase tracking-wide text-ink-muted-48'>
						{projectCaseNumber(index)}
						<span className='mx-2 text-primary'>/</span>
						{project.category}
					</p>

					<h2 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
						<Link
							to={`/projects/${project.slug}`}
							className='transition-colors hover:text-primary'
						>
							{project.title}
						</Link>
					</h2>
					<p className='mt-2 text-caption-strong text-primary'>
						{project.tagline}
					</p>
					<p className='mt-4 text-body-base text-ink-muted-80'>
						{project.description}
					</p>

					<dl className='mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-hairline py-4'>
						<div>
							<dt className='text-fine-print uppercase tracking-wide text-ink-muted-48'>
								Scope
							</dt>
							<dd className='mt-1 text-caption-strong text-ink'>
								{project.scope}
							</dd>
						</div>
						<div>
							<dt className='text-fine-print uppercase tracking-wide text-ink-muted-48'>
								Proof
							</dt>
							<dd className='mt-1 text-caption-strong text-ink'>
								{project.proof.value}
							</dd>
						</div>
						<div>
							<dt className='text-fine-print uppercase tracking-wide text-ink-muted-48'>
								Role
							</dt>
							<dd className='mt-1 text-caption-strong text-ink'>
								{projectRole(project.tech)}
							</dd>
						</div>
						<div>
							<dt className='text-fine-print uppercase tracking-wide text-ink-muted-48'>
								Status
							</dt>
							<dd className='mt-1 inline-flex items-center gap-2 text-caption-strong text-ink'>
								<span className={`size-1.5 rounded-full ${statusColor}`} />
								{project.status}
							</dd>
						</div>
					</dl>

					<div className='mt-4 flex flex-wrap gap-x-3 gap-y-1 text-caption text-ink-muted-48'>
						{project.tech.slice(0, 3).map((tech, techIndex) => (
							<span key={tech}>
								{techIndex > 0 ? <span aria-hidden='true'>· </span> : null}
								{tech}
							</span>
						))}
					</div>

					<div className='mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-body-base'>
						<Link
							to={`/projects/${project.slug}`}
							className='text-primary transition-colors hover:text-primary-focus'
						>
							Case study <span aria-hidden='true'>→</span>
						</Link>
						{showDemo ? (
							<a
								href={demoHref}
								target='_blank'
								rel='noreferrer'
								className='text-primary transition-colors hover:text-primary-focus'
							>
								Live site <span aria-hidden='true'>↗</span>
							</a>
						) : null}
						{project.links.github ? (
							<a
								href={project.links.github}
								target='_blank'
								rel='noreferrer'
								className='text-primary transition-colors hover:text-primary-focus'
							>
								Source <span aria-hidden='true'>↗</span>
							</a>
						) : null}
					</div>
				</div>
			</div>
		</article>
	);
}
