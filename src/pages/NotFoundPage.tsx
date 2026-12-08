import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function NotFoundPage() {
	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />

			<main className='mx-auto flex min-h-[85vh] w-full max-w-article flex-col justify-center px-6 pb-16 pt-24 text-center sm:pb-20 sm:pt-28 lg:pt-32'>
				<p className='text-caption-strong text-primary'>Page not found</p>
				<p className='mt-4 font-hero-display text-hero-display text-ink'>
					404
				</p>
				<h1 className='mt-2 font-display-md text-display-md text-ink sm:text-display-lg'>
					This page is out of bounds.
				</h1>
				<p className='mx-auto mt-4 max-w-copy text-body-base text-ink-muted-80'>
					Let’s get you back to the main build and keep exploring.
				</p>

				<div className='mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row'>
					<Link
						to='/'
						className='inline-flex w-full items-center justify-center rounded-pill bg-primary px-6 py-3 text-body-base text-on-primary transition-colors hover:bg-primary-focus active:scale-95 sm:w-auto'
					>
						Go home
					</Link>
					<Link
						to='/contacts'
						className='inline-flex w-full items-center justify-center rounded-pill border border-primary px-6 py-3 text-body-base text-primary transition-colors hover:bg-primary hover:text-on-primary active:scale-95 sm:w-auto'
					>
						Contact
					</Link>
				</div>
			</main>

			<Footer />
		</div>
	);
}
