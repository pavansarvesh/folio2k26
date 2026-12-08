import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import TableOfContents from "../components/TableOfContents";
import CasePreview from "../components/CasePreview";
import SectionJumpNav from "../components/SectionJumpNav";
import {
	projectCaseNumber,
	projectFocus,
	projectRole,
} from "../lib/projectMeta";
import { projects } from "../data/projects";

export default function ProjectPage() {
	const { slug } = useParams();

	const projectIndex = projects.findIndex((p) => p.slug === slug);
	const project = projectIndex >= 0 ? projects[projectIndex] : undefined;
	const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
	const nextProject =
		projectIndex >= 0 && projectIndex < projects.length - 1
			? projects[projectIndex + 1]
			: null;

	const description = project?.description?.trim();
	const caseStudy = project?.caseStudy;
	const summary =
		description && description.length > 0
			? description
			: caseStudy?.overview?.trim() ||
				"A short case study on the goals, decisions, and outcomes behind this project.";

	const linkEntries = project
		? (
				Object.entries(project.links) as Array<
					["github" | "demo" | "caseStudy", string | undefined]
				>
			).filter(([, href]) => Boolean(href))
		: [];

	const tocSections = [
		{ id: "overview", label: "Overview" },
		...(caseStudy?.problem?.trim()
			? [{ id: "problem", label: "Problem" }]
			: []),
		...(caseStudy?.solution?.trim()
			? [{ id: "approach", label: "Approach" }]
			: []),
		...(caseStudy?.highlights?.length
			? [{ id: "highlights", label: "Highlights" }]
			: []),
		...(caseStudy?.learnings?.length
			? [{ id: "learnings", label: "Learnings" }]
			: []),
		...(caseStudy?.nextSteps?.length
			? [{ id: "next-steps", label: "Next steps" }]
			: []),
		{ id: "tech-stack", label: "Tech stack" },
	];

	if (!project) {
		return (
			<div id='top' className='min-h-screen bg-canvas text-ink'>
				<Navbar />

				<main className='mx-auto w-full max-w-shell px-6 pb-16 pt-24 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-32'>
					<p className='text-caption-strong text-primary'>Project</p>
					<h1 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
						Project not found
					</h1>
					<p className='mt-5 max-w-copy text-body-base text-ink-muted-80'>
						This project doesn’t exist (or the link is wrong).
					</p>

					<div className='mt-8 flex flex-wrap items-center gap-3'>
						<Link
							to='/projects'
							className='inline-flex items-center justify-center rounded-pill bg-primary px-6 py-3 text-body-base text-on-primary transition-colors hover:bg-primary-focus active:scale-95'
						>
							Back to work
						</Link>
						<Link
							to='/'
							className='inline-flex items-center justify-center rounded-pill border border-primary px-6 py-3 text-body-base text-primary transition-colors hover:bg-primary hover:text-on-primary active:scale-95'
						>
							Go home
						</Link>
					</div>
				</main>

				<Footer />
			</div>
		);
	}

	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />

			<main>
				<header className='mx-auto w-full max-w-shell px-6 pb-8 pt-24 sm:pb-10 sm:pt-28 lg:px-12 lg:pt-32'>
					<Link
						to='/projects'
						className='text-caption text-primary transition-colors hover:text-primary-focus'
					>
						← All work
					</Link>

					<p className='mt-6 font-code text-caption uppercase tracking-wide text-primary'>
						{projectCaseNumber(projectIndex)}
						<span className='ml-3 text-ink-muted-48'>
							/ {project.category}
						</span>
					</p>
					<h1 className='mt-3 max-w-4xl font-display-md text-display-md text-ink sm:text-display-lg'>
						{project.title}
					</h1>
					<p className='mt-3 max-w-2xl font-lead-airy text-lead-airy text-ink-muted-80 sm:text-lead'>
						{project.tagline}
					</p>
					<p className='mt-5 max-w-2xl text-body-base text-ink-muted-80'>
						{summary}
					</p>

					{linkEntries.length ? (
						<div className='mt-5 flex flex-wrap items-center gap-5 text-caption'>
							{linkEntries.map(([kind, href]) => {
								const label =
									kind === "github"
										? "GitHub"
										: kind === "demo"
											? "Live demo"
											: "Case study";
								const isInternal = Boolean(href && href.startsWith("/"));

								if (!href) return null;
								return isInternal ? (
									<Link
										key={kind}
										to={href}
										className='text-primary transition-colors hover:text-primary-focus'
									>
										{label}
									</Link>
								) : (
									<a
										key={kind}
										href={href}
										target='_blank'
										rel='noreferrer'
										className='text-primary transition-colors hover:text-primary-focus'
									>
										{label}
									</a>
								);
							})}
						</div>
					) : null}

					<dl className='mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-hairline py-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4'>
						<div>
							<dt className='text-caption text-ink-muted-48'>Role</dt>
							<dd className='mt-1 text-body-strong text-ink'>
								{projectRole(project.tech)}
							</dd>
						</div>
						<div>
							<dt className='text-caption text-ink-muted-48'>Focus</dt>
							<dd className='mt-1 text-body-strong text-ink'>
								{projectFocus(project.tech)}
							</dd>
						</div>
						<div>
							<dt className='text-caption text-ink-muted-48'>Stack</dt>
							<dd className='mt-1 text-caption text-ink-muted-80'>
								{project.tech.slice(0, 4).join(" · ")}
							</dd>
						</div>
						<div>
							<dt className='text-caption text-ink-muted-48'>Status</dt>
							<dd className='mt-1 inline-flex items-center gap-2 text-body-strong text-ink'>
								<span
									className='h-1.5 w-1.5 rounded-full bg-status-success'
									aria-hidden='true'
								/>
								{project.status}
							</dd>
						</div>
					</dl>
				</header>

				<div className='mx-auto w-full max-w-shell px-6 lg:hidden lg:px-12'>
					<SectionJumpNav sections={tocSections} label='Project sections' />
				</div>

				<section className='mx-auto w-full max-w-article px-6 pb-12'>
					<CasePreview project={project} />
				</section>

				<section className='mx-auto w-full max-w-shell px-6 pb-20 lg:px-12'>
					<div className='flex flex-col gap-2 border-y border-hairline py-6 sm:flex-row sm:items-baseline sm:gap-8'>
						<p className='text-caption-strong uppercase tracking-wide text-primary'>
							Proof
						</p>
						<p className='text-body-base text-ink-muted-80'>
							<span className='font-display text-display-md leading-none text-ink'>
								{project.proof.value}
							</span>{" "}
							 {project.proof.label}
						</p>
					</div>

					<div className='mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start'>
						<article className='min-w-0'>
							<div className='max-w-3xl space-y-10'>
								<section id='overview' className='scroll-mt-24'>
									<h2 className='font-display-md text-display-md text-ink'>
										Overview
									</h2>
									<p className='mt-3 text-body-base text-ink-muted-80'>
										{caseStudy?.overview?.trim()
											? caseStudy.overview
											: "A short case study on the goals, decisions, and outcomes behind this project."}
									</p>
								</section>

								{caseStudy?.problem?.trim() ? (
									<section id='problem' className='scroll-mt-24'>
										<h2 className='font-display-md text-display-md text-ink'>
											Problem
										</h2>
										<p className='mt-3 text-body-base text-ink-muted-80'>
											{caseStudy.problem}
										</p>
									</section>
								) : null}

								{caseStudy?.solution?.trim() ? (
									<section id='approach' className='scroll-mt-24'>
										<h2 className='font-display-md text-display-md text-ink'>
											Approach
										</h2>
										<p className='mt-3 text-body-base text-ink-muted-80'>
											{caseStudy.solution}
										</p>
									</section>
								) : null}

								{caseStudy?.highlights?.length ? (
									<section
										id='highlights'
										className='scroll-mt-24 rounded-lg border border-hairline bg-canvas-parchment p-lg'
									>
										<h2 className='font-display-lg text-tagline text-ink'>
											Highlights
										</h2>
										<ul className='mt-3 list-disc space-y-2 pl-5 text-body-base text-ink-muted-80 marker:text-primary'>
											{caseStudy.highlights.map((item) => (
												<li key={item}>{item}</li>
											))}
										</ul>
									</section>
								) : null}

								{caseStudy?.learnings?.length ? (
									<section id='learnings' className='scroll-mt-24'>
										<h2 className='font-display-md text-display-md text-ink'>
											Learnings
										</h2>
										<ul className='mt-3 list-disc space-y-2 pl-5 text-body-base text-ink-muted-80 marker:text-primary'>
											{caseStudy.learnings.map((item) => (
												<li key={item}>{item}</li>
											))}
										</ul>
									</section>
								) : null}

								{caseStudy?.nextSteps?.length ? (
									<section id='next-steps' className='scroll-mt-24'>
										<h2 className='font-display-md text-display-md text-ink'>
											Next steps
										</h2>
										<ul className='mt-3 list-disc space-y-2 pl-5 text-body-base text-ink-muted-80 marker:text-primary'>
											{caseStudy.nextSteps.map((item) => (
												<li key={item}>{item}</li>
											))}
										</ul>
									</section>
								) : null}

								<section id='tech-stack' className='scroll-mt-24'>
									<h2 className='font-display-md text-display-md text-ink'>
										Tech stack
									</h2>
									<div className='mt-3 flex flex-wrap gap-2'>
										{project.tech.map((t) => (
											<span
												key={t}
												className='rounded-pill bg-canvas-parchment px-3 py-1 text-caption text-ink-muted-80'
											>
												{t}
											</span>
										))}
									</div>
								</section>
							</div>

							<nav
								aria-label='Project navigation'
								className='mt-16 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2'
							>
								{previousProject ? (
									<Link
										to={`/projects/${previousProject.slug}`}
										className='group rounded-lg border border-hairline p-lg transition-colors hover:border-primary'
									>
										<span className='text-caption text-ink-muted-48'>
											Previous case
										</span>
										<span className='mt-2 block font-display-md text-tagline text-ink transition-colors group-hover:text-primary'>
											{previousProject.title}
										</span>
									</Link>
								) : (
									<span aria-hidden='true' />
								)}

								{nextProject ? (
									<Link
										to={`/projects/${nextProject.slug}`}
										className='group rounded-lg border border-hairline p-lg text-left transition-colors hover:border-primary sm:text-right'
									>
										<span className='text-caption text-ink-muted-48'>
											Next case
										</span>
										<span className='mt-2 block font-display-md text-tagline text-ink transition-colors group-hover:text-primary'>
											{nextProject.title}
										</span>
									</Link>
								) : null}
							</nav>
						</article>

						<aside className='hidden lg:block'>
							<div className='sticky top-24 rounded-lg border border-hairline bg-canvas p-lg'>
								<TableOfContents sections={tocSections} />
							</div>
						</aside>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
}
