import { useEffect, useState } from "react";

type Language = {
	name: string;
	percent: number;
	text: string;
};

type WakaTimeResponse = {
	data: {
		human_readable_total: string;
		languages: Language[];
	};
};

type CachedWakaTime = {
	value: WakaTimeResponse | null;
	expiresAt: number;
};

let wakatimeCache: CachedWakaTime | null = null;

export default function CodingStats() {
	const [stats, setStats] = useState<WakaTimeResponse | null>(() => {
		const now = Date.now();
		if (wakatimeCache && wakatimeCache.expiresAt > now)
			return wakatimeCache.value;
		return null;
	});
	const [error, setError] = useState(false);

	useEffect(() => {
		const now = Date.now();
		if (wakatimeCache && wakatimeCache.expiresAt > now) return;

		const controller = new AbortController();

		fetch(`/api/wakatime`, { signal: controller.signal })
			.then(async (res) => {
				const data = await res.json().catch(() => null);
				if (!res.ok || !data || typeof data !== "object" || !("data" in data)) {
					setError(true);
					return;
				}
				const value = data as WakaTimeResponse;
				wakatimeCache = { value, expiresAt: Date.now() + 5 * 60_000 };
				setStats(value);
			})
			.catch((err) => {
				if (err?.name === "AbortError") return;
				setError(true);
			});

		return () => controller.abort();
	}, []);

	const total = stats?.data.human_readable_total;
	const languages = stats?.data.languages ?? [];

	if (error) {
		return <p className='text-caption text-ink-muted-48'>WakaTime unavailable.</p>;
	}

	return (
		<div className='min-w-0'>
			<div className='flex items-baseline justify-between gap-4'>
				<h4 className='text-body-strong text-ink'>Top languages</h4>
				<span className='text-caption text-ink-muted-48'>
					{total ? `Total: ${total}` : "Loading…"}
				</span>
			</div>

			<ol className='mt-3'>
				{languages.slice(0, 4).map((lang, idx) => {
					const percent = Number.isFinite(lang.percent) ? lang.percent : 0;

					return (
						<li key={lang.name} className='py-2.5'>
							<div className='flex items-center justify-between gap-4 text-caption'>
								<span className='min-w-0 truncate text-ink-muted-80'>
									{lang.name}
								</span>
								<span className='tabular-nums text-ink-muted-48'>
									{percent.toFixed(1)}%
								</span>
							</div>
							<div className='mt-1.5 h-1 w-full overflow-hidden rounded-pill bg-canvas-parchment'>
								<div
									className={
										idx === 0
											? "h-full rounded-pill bg-primary"
											: "h-full rounded-pill bg-primary/40"
									}
									style={{ width: `${Math.min(percent, 100)}%` }}
								/>
							</div>
						</li>
					);
				})}
			</ol>
		</div>
	);
}
