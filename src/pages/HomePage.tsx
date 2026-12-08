import { Link } from "react-router-dom";

import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CodingStats from "../components/CodingStats";
import SpotifyRecentlyPlayed from "../components/SpotifyRecentlyPlayed";
import CaseEvidenceRow from "../components/CaseEvidenceRow";
import BlogCard from "../components/BlogCard";

import { projects } from "../data/projects";
import { experiences } from "../data/experience";
import { blogs } from "../../.velite";
import slugify from "../lib/slugify";

const latestBlogs = [...blogs]
	.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
	.slice(0, 2);

const HomePage = () => {
	const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />

			<main>
				<Hero />

				<div id='selected-work'>
					<section className='bg-canvas text-ink'>
						<div className='mx-auto w-full max-w-shell px-6 pb-12 pt-16 sm:pb-12 sm:pt-20 lg:px-12'>
							<div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
								<div>
									<p className='text-caption-strong text-primary'>
										Selected work
									</p>
									<h2 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
										Three products, shipped end to end.
									</h2>
								</div>
								<Link
									to='/projects'
									className='text-body-base text-primary transition-colors hover:text-primary-focus'
								>
									All work <span aria-hidden='true'>→</span>
								</Link>
							</div>
							<p className='mt-4 max-w-2xl text-body-base text-ink-muted-80'>
								Each one covers the full path  interface, data model, API, and
								the details that make it hold up in production.
							</p>
						</div>

						<div className='mx-auto w-full max-w-shell px-6 pb-8 lg:px-12'>
							{featuredProjects.map((project, index) => (
								<CaseEvidenceRow
									key={project.slug}
									project={project}
									index={index}
									hidePreviewOnMobile
								/>
							))}
						</div>
					</section>
				</div>

				<section className='bg-canvas'>
					<div className='mx-auto w-full max-w-shell px-6 py-12 sm:py-20 lg:px-12'>
						<div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
							<div>
								<p className='text-caption-strong text-primary'>Experience</p>
								<h2 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
									Where I’ve worked.
								</h2>
							</div>
							<Link
								to='/resume'
								className='text-body-base text-primary transition-colors hover:text-primary-focus'
							>
								Full résumé →
							</Link>
						</div>

						<ul className='mt-8 border-t border-hairline'>
							{experiences.slice(0, 4).map((experience) => (
								<li
									key={experience.slug}
									className='grid gap-2 border-b border-hairline py-5 sm:grid-cols-12 sm:gap-4'
								>
									<div className='sm:col-span-7'>
										<p className='text-body-strong text-ink'>
											{experience.expTitle}
										</p>
										<p className='mt-1 text-caption text-ink-muted-48'>
											{experience.company}
											{experience.location ? ` · ${experience.location}` : ""}
										</p>
									</div>
									<div className='sm:col-span-5 sm:text-right'>
										<p className='text-caption text-ink-muted-48'>
											{experience.startDate}  {experience.endDate}
										</p>
										<p className='mt-1 text-caption text-ink-muted-80'>
											{experience.description}
										</p>
									</div>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section className='bg-canvas-parchment'>
					<div className='mx-auto w-full max-w-shell px-6 py-12 sm:py-20 lg:px-12'>
						<div className='max-w-article'>
							<p className='text-caption-strong text-primary'>Live signals</p>
							<h2 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
								What I’m building with.
							</h2>
							<p className='mt-4 text-body-base text-ink-muted-80'>
								Coding activity and the last track on repeat, pulled from
								WakaTime and Spotify.
							</p>
						</div>

						<div className='mt-8 grid gap-6 md:grid-cols-2'>
							<div className='min-w-0 rounded-lg border border-hairline bg-canvas p-lg'>
								<CodingStats />
							</div>
							<div className='min-w-0 rounded-lg border border-hairline bg-canvas p-lg'>
								<SpotifyRecentlyPlayed />
							</div>
						</div>
					</div>
				</section>

				{latestBlogs.length ? (
					<section className='bg-canvas'>
						<div className='mx-auto w-full max-w-shell px-6 py-12 sm:py-20 lg:px-12'>
							<div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
								<div>
									<p className='text-caption-strong text-primary'>Writing</p>
									<h2 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
										Notes from the build.
									</h2>
								</div>
								<Link
									to='/blogs'
									className='text-body-base text-primary transition-colors hover:text-primary-focus'
								>
									All posts →
								</Link>
							</div>

							<div className='mt-8 grid gap-6 md:grid-cols-2'>
								{latestBlogs.map((blog) => (
									<BlogCard
										key={blog.slug ?? slugify(blog.title)}
										blog={blog}
									/>
								))}
							</div>
						</div>
					</section>
				) : null}

				<section className='bg-canvas text-ink'>
					<div className='mx-auto flex w-full max-w-article flex-col items-center px-6 py-12 text-center sm:py-section'>
						<p className='text-caption-strong text-primary'>Contact</p>
						<h2 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
							Let’s build something that ships.
						</h2>
						<p className='mt-4 max-w-copy text-body-base text-ink-muted-80'>
							Open to Full Stack engineering roles and product work. The fastest
							way to reach me is email.
						</p>
						<div className='mt-7 flex flex-col items-center gap-3 sm:flex-row'>
							<a
								href='mailto:pavansarveshr@gmail.com'
								className='inline-flex items-center justify-center rounded-pill bg-primary px-6 py-3 text-body-base text-on-primary transition-colors hover:bg-primary-focus active:scale-95'
							>
								Email me
							</a>
							<a
								href='https://www.linkedin.com/in/pavansarvesh/'
								target='_blank'
								rel='noreferrer'
								className='inline-flex items-center justify-center rounded-pill border border-primary px-6 py-3 text-body-base text-primary transition-colors hover:bg-primary hover:text-on-primary active:scale-95'
							>
								LinkedIn
							</a>
						</div>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default HomePage;
