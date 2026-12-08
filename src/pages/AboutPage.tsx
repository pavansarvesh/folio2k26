import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import TableOfContents from "../components/TableOfContents";
import SectionJumpNav from "../components/SectionJumpNav";
import SKILLS from "../data/skills";
import { education } from "../data/education";
import { experiences } from "../data/experience";
import { tools } from "../data/tools";

const aboutSections = [
	{ id: "introduction", label: "Overview" },
	{ id: "education", label: "Education" },
	{ id: "experience", label: "Experience" },
	{ id: "skills", label: "Skills" },
	{ id: "toolkit", label: "Toolkit" },
];

function renderTextWithLinks(text: string): ReactNode[] {
	return text.split(/(https?:\/\/\S+)/g).map((part, index) => {
		if (!/^https?:\/\/\S+$/.test(part)) {
			return <span key={`text-${index}`}>{part}</span>;
		}

		return (
			<a
				key={`link-${index}`}
				href={part}
				target='_blank'
				rel='noreferrer'
				className='text-primary underline-offset-4 hover:underline'
			>
				{part}
			</a>
		);
	});
}

function renderDescription(description: string): ReactNode {
	const normalized = description.replace(/\r\n/g, "\n").trim();
	if (!normalized) return null;

	const linesFromNewlines = normalized
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean);
	const linesFromDashes = normalized
		.split(/\s+-\s+/g)
		.map((line) => line.trim())
		.filter(Boolean);
	const lines =
		linesFromNewlines.length > 1 ? linesFromNewlines : linesFromDashes;

	if (lines.length <= 1) return renderTextWithLinks(normalized);

	return (
		<ul className='space-y-1'>
			{lines.map((line, index) => {
				const cleaned = line.replace(/^[-•]\s*/, "");
				return (
					<li key={`${index}-${cleaned.slice(0, 16)}`} className='flex gap-2'>
						<span className='text-primary' aria-hidden='true'>
							/
						</span>
						<span className='min-w-0'>{renderTextWithLinks(cleaned)}</span>
					</li>
				);
			})}
		</ul>
	);
}

function SectionHeading({
	number,
	title,
	description,
}: {
	number: string;
	title: string;
	description: string;
}) {
	return (
		<div className='flex gap-4 sm:gap-6'>
			<span className='pt-1 font-code text-caption text-primary'>{number}</span>
			<div>
				<h2 className='font-display text-tagline text-ink'>{title}</h2>
				<p className='mt-2 max-w-copy text-caption text-ink-muted-48'>
					{description}
				</p>
			</div>
		</div>
	);
}

export default function AboutPage() {
	const toolGroups = Array.from(
		new Map(tools.map((group) => [group.id, group])).values(),
	);
	const degree = education.find((item) => item.course.startsWith("B.Tech"));
	const currentRole = experiences.find((item) => item.endDate === "Present");

	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />

			<main className='mx-auto w-full max-w-shell px-6 pb-16 pt-24 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-32'>
				<header id='introduction' className='scroll-mt-24'>
					<div className='flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4'>
						<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
							About <span className='px-2 text-primary'>/</span> A little
							context
						</p>
						<p className='text-caption text-ink-muted-48'>Bengaluru, India</p>
					</div>

					<div className='grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20'>
						<h1 className='font-display text-statement uppercase text-ink lg:col-span-7'>
							<span className='block'>Curious by nature.</span>
							<span className='block text-primary'>Builder by practice.</span>
						</h1>

						<div className='flex flex-col justify-end lg:col-span-4 lg:col-start-9'>
							<p className='text-caption-strong text-primary'>
								The short version
							</p>
							<p className='mt-3 text-body-base leading-relaxed text-ink-muted-80'>
								I study Electronics and Computer Engineering at Amrita Vishwa
								Vidyapeetham in Bengaluru. Alongside that, I build backend
								systems, APIs, data models, and smart contracts and enjoy
								bringing all the pieces together into complete products.
							</p>
							<div className='mt-6 flex flex-wrap gap-x-6 gap-y-3 text-body-base'>
								<Link
									to='/projects'
									className='text-primary transition-colors hover:text-primary-focus'
								>
									Explore my work <span aria-hidden='true'>↗</span>
								</Link>
								<a
									href='/contacts'
									className='text-ink-muted-80 transition-colors hover:text-primary'
								>
									Get in touch <span aria-hidden='true'>↗</span>
								</a>
							</div>
						</div>
					</div>

					<div className='grid gap-6 border-y border-hairline py-6 sm:grid-cols-3 sm:gap-8'>
						<div>
							<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
								Currently studying
							</p>
							<p className='mt-2 text-body-strong text-ink'>
								{degree?.course ?? "Electronics and Computer Engineering"}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>
								{degree
									? `${degree.institute} · ${degree.startDate}–${degree.endDate}`
									: "Amrita Vishwa Vidyapeetham"}
							</p>
						</div>
						<div>
							<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
								Community
							</p>
							<p className='mt-2 text-body-strong text-ink'>
								{currentRole?.expTitle ?? "Building with the community"}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>
								{currentRole?.company ?? "Bengaluru"}
							</p>
						</div>
						<div>
							<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
								Interested in
							</p>
							<p className='mt-2 text-body-strong text-ink'>
								Backend · Web3 · Product engineering
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>
								From first sketch to shipped software
							</p>
						</div>
					</div>
				</header>

				<div className='mt-8 lg:hidden'>
					<SectionJumpNav sections={aboutSections} label='About page sections' />
				</div>

				<div className='mt-10 grid gap-12 lg:mt-12 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16'>
					<aside className='hidden lg:block'>
						<div className='sticky top-24'>
							<TableOfContents sections={aboutSections} />
							<p className='mt-8 border-t border-hairline pt-4 text-caption text-ink-muted-48'>
								A few notes on what I’ve studied, worked on, and like to build.
							</p>
						</div>
					</aside>

					<div className='min-w-0 space-y-12 sm:space-y-20'>
						<section id='education' className='scroll-mt-24'>
							<SectionHeading
								number='01'
								title='Education'
								description='The foundation behind the way I think about systems.'
							/>

							<div className='mt-8'>
								{education.map((item, index) => (
									<article
										key={item.slug}
										className='grid gap-3 border-t border-hairline py-5 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:items-start sm:gap-6'
									>
										<p className='font-code text-caption text-primary'>
											0{index + 1}
										</p>
										<div>
											<h3 className='text-body-strong text-ink'>
												{item.course}
											</h3>
											<p className='mt-1 text-caption text-ink-muted-48'>
												{item.institute} · {item.location}
											</p>
										</div>
										<p className='text-caption tabular-nums text-ink-muted-48 sm:text-right'>
											{item.startDate} {item.endDate}
										</p>
									</article>
								))}
							</div>
						</section>

						<section id='experience' className='scroll-mt-24'>
							<SectionHeading
								number='02'
								title='Experience'
								description='Community, collaboration, and learning by doing.'
							/>

							<div className='mt-8'>
								{experiences.map((item, index) => (
									<article
										key={item.slug}
										className='grid gap-3 border-t border-hairline py-5 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:gap-6'
									>
										<p className='font-code text-caption text-primary'>
											0{index + 1}
										</p>
										<div className='min-w-0'>
											<h3 className='text-body-strong text-ink'>
												{item.expTitle}
											</h3>
											<p className='mt-1 text-caption text-ink-muted-48'>
												{item.company}
												{item.location ? ` · ${item.location}` : ""}
											</p>
											<div className='mt-3 text-caption leading-relaxed text-ink-muted-80'>
												{renderDescription(item.description)}
											</div>
										</div>
										<p className='text-caption tabular-nums text-ink-muted-48 sm:text-right'>
											{item.startDate} {item.endDate}
										</p>
									</article>
								))}
							</div>
						</section>

						<section id='skills' className='scroll-mt-24'>
							<SectionHeading
								number='03'
								title='Skills'
								description='A broad toolkit, with an interest in how the layers connect.'
							/>

							<div className='mt-8 grid gap-x-8 sm:grid-cols-2'>
								{SKILLS.map((group) => (
									<div
										key={group.category}
										className='border-t border-hairline py-5'
									>
										<h3 className='text-body-strong text-ink'>
											{group.category}
										</h3>
										<div className='mt-3 flex flex-wrap gap-2'>
											{group.items.map((skill) => (
												<span
													key={skill}
													className='rounded-pill border border-hairline px-3 py-1 text-caption text-ink-muted-80'
												>
													{skill.trim()}
												</span>
											))}
										</div>
									</div>
								))}
							</div>
						</section>

						<section id='toolkit' className='scroll-mt-24'>
							<SectionHeading
								number='04'
								title='Toolkit'
								description='The everyday tools and hardware behind the work.'
							/>

							<div className='mt-8 grid gap-x-8 md:grid-cols-2'>
								{toolGroups.map((group, groupIndex) => (
									<section
										key={group.id}
										className='border-t border-hairline py-5'
									>
										<div className='flex items-baseline justify-between gap-4'>
											<h3 className='text-body-strong text-ink'>
												{group.category}
											</h3>
											<span className='font-code text-fine-print text-ink-muted-48'>
												0{groupIndex + 1}
											</span>
										</div>
										<div className='mt-3 divide-y divide-hairline'>
											{group.tool.map((tool) => (
												<a
													key={tool.id}
													href={tool.link}
													target='_blank'
													rel='noreferrer'
													className='group flex items-center gap-3 py-3'
												>
													<span className='flex size-10 shrink-0 items-center justify-center rounded-md border border-hairline'>
														<img
															src={tool.iconPath}
															alt=''
															className='size-6 object-contain'
															loading='lazy'
														/>
													</span>
													<span className='min-w-0 flex-1'>
														<span className='block truncate text-caption-strong text-ink transition-colors group-hover:text-primary'>
															{tool.name}
														</span>
														<span className='mt-0.5 block truncate text-caption text-ink-muted-48'>
															{tool.description}
														</span>
													</span>
													<span
														className='text-caption text-ink-muted-48 transition-colors group-hover:text-primary'
														aria-hidden='true'
													>
														↗
													</span>
												</a>
											))}
										</div>
									</section>
								))}
							</div>
						</section>

						<section className='border-t border-hairline pt-8'>
							<p className='text-caption-strong text-primary'>Next up</p>
							<div className='mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between'>
								<div>
									<h2 className='max-w-2xl font-display-md text-display-md text-ink sm:text-display-lg'>
										Good things happen when thoughtful people build together.
									</h2>
									<p className='mt-3 max-w-copy text-body-base text-ink-muted-80'>
										If you’re working on something useful, I’d love to hear
										about it.
									</p>
								</div>
								<a
									href='mailto:pavansarveshr@gmail.com'
									className='inline-flex w-fit shrink-0 items-center gap-2 rounded-pill bg-primary px-5 py-3 text-body-base text-on-primary transition-colors hover:bg-primary-focus active:scale-95'
								>
									Say hello <span aria-hidden='true'>↗</span>
								</a>
							</div>
						</section>
					</div>
				</div>
			</main>

			<Footer />
		</div>
	);
}
