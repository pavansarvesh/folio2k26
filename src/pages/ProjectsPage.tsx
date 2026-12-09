import { Link } from "react-router-dom";

import CaseEvidenceRow from "../components/CaseEvidenceRow";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SectionJumpNav from "../components/SectionJumpNav";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { projectCaseNumber } from "../lib/projectMeta";

function ArchiveProject({ project, index }: { project: Project; index: number }) {
	const demoHref = project.links.demo;
	const showDemo = Boolean(demoHref && demoHref !== "/");

	return (
		<article
			id={project.slug}
			className='scroll-mt-24 border-t border-hairline py-7 sm:py-9'
		>
			<div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10'>
				<div className='min-w-0'>
					<p className='font-code text-caption uppercase tracking-wide text-ink-muted-48'>
						{projectCaseNumber(index)}
						<span className='mx-2 text-primary'>/</span>
						{project.category}
					</p>
					<h3 className='mt-3 font-display-md text-display-md text-ink'>
						<Link
							to={`/projects/${project.slug}`}
							className='transition-colors hover:text-primary'
						>
							{project.title}
						</Link>
					</h3>
					<p className='mt-2 text-caption-strong text-primary'>
						{project.tagline}
					</p>
					<p className='mt-3 max-w-copy text-body-base text-ink-muted-80'>
						{project.description}
					</p>

					<div className='mt-4 flex flex-wrap gap-x-3 gap-y-1 text-caption text-ink-muted-48'>
						{project.tech.slice(0, 4).map((tech, techIndex) => (
							<span key={tech}>
								{techIndex > 0 ? <span aria-hidden='true'>· </span> : null}
								{tech}
							</span>
						))}
					</div>

					<div className='mt-5 flex flex-wrap gap-x-5 gap-y-2 text-body-base'>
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

				<div className='border-l border-hairline pl-5 lg:self-center'>
					<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
						Proof point
					</p>
					<p className='mt-2 font-display text-display-md text-ink'>
						{project.proof.value}
					</p>
					<p className='mt-1 text-caption text-ink-muted-48'>
						{project.proof.label}
					</p>
				</div>
			</div>
		</article>
	);
}

export default function ProjectsPage() {
	const featuredProjects = projects.filter((project) => project.featured);
	const archiveProjects = projects.filter((project) => !project.featured);
	const liveCount = projects.filter((project) => project.status === "Live").length;
	const openSourceCount = projects.filter(
		(project) => project.status === "Open source",
	).length;

	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />

			<main>
				<header className='mx-auto w-full max-w-shell px-6 pt-24 sm:pt-28 lg:px-12 lg:pt-32'>
					<div className='flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4'>
						<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
							Work <span className='px-2 text-primary'>/</span> Project index
						</p>
						<p className='text-caption text-ink-muted-48'>
							{projects.length.toString().padStart(2, "0")} projects
						</p>
					</div>

					<div className='grid gap-6 py-10 sm:gap-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20'>
						<h1 className='font-display text-statement uppercase text-ink lg:col-span-7'>
							<span className='block'>Ideas, built</span>
							<span className='block text-primary'>into systems.</span>
						</h1>

						<div className='flex flex-col justify-end lg:col-span-4 lg:col-start-9'>
							<p className='text-caption-strong text-primary'>Selected work</p>
							<p className='mt-3 text-body-base leading-relaxed text-ink-muted-80'>
								From community platforms to computer vision and networking,
								these projects turn curious questions into working software.
								Each one includes the decisions, details, and proof behind the
								build.
							</p>
							<a
								href='#selected-work'
								className='mt-6 w-fit text-body-base text-primary transition-colors hover:text-primary-focus'
							>
								Explore the work <span aria-hidden='true'>↓</span>
							</a>
						</div>
					</div>

					<div className='grid grid-cols-3 border-y border-hairline py-5 sm:py-6'>
						<div>
							<p className='font-display text-display-md text-ink'>
								{projects.length.toString().padStart(2, "0")}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>Projects</p>
						</div>
						<div className='border-l border-hairline pl-4 sm:pl-8'>
							<p className='font-display text-display-md text-ink'>
								{liveCount.toString().padStart(2, "0")}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>Live</p>
						</div>
						<div className='border-l border-hairline pl-4 sm:pl-8'>
							<p className='font-display text-display-md text-ink'>
								{openSourceCount.toString().padStart(2, "0")}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>Open source</p>
						</div>
					</div>

					<nav className='hidden py-6 lg:block' aria-label='Jump to a project'>
						<p className='mb-3 font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
							Jump to a project
						</p>
						<div className='flex flex-wrap gap-x-5 gap-y-2'>
							{projects.map((project, index) => (
								<a
									key={project.slug}
									href={`#${project.slug}`}
									className='text-caption text-ink-muted-80 transition-colors hover:text-primary'
								>
									<span className='mr-1 font-code text-fine-print text-primary'>
										{projectCaseNumber(index)}
									</span>
									{project.title}
								</a>
							))}
						</div>
					</nav>
				</header>

				<div className='mx-auto w-full max-w-shell px-6 lg:hidden lg:px-12'>
					<SectionJumpNav
						label='Jump to a project'
						sections={projects.map((project) => ({
							id: project.slug,
							label: project.title,
						}))}
					/>
				</div>

				<section
					id='selected-work'
					className='mx-auto w-full max-w-shell scroll-mt-24 px-6 pt-10 sm:pt-8 lg:px-12'
				>
					<div className='flex flex-col gap-3 border-t border-hairline pt-8 sm:flex-row sm:items-end sm:justify-between'>
						<div>
							<p className='text-caption-strong text-primary'>
								Featured work{" "}
								<span className='ml-2 font-code text-caption'>
									{featuredProjects.length.toString().padStart(2, "0")}
								</span>
							</p>
							<h2 className='mt-2 font-display-md text-display-md text-ink sm:text-display-lg'>
								Built, tested, and put to use.
							</h2>
						</div>
						<p className='max-w-copy text-caption text-ink-muted-48'>
							A closer look at the projects that best represent how I work.
						</p>
					</div>

					<div className='mt-8'>
						{featuredProjects.map((project, featuredIndex) => (
							<CaseEvidenceRow
								key={project.slug}
								project={project}
								index={projects.indexOf(project)}
								layoutIndex={featuredIndex}
							/>
						))}
					</div>
				</section>

				{archiveProjects.length > 0 ? (
					<section className='mx-auto w-full max-w-shell px-6 pt-14 lg:px-12'>
						<div className='border-t border-hairline pt-8'>
							<p className='text-caption-strong text-primary'>Further work</p>
							<h2 className='mt-2 font-display-md text-display-md text-ink sm:text-display-lg'>
								Small builds. Real lessons.
							</h2>
							<p className='mt-3 max-w-copy text-body-base text-ink-muted-80'>
								Experiments in learning, computer vision, and systems
								programming.
							</p>
						</div>

						<div className='mt-8'>
							{archiveProjects.map((project) => (
								<ArchiveProject
									key={project.slug}
									project={project}
									index={projects.indexOf(project)}
								/>
							))}
						</div>
					</section>
				) : null}

				<section className='mx-auto mt-16 w-full max-w-shell border-t border-hairline px-6 py-16 lg:px-12'>
					<p className='text-caption-strong text-primary'>Next</p>
					<div className='mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between'>
						<div>
							<h2 className='font-display-md text-display-md text-ink sm:text-display-lg'>
								Have a good problem to solve?
							</h2>
							<p className='mt-3 max-w-copy text-body-base text-ink-muted-80'>
								I’m open to Full Stack engineering roles and thoughtful product
								work.
							</p>
						</div>
						<a
							href='/contacts'
							className='inline-flex w-fit shrink-0 items-center gap-2 rounded-pill bg-primary px-5 py-3 text-body-base text-on-primary transition-colors hover:bg-primary-focus active:scale-95'
						>
							Get in touch <span aria-hidden='true'>↗</span>
						</a>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
}
