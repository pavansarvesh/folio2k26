import { useEffect, useMemo, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { blogs } from "../../.velite";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SectionJumpNav from "../components/SectionJumpNav";
import TableOfContents from "../components/TableOfContents";
import slugify from "../lib/slugify";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import plaintext from "highlight.js/lib/languages/plaintext";
import python from "highlight.js/lib/languages/python";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";

hljs.registerLanguage("bash", bash);
hljs.registerLanguage("sh", bash);
hljs.registerLanguage("css", css);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("js", javascript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("plaintext", plaintext);
hljs.registerLanguage("text", plaintext);
hljs.registerLanguage("python", python);
hljs.registerLanguage("py", python);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("ts", typescript);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("html", xml);

type TocSection = {
	id: string;
	label: string;
};

function formatDate(dateString: string) {
	const date = new Date(dateString);
	if (Number.isNaN(date.getTime())) return dateString;
	return date.toLocaleDateString(undefined, {
		year: "numeric",
		month: "short",
		day: "2-digit",
	});
}

const BlogPostPage = () => {
	const { slug } = useParams<{ slug: string }>();
	const blog = blogs.find((item) => (item.slug ?? slugify(item.title)) === slug);
	const contentRef = useRef<HTMLDivElement | null>(null);

	const meta = useMemo(() => {
		if (!blog) return null;
		return {
			dateText: formatDate(blog.date),
			tags: blog.tags ?? [],
		};
	}, [blog]);

	const { html, tocSections } = useMemo(() => {
		if (!blog?.body) return { html: "", tocSections: [] as TocSection[] };

		if (typeof window === "undefined" || typeof DOMParser === "undefined") {
			return { html: blog.body, tocSections: [] as TocSection[] };
		}

		const doc = new DOMParser().parseFromString(blog.body, "text/html");
		const existing = new Set<string>();
		doc.querySelectorAll("[id]").forEach((element) => {
			const id = (element as HTMLElement).id;
			if (id) existing.add(id);
		});

		const sections: TocSection[] = [];
		const seen = new Map<string, number>();
		const headings = Array.from(doc.querySelectorAll("h2, h3"));
		for (const heading of headings) {
			const label = (heading.textContent ?? "").trim();
			if (!label) continue;

			const base = slugify(label) || "section";
			const count = (seen.get(base) ?? 0) + 1;
			seen.set(base, count);
			const nextId = count === 1 ? base : `${base}-${count}`;

			if (!existing.has(nextId)) {
				(heading as HTMLElement).id = nextId;
				existing.add(nextId);
			}

			sections.push({ id: nextId, label });
		}

		return { html: doc.body.innerHTML, tocSections: sections };
	}, [blog]);

	useEffect(() => {
		const root = contentRef.current;
		if (!root) return;

		root.querySelectorAll("pre code").forEach((element) => {
			hljs.highlightElement(element as HTMLElement);
		});
	}, [slug, html]);

	if (!blog) {
		return (
			<div id='top' className='min-h-screen bg-canvas text-ink'>
				<Navbar />
				<main className='mx-auto w-full max-w-shell px-6 pb-16 pt-24 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-32'>
					<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
						Writing <span className='px-2 text-primary'>/</span> Not found
					</p>
					<h1 className='mt-6 font-display-md text-display-md text-ink sm:text-display-lg'>
						This page is a blank page.
					</h1>
					<p className='mt-4 max-w-copy text-body-base text-ink-muted-80'>
						The article may have moved, or the link may be incorrect.
					</p>
					<Link
						to='/blogs'
						className='mt-7 inline-flex items-center gap-2 text-body-base text-primary transition-colors hover:text-primary-focus'
					>
						<span aria-hidden='true'>←</span> Back to writing
					</Link>
				</main>
				<Footer />
			</div>
		);
	}

	const postIndex = blogs.findIndex(
		(item) => (item.slug ?? slugify(item.title)) === slug,
	);
	const postNumber = String(postIndex + 1).padStart(2, "0");

	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />

			<main>
				<header className='mx-auto w-full max-w-shell px-6 pt-24 sm:pt-28 lg:px-12 lg:pt-32'>
					<div className='flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4'>
						<Link
							to='/blogs'
							className='text-caption text-primary transition-colors hover:text-primary-focus'
						>
							← All writing
						</Link>
						<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
							Note {postNumber}
						</p>
					</div>

					<div className='max-w-4xl py-12 sm:py-16 lg:py-20'>
						<p className='font-code text-caption uppercase tracking-wide text-ink-muted-48'>
							{meta?.tags[0] ?? "Technology"}
							<span className='mx-2 text-primary'>/</span>
							<time dateTime={blog.date}>{meta?.dateText}</time>
						</p>
						<h1 className='mt-5 font-display text-display-lg leading-tight text-ink sm:text-hero-display'>
							{blog.title}
						</h1>

						{blog.description ? (
							<p className='mt-6 max-w-3xl font-lead-airy text-lead-airy text-ink-muted-80 sm:text-lead'>
								{blog.description}
							</p>
						) : null}

						{meta?.tags.length ? (
							<div className='mt-7 flex flex-wrap gap-2'>
								{meta.tags.map((tag) => (
									<span
										key={tag}
										className='rounded-pill border border-hairline px-3 py-1 text-caption text-ink-muted-80'
									>
										{tag}
									</span>
								))}
							</div>
						) : null}
					</div>
				</header>

				{tocSections.length ? (
					<div className='mx-auto w-full max-w-shell px-6 lg:hidden lg:px-12'>
						<SectionJumpNav
							sections={tocSections}
							label='Article sections'
						/>
					</div>
				) : null}

				<section className='mx-auto w-full max-w-shell px-6 pb-20 lg:px-12'>
					<div className='grid gap-10 border-t border-hairline pt-8 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-16'>
						<article className='min-w-0 max-w-article'>
							<div
								className='blog-prose'
								ref={contentRef}
								dangerouslySetInnerHTML={{ __html: html }}
							/>

							<div className='mt-16 border-t border-hairline pt-6'>
								<p className='text-caption-strong text-primary'>End of note</p>
								<div className='mt-3 flex flex-wrap items-center justify-between gap-4'>
									<p className='text-caption text-ink-muted-48'>
										Thanks for reading.
									</p>
									<Link
										to='/blogs'
										className='text-body-base text-primary transition-colors hover:text-primary-focus'
									>
										More writing <span aria-hidden='true'>→</span>
									</Link>
								</div>
							</div>
						</article>

						{tocSections.length ? (
							<aside className='hidden lg:block'>
								<div className='sticky top-24'>
									<TableOfContents sections={tocSections} />
								</div>
							</aside>
						) : null}
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default BlogPostPage;
