import { Link } from "react-router-dom";

import BlogCard from "../components/BlogCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import slugify from "../lib/slugify";
import { blogs } from "../../.velite";

const BlogsPage = () => {
	const sortedBlogs = [...blogs].sort((a, b) => {
		const aTime = new Date(a.date).getTime();
		const bTime = new Date(b.date).getTime();
		if (Number.isNaN(aTime) || Number.isNaN(bTime)) {
			return String(b.date).localeCompare(String(a.date));
		}
		return bTime - aTime;
	});

	const latestBlog = sortedBlogs[0];
	const latestSlug = latestBlog
		? (latestBlog.slug ?? slugify(latestBlog.title))
		: undefined;

	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />

			<main>
				<header className='mx-auto w-full max-w-shell px-6 pt-24 sm:pt-28 lg:px-12 lg:pt-32'>
					<div className='flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4'>
						<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
							Writing <span className='px-2 text-primary'>/</span> Field notes
						</p>
						<p className='text-caption text-ink-muted-48'>
							{sortedBlogs.length.toString().padStart(2, "0")}{" "}
							{sortedBlogs.length === 1 ? "article" : "articles"}
						</p>
					</div>

					<div className='grid gap-6 py-10 sm:gap-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20'>
						<h1 className='font-display text-statement uppercase text-ink lg:col-span-7'>
							<span className='block'>Thoughts from</span>
							<span className='block text-primary'>the build.</span>
						</h1>

						<div className='flex flex-col justify-end lg:col-span-4 lg:col-start-9'>
							<p className='text-caption-strong text-primary'>Why I write</p>
							<p className='mt-3 text-body-base leading-relaxed text-ink-muted-80'>
								Notes on engineering, emerging technology, and the ideas that
								change how we build. Clear explanations first; noise left out.
							</p>
							{latestSlug ? (
								<a
									href={`#${latestSlug}`}
									className='mt-6 w-fit text-body-base text-primary transition-colors hover:text-primary-focus'
								>
									Read the latest <span aria-hidden='true'>↓</span>
								</a>
							) : null}
						</div>
					</div>
				</header>

				<section
					id='writing-list'
					className='mx-auto w-full max-w-shell scroll-mt-24 px-6 pb-20 lg:px-12'
				>
					{sortedBlogs.length ? (
						<div className='grid gap-8 border-t border-hairline pt-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16'>
							<div>
								<p className='font-code text-caption uppercase tracking-wide text-primary'>
									Latest notes
								</p>
								<p className='mt-2 text-caption text-ink-muted-48'>
									Ideas, research, and lessons worth keeping.
								</p>
							</div>

							<div>
								{sortedBlogs.map((blog, index) => (
									<BlogCard
										key={blog.slug ?? slugify(blog.title)}
										blog={blog}
										featured={index === 0}
									/>
								))}
							</div>
						</div>
					) : (
						<div className='border-t border-hairline pt-8'>
							<p className='text-caption-strong text-primary'>Coming soon</p>
							<h2 className='mt-3 font-display-md text-display-md text-ink sm:text-display-lg'>
								The first note is taking shape.
							</h2>
							<p className='mt-3 max-w-copy text-body-base text-ink-muted-80'>
								Check back soon for writing on engineering, technology, and
								things I’m learning along the way.
							</p>
						</div>
					)}

					<div className='mt-16 border-t border-hairline pt-6'>
						<p className='text-caption text-ink-muted-48'>
							Want to see the ideas in practice?
						</p>
						<Link
							to='/projects'
							className='mt-2 inline-flex items-center gap-1 text-body-base text-primary transition-colors hover:text-primary-focus'
						>
							Explore the projects <span aria-hidden='true'>→</span>
						</Link>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default BlogsPage;
