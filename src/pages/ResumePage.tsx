import { useEffect, useMemo, useState } from "react";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ResumeVerifier from "../components/ResumeVerifier";
import SectionJumpNav from "../components/SectionJumpNav";

import SKILLS from "../data/skills";
import { education } from "../data/education";
import { experiences } from "../data/experience";
import { getOnChainResumeHash } from "../lib/getResumeHash";
import type { OnChainResumeHashResult } from "../lib/getResumeHash";
import { RESUME_CONTRACT_ADDRESS } from "../lib/resumeContract";

const RESUME_PATH = "/PavanResume.pdf";

const ResumePage = () => {
	const [onChainData, setOnChainData] =
		useState<OnChainResumeHashResult | null>(null);
	const [onChainLoading, setOnChainLoading] = useState(true);
	const [onChainError, setOnChainError] = useState<string | null>(null);

	function formatOnChainDate(date: Date): string {
		return date.toLocaleString(undefined, {
			year: "numeric",
			month: "short",
			day: "numeric",
			hour: "numeric",
			minute: "2-digit",
			timeZoneName: "short",
		});
	}

	useEffect(() => {
		let mounted = true;
		async function load() {
			try {
				const data = await getOnChainResumeHash();
				if (mounted) setOnChainData(data);
			} catch (e: unknown) {
				if (mounted)
					setOnChainError(e instanceof Error ? e.message : String(e));
			} finally {
				if (mounted) setOnChainLoading(false);
			}
		}

		load();
		return () => {
			mounted = false;
		};
	}, []);

	const onChainBadgeText = useMemo(() => {
		if (onChainLoading) return "Fetching on-chain update…";
		if (onChainError) return "On-chain update unavailable";
		if (!onChainData) return "On-chain update unavailable";
		return `Resume updated on-chain: ${formatOnChainDate(
			onChainData.date,
		)} (block ${onChainData.blockNumber.toString()})`;
	}, [onChainData, onChainError, onChainLoading]);

	const onChainBadgeClassName = useMemo(() => {
		if (onChainLoading) {
			return "border-hairline bg-canvas-parchment text-ink-muted-48";
		}
		if (onChainError || !onChainData) {
			return "border-status-danger/30 bg-status-danger/10 text-status-danger";
		}
		return "border-status-success/30 bg-status-success/10 text-status-success";
	}, [onChainData, onChainError, onChainLoading]);

	return (
		<div id='top' className='min-h-screen bg-canvas text-ink'>
			<Navbar />
			<main className='mx-auto w-full max-w-shell px-6 pb-16 pt-24 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-32'>
				<header>
					<div className='flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4'>
						<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
							Career <span className='px-2 text-primary'>/</span> Résumé
						</p>
						<p className='text-caption text-ink-muted-48'>
							Full Stack engineering · Bengaluru, India
						</p>
					</div>

					<div className='grid gap-8 py-10 sm:gap-10 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20'>
						<div className='lg:col-span-7'>
							<p className='text-caption-strong text-primary'>Profile / 01</p>
							<h1 className='mt-3 font-display text-statement uppercase text-ink'>
								<span className='block'>Building across</span>
								<span className='block text-primary'>the whole stack.</span>
							</h1>
							<p className='mt-6 max-w-copy text-body-base leading-relaxed text-ink-muted-80'>
								I’m a Full Stack engineer and Electronics and Computer
								Engineering student at Amrita Vishwa Vidyapeetham. I work across
								interfaces, APIs, data models, and on-chain systems to bring
								complete products to life.
							</p>
							<div className='mt-7 flex flex-col gap-3 sm:flex-row'>
								<a
									href={RESUME_PATH}
									download
									className='inline-flex w-full items-center justify-center rounded-pill bg-primary px-5 py-3 text-body-base text-on-primary transition-colors hover:bg-primary-focus active:scale-95 sm:w-auto'
								>
									Download résumé{" "}
									<span className='ml-2' aria-hidden='true'>
										↓
									</span>
								</a>
								<a
									href={RESUME_PATH}
									target='_blank'
									rel='noreferrer'
									className='inline-flex w-full items-center justify-center rounded-pill border border-primary px-5 py-3 text-body-base text-primary transition-colors hover:bg-primary hover:text-on-primary active:scale-95 sm:w-auto'
								>
									Open PDF{" "}
									<span className='ml-2' aria-hidden='true'>
										↗
									</span>
								</a>
							</div>
						</div>

						<aside className='flex flex-col justify-end lg:col-span-4 lg:col-start-9'>
							<div className='border-t border-hairline pt-5'>
								<p className='font-code text-fine-print uppercase tracking-wide text-ink-muted-48'>
									Document integrity
								</p>
								<p className='mt-3 text-body-strong text-ink'>
									SHA-256 proof on Sepolia
								</p>
								<p className='mt-2 text-caption leading-relaxed text-ink-muted-80'>
									Compare the downloaded PDF with the hash recorded on-chain.
								</p>
								<div className='mt-4 flex flex-wrap items-center gap-3'>
									<span
										className={`inline-flex max-w-full rounded-pill border px-3 py-1.5 text-caption ${onChainBadgeClassName}`}
									>
										{onChainBadgeText}
									</span>
									<a
										href={`https://sepolia.etherscan.io/address/${RESUME_CONTRACT_ADDRESS}`}
										target='_blank'
										rel='noreferrer'
										className='text-caption text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-focus'
									>
										View contract ↗
									</a>
								</div>
							</div>
						</aside>
					</div>

					<div className='grid grid-cols-3 border-y border-hairline py-5 sm:py-6'>
						<div>
							<p className='font-display text-display-md text-ink'>
								{experiences.length.toString().padStart(2, "0")}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>
								Experience entries
							</p>
						</div>
						<div className='border-l border-hairline pl-4 sm:pl-8'>
							<p className='font-display text-display-md text-ink'>
								{education.length.toString().padStart(2, "0")}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>Education</p>
						</div>
						<div className='border-l border-hairline pl-4 sm:pl-8'>
							<p className='font-display text-display-md text-ink'>
								{SKILLS.length.toString().padStart(2, "0")}
							</p>
							<p className='mt-1 text-caption text-ink-muted-48'>Skill areas</p>
						</div>
					</div>
				</header>

				<nav className='hidden flex-wrap gap-x-6 gap-y-3 py-6 lg:flex' aria-label='Résumé sections'>
					<a
						href='#experience'
						className='text-caption text-ink-muted-80 hover:text-primary'
					>
						01 <span className='ml-1'>Experience</span>
					</a>
					<a
						href='#education'
						className='text-caption text-ink-muted-80 hover:text-primary'
					>
						02 <span className='ml-1'>Education</span>
					</a>
					<a
						href='#skills'
						className='text-caption text-ink-muted-80 hover:text-primary'
					>
						03 <span className='ml-1'>Skills</span>
					</a>
					<a
						href='#verification'
						className='text-caption text-ink-muted-80 hover:text-primary'
					>
						04 <span className='ml-1'>Verification</span>
					</a>
				</nav>
				<div className='lg:hidden'>
					<SectionJumpNav
						label='Résumé sections'
						sections={[
							{ id: "experience", label: "Experience" },
							{ id: "education", label: "Education" },
							{ id: "skills", label: "Skills" },
							{ id: "verification", label: "Verification" },
						]}
					/>
				</div>

				<section
					id='experience'
					className='scroll-mt-24 border-t border-hairline pt-8'
				>
					<div className='flex flex-wrap items-end justify-between gap-3'>
						<div>
							<p className='text-caption-strong text-primary'>
								01 / Experience
							</p>
							<h2 className='mt-2 font-display-md text-display-md text-ink sm:text-display-lg'>
								Work and contributions.
							</h2>
						</div>
						<p className='text-caption text-ink-muted-48'>
							{experiences.length.toString().padStart(2, "0")} entries
						</p>
					</div>

					<div className='mt-8'>
						{experiences.map((item) => (
							<article
								key={item.slug}
								className='grid gap-3 border-t border-hairline py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 sm:py-6'
							>
								<p className='font-code text-caption text-primary'>
									{item.startDate} {item.endDate}
								</p>
								<div className='grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.8fr)] lg:gap-8'>
									<div>
										<h3 className='text-body-strong text-ink'>
											{item.expTitle}
										</h3>
										<p className='mt-1 text-caption text-ink-muted-48'>
											{item.company}
											{item.location ? ` · ${item.location}` : ""}
										</p>
									</div>
									<p className='whitespace-pre-line text-caption leading-relaxed text-ink-muted-80'>
										{item.description}
									</p>
								</div>
							</article>
						))}
					</div>
				</section>

				<div className='mt-16 grid gap-16 border-t border-hairline pt-8 lg:grid-cols-12 lg:gap-12'>
					<section id='education' className='scroll-mt-24 lg:col-span-4'>
						<p className='text-caption-strong text-primary'>02 / Education</p>
						<h2 className='mt-2 font-display-md text-display-md text-ink'>
							Foundations.
						</h2>
						<div className='mt-6'>
							{education.map((item, index) => (
								<article
									key={item.slug}
									className='border-t border-hairline py-5'
								>
									<p className='font-code text-caption text-primary'>
										0{index + 1}
									</p>
									<h3 className='mt-3 text-body-strong text-ink'>
										{item.course}
									</h3>
									<p className='mt-1 text-caption text-ink-muted-48'>
										{item.institute} · {item.location}
									</p>
									<p className='mt-2 text-caption text-ink-muted-80'>
										{item.startDate} {item.endDate}
									</p>
								</article>
							))}
						</div>
					</section>

					<section id='skills' className='scroll-mt-24 lg:col-span-8'>
						<p className='text-caption-strong text-primary'>03 / Skills</p>
						<h2 className='mt-2 font-display-md text-display-md text-ink'>
							A toolkit across layers.
						</h2>
						<div className='mt-6 grid gap-x-8 sm:grid-cols-2'>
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
				</div>

				<section
					id='verification'
					className='mt-16 scroll-mt-24 border-t border-hairline pt-8'
				>
					<div className='grid gap-8 lg:grid-cols-12 lg:items-start'>
						<div className='lg:col-span-4'>
							<p className='text-caption-strong text-primary'>
								04 / Verification
							</p>
							<h2 className='mt-2 font-display-md text-display-md text-ink'>
								Proof the file is authentic.
							</h2>
							<p className='mt-3 text-body-base leading-relaxed text-ink-muted-80'>
								Upload the PDF to calculate its SHA-256 digest and compare it
								with the bytes32 hash stored on Sepolia.
							</p>
							<ol className='mt-4 list-decimal space-y-1 pl-5 text-caption text-ink-muted-48 marker:text-primary'>
								<li>Download or open the résumé PDF.</li>
								<li>Select that same file below.</li>
								<li>Verify that both hashes match.</li>
							</ol>
						</div>
						<div className='lg:col-span-8'>
							<ResumeVerifier onChainData={onChainData} />
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default ResumePage;
