import { Link } from "react-router-dom";

import F1CarBlueprint from "./F1CarBlueprint";

const columnHeading = "text-caption-strong text-ink";
const footerLink =
	"text-dense-link text-ink-muted-80 transition-colors hover:text-primary";

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className='bg-canvas-parchment text-ink-muted-80'>
			<div className='mx-auto w-full max-w-shell px-6 py-12 sm:py-16 lg:px-12'>
				<div className='grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-10 lg:grid-cols-4'>
					<div className='col-span-2 lg:col-span-2'>
						<p className='text-tagline font-tagline text-ink'>
							Pavan Sarvesh
						</p>
						<p className='mt-2 max-w-tight text-caption text-ink-muted-48'>
							Full Stack engineer building complete products  interfaces, APIs,
							and secure on-chain logic.
						</p>
					</div>

					<div>
						<p className={columnHeading}>Navigate</p>
						<ul className='mt-2'>
							<li>
								<Link to='/projects' className={footerLink}>
									Projects
								</Link>
							</li>
							<li>
								<Link to='/about' className={footerLink}>
									About
								</Link>
							</li>
							<li>
								<Link to='/blogs' className={footerLink}>
									Writing
								</Link>
							</li>
							<li>
								<Link to='/contacts' className={footerLink}>
									Contact
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<p className={columnHeading}>Elsewhere</p>
						<ul className='mt-2'>
							<li>
								<a
									href='https://github.com/pavansarvesh'
									target='_blank'
									rel='noreferrer'
									className={footerLink}
								>
									GitHub
								</a>
							</li>
							<li>
								<a
									href='https://www.linkedin.com/in/pavansarvesh/'
									target='_blank'
									rel='noreferrer'
									className={footerLink}
								>
									LinkedIn
								</a>
							</li>
							<li>
								<a
									href='mailto:pavansarveshr@gmail.com'
									className={footerLink}
								>
									Email
								</a>
							</li>
							<li>
								<Link to='/resume' className={footerLink}>
									Résumé
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className='mt-8 flex justify-end'>
					<F1CarBlueprint view='side' className='f1-side-blueprint' />
				</div>

				<div className='flex flex-col gap-2 border-t border-hairline pt-6 text-fine-print text-ink-muted-48 sm:flex-row sm:items-center sm:justify-between'>
					<p>© {year} Pavan Sarvesh. All rights reserved.</p>
					<p>Built with React, TypeScript and Vite.</p>
				</div>
			</div>
		</footer>
	);
}
