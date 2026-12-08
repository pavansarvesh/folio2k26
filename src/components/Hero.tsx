import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";

import { projects } from "../data/projects";
import F1CarBlueprint from "./F1CarBlueprint";

const RING_RADIUS = 78;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const Hero = () => {
	const rootRef = useRef<HTMLElement | null>(null);
	const ringRef = useRef<SVGCircleElement | null>(null);

	const caseStudies = projects.length;
	const liveDemos = projects.filter((project) =>
		Boolean(project.links.demo),
	).length;
	const ringOffset =
		RING_CIRCUMFERENCE * (1 - (caseStudies ? liveDemos / caseStudies : 0));

	useLayoutEffect(() => {
		if (!rootRef.current) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const ctx = gsap.context(() => {
			gsap.from(".hero-reveal", {
				y: 24,
				opacity: 0,
				duration: 0.9,
				ease: "power3.out",
				stagger: 0.1,
			});

			if (ringRef.current) {
				gsap.fromTo(
					ringRef.current,
					{ strokeDashoffset: RING_CIRCUMFERENCE },
					{
						strokeDashoffset: ringOffset,
						duration: 1.4,
						ease: "power2.out",
						delay: 0.4,
					},
				);
			}
		}, rootRef);

		return () => ctx.revert();
	}, [ringOffset]);

	return (
		<section ref={rootRef}>
			<div className='relative overflow-hidden bg-canvas text-ink'>
				<div className='relative z-10 mx-auto w-full max-w-shell px-6 pt-20 sm:pt-32 lg:px-12'>
					<div className='hero-reveal flex flex-row flex-wrap justify-between gap-x-4 gap-y-2 border-b border-hairline pb-5 text-caption uppercase tracking-wide text-ink-muted-48 sm:items-center'>
						<p>Full Stack developer</p>
						<p>Bengaluru, IN</p>
					</div>
					<div>
						<h1
							aria-label='Pavan Sarvesh'
							className='hero-reveal mt-12 font-display text-wordmark uppercase text-ink sm:mt-20'
						>
							<span className='block sm:inline'>Pavan</span>{" "}
							<span className='block sm:inline'>Sarvesh</span>
						</h1>

						<p className='hero-reveal mt-6 max-w-copy text-body-base leading-relaxed text-ink-muted-80 sm:mt-8 sm:text-caption sm:uppercase sm:tracking-wide'>
							I build and ship complete products, from interface to API to
							infrastructure.
						</p>

						{/* <div className='hero-reveal mt-12 rounded-lg border border-hairline bg-canvas p-8 sm:mt-16 sm:p-12'>
							<div className='flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-24'>
								<div className='flex size-40 flex-col items-center justify-center rounded-full bg-primary sm:size-52'>
									<span className='font-display text-hero-display leading-none text-on-primary'>
										{caseStudies}
									</span>
									<span className='mt-2 text-caption-strong uppercase tracking-wide text-on-primary/80'>
										Case studies
									</span>
								</div>

								<div className='relative flex size-40 items-center justify-center sm:size-52'>
									<svg
										viewBox='0 0 200 200'
										className='absolute inset-0 h-full w-full -rotate-90'
										aria-hidden='true'
									>
										<circle
											cx='100'
											cy='100'
											r={RING_RADIUS}
											fill='none'
											strokeWidth='10'
											className='stroke-hairline'
										/>
										<circle
											ref={ringRef}
											cx='100'
											cy='100'
											r={RING_RADIUS}
											fill='none'
											strokeWidth='10'
											strokeLinecap='round'
											strokeDasharray={RING_CIRCUMFERENCE}
											strokeDashoffset={ringOffset}
											className='stroke-primary'
										/>
									</svg>
									<div className='flex flex-col items-center'>
										<span className='font-display text-hero-display leading-none text-ink'>
											{liveDemos}
										</span>
										<span className='mt-2 text-caption-strong uppercase tracking-wide text-ink-muted-48'>
											Live demos
										</span>
									</div>
								</div>
							</div>
						</div> */}

						<div className='grid gap-8 border-t border-hairline py-14 sm:py-36 lg:grid-cols-12'>
							<h2 className='hero-reveal font-display text-statement normal-case text-ink sm:uppercase lg:col-span-7'>
								I build the whole product not just the interface.
							</h2>

							<div className='hero-reveal lg:col-span-4 lg:col-start-9'>
								<p className='text-body-base text-ink-muted-80'>
									Full Stack engineer working across React, TypeScript, Node,
									Go, Python, and Solidity. I care about the path from interface
									to data model to deployment and the details that keep it
									running after launch.
								</p>
								<div className='mt-8 flex flex-wrap gap-x-6 gap-y-3'>
									<Link
										to='/projects'
										className='text-body-base text-primary transition-colors hover:text-primary-focus'
									>
										View case studies <span aria-hidden='true'>→</span>
									</Link>
									<Link
										to='/about'
										className='text-body-base text-primary transition-colors hover:text-primary-focus'
									>
										More about me <span aria-hidden='true'>→</span>
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className='hero-reveal hero-f1-blueprint' aria-hidden='true'>
					<F1CarBlueprint view='top' eager className='hero-f1-blueprint-img' />
				</div>
			</div>

			<div className='border-y border-hairline bg-canvas-parchment'>
				<div className='mx-auto flex w-full max-w-shell flex-col items-center gap-2 px-6 py-3 text-center text-caption text-ink-muted-80 sm:flex-row sm:justify-center sm:gap-6 sm:py-4 lg:px-12'>
					<span>B.Tech ECE · Amrita Vishwa Vidyapeetham</span>
					<span
						className='hidden h-4 w-px bg-hairline sm:block'
						aria-hidden='true'
					/>
					<span>Development Team Lead · bi0sblr</span>
					<span
						className='hidden h-4 w-px bg-hairline sm:block'
						aria-hidden='true'
					/>
					<span className='font-code text-caption'>
						TypeScript · React · Node · Solidity
					</span>
				</div>
			</div>
		</section>
	);
};

export default Hero;
