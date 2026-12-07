export type Project = {
	slug: string;
	title: string;
	tagline: string;
	description: string;
	caseStudy?: {
		overview?: string;
		problem?: string;
		solution?: string;
		highlights?: string[];
		learnings?: string[];
		nextSteps?: string[];
	};
	tech: string[];
	status: "Live" | "Open source";
	scope: string;
	category: string;
	proof: {
		value: string;
		label: string;
	};
	links: {
		github?: string;
		demo?: string;
		caseStudy?: string;
	};
	featured: boolean;
};

export const projects: Project[] = [
	{
		slug: "bi0smeetups",
		title: "bi0s Meetups",
		tagline: "Cybersecurity Community Platform",
		description:
			"A community platform for bi0s Cybersecurity Meetups, bringing events, speakers, and the infosec community together through a responsive and accessible web experience.",
		caseStudy: {
			overview:
				"bi0s Meetups is a platform built around monthly cybersecurity events, connecting security researchers, professionals, and enthusiasts. I contributed to the development and maintenance of the website, helping improve its usability, responsiveness, and overall experience.",
			problem:
				"Keeping an event platform reliable and consistent requires more than adding new pages. UI issues, responsive layouts, outdated content, and inconsistent experiences can affect how users discover events and interact with the community.",
			solution:
				"I worked on improving the existing platform through UI updates, bug fixes, page redesigns, and responsive improvements. I also contributed to API-related functionality and SEO, helping keep the website maintainable and ready for ongoing meetup updates.",
			highlights: [
				"Improved responsive layouts across pages and screen sizes",
				"Redesigned and refined existing UI sections",
				"Fixed frontend bugs and usability issues",
				"Worked on API integrations and website functionality",
				"Improved SEO and page discoverability",
				"Maintained and updated a live community event platform",
			],
			learnings: [
				"Maintaining a live product requires consistency and attention to detail",
				"Small UI improvements can make event discovery easier",
				"Working with an existing codebase requires understanding before changing",
				"Building for a community means prioritizing usability and reliability",
			],
			nextSteps: [
				"Improve event discovery and filtering",
				"Add richer event pages with media and session details",
				"Continue improving performance and accessibility",
			],
		},
		tech: ["Next.js", "React", "TypeScript", "Git", "SEO"],
		status: "Live",
		scope: "Community platform",
		category: "Community Web",
		proof: {
			value: "Monthly",
			label: "cybersecurity community meetups",
		},
		links: {
			demo: "https://www.bi0smeetup.in/",
		},
		featured: true,
	},

	{
		slug: "joinbi0sblr",
		title: "bi0sblr Site",
		tagline: "Official bi0sblr recruitment landing page",
		description:
			"A fast, responsive recruitment site for bi0sblr with clear navigation, focused messaging, and a cybersecurity-first visual identity.",
		caseStudy: {
			overview:
				"This site is built as a focused recruitment experience for bi0sblr. It combines a bold visual style with a simple single-page flow so visitors can quickly understand the team, what it does, and where to get involved.",
			problem:
				"Recruitment and community links were spread across platforms, making onboarding less clear for new members. The challenge was to present team identity, credibility, and calls-to-action in one cohesive page without adding unnecessary complexity.",
			solution:
				"I implemented the site using Astro components and a modular stylesheet system. The page is structured into reusable sections (navbar, hero, focus cards, footer), with responsive navigation, smooth anchor-based scrolling, and clear CTAs to About, Meetups, CTF, and DEV resources.",
			highlights: [
				"Astro component-based architecture with reusable page sections",
				"Responsive navigation with desktop links and mobile menu",
				"Single-page recruitment flow with smooth in-page navigation",
				"Focus-area cards linking to key bi0sblr/community resources",
				"Custom typography and cyber-themed styling for strong brand identity",
			],
			learnings: [
				"A single-purpose landing page improves onboarding clarity",
				"Component separation keeps iteration fast and low-risk",
				"Strong visual consistency (spacing, type, color) improves trust and readability",
			],
			nextSteps: [
				"Add a dedicated application/join workflow with form handling",
				"Improve SEO metadata and social preview cards",
				"Expand focus cards into full section pages with deeper content",
			],
		},
		tech: ["Astro", "Tailwind CSS", "PostCSS", "TypeScript", "Git"],
		status: "Live",
		scope: "Recruitment landing page",
		category: "Recruitment  Web",
		proof: {
			value: "SPA",
			label: "single-page recruitment flow",
		},
		links: {
			demo: "https://join-bi0sblr-in-psi.vercel.app/",
			github: "",
		},
		featured: true,
	},

	{
		slug: "folio2k26",
		title: "Folio 2k26",
		tagline: "My Personal Site",
		description:
			"A fast, responsive portfolio built as a product: clear navigation, consistent sections, and performance-first UI.",
		caseStudy: {
			overview:
				"A fast, responsive portfolio built to showcase projects, stats, and the small details that make a personal site feel alive. The goal was to make everything feel cohesive: the same design language across pages, predictable spacing, and a layout that scales as new content gets added.",
			problem:
				"Most personal sites either feel like a single landing page or get messy as soon as you add more sections. I wanted something that felt like a real product: clean navigation, consistent styling, and pages that load quickly  while keeping the stack simple enough to iterate on weekly.",
			solution:
				"I built the site as a Vite + React SPA and treated each page like a reusable layout: hero, projects grid, and project detail pages all share the same spacing and typography rules. I kept components small and composable, so content changes don’t require layout rewrites.",
			highlights: [
				"SPA routing with clean URLs for projects and sections",
				"Reusable cards/sections to keep the layout consistent",
				"Resume authenticity verification (SHA-256 file hash vs bytes32 source of truth)",
				"Content stored in structured data for easy updates",
				"Deployed on Vercel for quick iteration",
			],
			learnings: [
				"Small consistency wins compound (spacing, typography, states)",
				"Writing content in structured blocks makes pages easier to evolve",
				"Designing for scanability matters as much as aesthetics",
			],
			nextSteps: [
				"Add richer write-ups per project (media + metrics)",
				"Improve SEO + OpenGraph previews",
				"Add a consistent writing format for case studies",
			],
		},
		tech: ["Vite", "Figma", "Viem", "Git", "Vercel"],
		status: "Live",
		scope: "Personal portfolio",
		category: "Personal  Web",
		proof: {
			value: "SHA-256",
			label: "résumé hash verified on-chain",
		},
		links: {
			demo: "/",
			github: "https://github.com/pavansarvesh/folio2k26",
		},
		featured: true,
	},
	{
		slug: "learnify",
		title: "Learnify",
		tagline: "A Learning Platform",
		description:
			"A lightweight learning platform focused on clean navigation, readable lesson layouts, and scaling content without UI clutter.",
		caseStudy: {
			overview:
				"A lightweight learning platform focused on clear navigation, readable content blocks, and a UI that stays out of the way. The emphasis is on information hierarchy: users should always know where they are, what they’ve covered, and what’s next.",
			problem:
				"Learning content tends to sprawl: inconsistent formatting, hard-to-scan pages, and navigation that breaks once you add more lessons. The goal was to present content in a structured way and keep the experience fast and approachable as the library grows.",
			solution:
				"I organized the UI around simple sections and reusable layout components (headers, content blocks, callouts). Lessons follow a consistent structure, which keeps the authoring process predictable and the reading experience calm.",
			highlights: [
				"Component-driven UI for repeatable lesson layouts",
				"Clear hierarchy: overview → content → next step",
				"Fast SPA navigation to keep reading flow uninterrupted",
				"Deployed and shared via a public link",
			],
			learnings: [
				"Good information hierarchy beats visual noise",
				"Consistency is a feature in learning UX",
				"Reusable layout primitives make scaling easier",
			],
			nextSteps: [
				"Add search and better content organization",
				"Add an authoring workflow for new lessons",
				"Add progress tracking and a lightweight syllabus view",
			],
		},
		tech: ["NextJS", "Figma", "Git", "Vercel"],
		status: "Live",
		scope: "Learning platform",
		category: "Education  Web",
		proof: {
			value: "SPA",
			label: "component-driven lesson layouts",
		},
		links: {
			demo: "https://chatnlearn.vercel.app/",
			github: "https://github.com/pavansarvesh/Learnify",
		},
		featured: false,
	},
	{
		slug: "bi0sdev-site",
		title: "Bi0sDEV Site",
		tagline: "Secure Development • Innovation • Excellence",
		description:
			"A public-facing team site built for credibility and maintainability: clear sections, predictable updates, and fast static delivery.",
		caseStudy: {
			overview:
				"A public-facing site for a security-focused development team  designed to be clear, credible, and easy to maintain. The main job of the site is communication: who the team is, what they do, and how to follow updates without needing heavy infrastructure.",
			problem:
				"Team sites often fail in two ways: they look untrustworthy, or they become hard to update. The requirement was a simple, professional presence that communicates mission and work, ships quickly, and doesn’t depend on complex backend systems.",
			solution:
				"I built a Next.js site with straightforward sections and a maintainable structure: simple data-driven content, reusable UI blocks, and a deployment setup that encourages shipping small updates often.",
			highlights: [
				"Fast, static-friendly pages for reliable delivery",
				"Clean layout for team identity and updates",
				"Structure optimized for quick content edits",
			],
			learnings: [
				"Content clarity matters more than effects",
				"Predictable updates build trust",
				"Keep deployment boring and reliable for team sites",
			],
			nextSteps: [
				"Add more technical write-ups",
				"Improve contributor workflow for updates",
				"Add a lightweight changelog/news feed section",
			],
		},
		tech: ["NextJS", "Figma", "Git", "Vercel"],
		status: "Live",
		scope: "Team site",
		category: "Team  Web",
		proof: {
			value: "STATIC",
			label: "static-first delivery",
		},
		links: {
			demo: "https://bi0sdev-site.vercel.app/",
		},
		featured: true,
	},
	{
		slug: "freshness-detector-and-quantity-counter",
		title: "Freshness detector and quantity counter",
		tagline: "Realtime Billing System",
		description:
			"A real-time computer vision pipeline that estimates produce freshness, counts items, and outputs a structured table for ops/billing workflows. Made Specially for Flipkart GRID 6.0",
		caseStudy: {
			overview:
				"A computer-vision pipeline that estimates produce freshness and counts items, then summarizes results in a table for quick operational use. Built for a Flipkart GRID 6.0 problem statement: real-time inputs, consistent output formatting, and a workflow that can plug into billing or inventory operations.",
			problem:
				"Manual freshness checks and item counting don’t scale in a high-throughput environment. The hard part isn’t only prediction accuracy  it’s turning noisy real-time inputs into clean, structured output (item name, quantity, totals) that downstream systems can actually use.",
			solution:
				"I combined a CV model for freshness detection with OCR and deterministic tabular post-processing. The pipeline separates inference from reporting: run predictions, extract structured signals, then format results into a table that’s easy to validate and export.",
			highlights: [
				"Real-time prediction loop designed for live input",
				"OCR + structured table output for downstream usage",
				"Clear separation of model inference vs reporting",
				"Designed around operational output, not just metrics",
			],
			learnings: [
				"End-to-end reliability matters as much as model accuracy",
				"Good output formatting increases usability",
				"Post-processing is where prototypes become products",
			],
			nextSteps: [
				"Add calibration/benchmarking on more datasets",
				"Improve UX around confidence + edge cases",
				"Add better dataset/version tracking for reproducibility",
			],
		},
		tech: [
			"Artificial Intelligence (AI)",
			"Jupyter",
			"TensorFlow",
			"NumPy",
			"Optical Character Recognition (OCR)",
			"Pandas",
			"Python",
		],
		status: "Open source",
		scope: "CV pipeline",
		category: "Computer Vision  ML",
		proof: {
			value: "CV + OCR",
			label: "real-time table output",
		},
		links: {
			github:
				"https://github.com/pavansarvesh/FreshnessDetector-QuantityCounter",
		},
		featured: false,
	},
	{
		slug: "chat-application-using-sockets",
		title: "Chat application using Sockets",
		tagline: "Multi-client TCP chat in C",
		description:
			"A minimal TCP chat client/server in C, built to learn sockets, concurrency basics, and real-world message handling.",
		caseStudy: {
			overview:
				"A minimal TCP chat system: a server that handles connections and a client that sends/receives messages  built to understand networking fundamentals. The goal was to move from toy examples to something interactive: multiple clients, real message flow, and enough structure to debug issues.",
			problem:
				"I wanted a practical way to learn sockets, message framing, and multi-user communication  beyond just reading docs. Networking bugs can be subtle, so the project needed clear logging and a protocol simple enough to reason about.",
			solution:
				"I implemented a simple client/server protocol over TCP, focused on clarity and correctness, then iterated on concurrency and message handling. The server owns connection management and broadcasting, while the client focuses on input/output flow and resilience to disconnects.",
			highlights: [
				"Client/server split with TCP sockets",
				"Multiple client interaction model",
				"Simple protocol designed for easy debugging",
				"Linux-first dev workflow",
			],
			learnings: [
				"Protocol design matters early",
				"Debugging networks requires good logging",
				"Message framing is the difference between demos and reliability",
			],
			nextSteps: [
				"Add usernames + rooms",
				"Improve message framing and error handling",
				"Add basic tests for protocol parsing",
			],
		},
		tech: [
			"C/C++",
			"Ubuntu",
			"Networking",
			"Data Structures",
			"Linux",
			"Sockets",
		],
		status: "Open source",
		scope: "Socket protocol",
		category: "Networking  Systems",
		proof: {
			value: "TCP",
			label: "multi-client sockets in C",
		},
		links: {
			github: "https://github.com/pavansarvesh/Chat-Application",
		},
		featured: false,
	},
];
