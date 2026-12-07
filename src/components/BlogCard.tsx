import type { Blog } from "../../.velite";
import { Link } from "react-router-dom";
import slugify from "../lib/slugify";

type Props = {
	blog: Pick<Blog, "title" | "slug" | "description" | "date" | "tags">;
	featured?: boolean;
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

export default function BlogCard({ blog, featured = false }: Props) {
	const slug = blog.slug ?? slugify(blog.title);

	return (
		<article
			id={featured ? slug : undefined}
			className='border-t border-hairline pt-5 sm:pt-6'
		>
			<div className='flex flex-wrap items-center gap-x-3 gap-y-2 text-caption text-ink-muted-48'>
				<time dateTime={blog.date}>{formatDate(blog.date)}</time>
				{blog.tags?.length ? (
					<>
						<span aria-hidden='true'>/</span>
						<div className='flex flex-wrap gap-2'>
							{blog.tags.slice(0, 3).map((tag) => (
								<span
									key={tag}
									className='rounded-pill border border-hairline px-2.5 py-0.5 text-caption text-ink-muted-80'
								>
									{tag}
								</span>
							))}
						</div>
					</>
				) : null}
			</div>

			<h2
				className={`mt-4 text-ink ${
					featured
						? "font-display-md text-display-md sm:text-display-lg"
						: "font-tagline text-tagline"
				}`}
			>
				<Link
					to={`/blogs/${slug}`}
					className='transition-colors hover:text-primary'
				>
					{blog.title}
				</Link>
			</h2>

			{blog.description ? (
				<p
					className={`mt-3 text-body-base text-ink-muted-80 ${
						featured ? "max-w-article" : "max-w-copy"
					}`}
				>
					{blog.description}
				</p>
			) : null}

			<Link
				to={`/blogs/${slug}`}
				className='mt-4 inline-flex items-center gap-1 text-body-base text-primary transition-colors hover:text-primary-focus'
			>
				Read the article <span aria-hidden='true'>→</span>
			</Link>
		</article>
	);
}
