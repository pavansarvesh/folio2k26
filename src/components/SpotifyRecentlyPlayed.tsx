import { useEffect, useState } from "react";

type Track = {
	name: string;
	artists: string[];
	album: string;
	image: string;
	url: string;
};

type SpotifyApiError = {
	error: string;
	details?: string;
};

const SPOTIFY_PROFILE_URL =
	"https://open.spotify.com/user/31gei7c57di3xjoy7zqzgqx6bnpy?si=3bf3390242af48ca";

type CachedSpotify = {
	value: Track | null;
	expiresAt: number;
};

let spotifyCache: CachedSpotify | null = null;

export default function SpotifyRecentlyPlayed() {
	const [track, setTrack] = useState<Track | null>(() => {
		const now = Date.now();
		if (spotifyCache && spotifyCache.expiresAt > now) return spotifyCache.value;
		return null;
	});
	const [error, setError] = useState(false);

	useEffect(() => {
		const now = Date.now();
		if (spotifyCache && spotifyCache.expiresAt > now) return;

		const controller = new AbortController();

		fetch("/api/spotify", { signal: controller.signal })
			.then((res) => {
				if (!res.ok) throw new Error("Failed");
				return res.json();
			})
			.then((data: Track | SpotifyApiError) => {
				if (data && typeof data === "object" && "error" in data) {
					setError(true);
					return;
				}
				const value = data as Track;
				spotifyCache = { value, expiresAt: Date.now() + 60_000 };
				setTrack(value);
			})
			.catch((err) => {
				if (err?.name === "AbortError") return;
				setError(true);
			});

		return () => controller.abort();
	}, []);

	if (error) {
		return <p className='text-caption text-ink-muted-48'>Spotify unavailable.</p>;
	}

	if (!track) {
		return <p className='text-caption text-ink-muted-48'>Loading…</p>;
	}

	return (
		<div className='flex h-full min-w-0 flex-col gap-4'>
			<div className='flex min-w-0 items-center gap-4'>
				<img
					src={track.image}
					alt={track.name}
					className='h-20 w-20 shrink-0 rounded-sm border border-hairline object-cover sm:h-24 sm:w-24'
					loading='lazy'
					decoding='async'
				/>

				<div className='min-w-0'>
					<p className='truncate text-body-strong text-ink'>{track.name}</p>
					<p className='mt-1 truncate text-caption text-ink-muted-80'>
						{track.artists.slice(0, 2).join(", ")}
					</p>
					<p className='truncate text-caption text-ink-muted-48'>
						Album · {track.album}
					</p>
				</div>
			</div>

			<div className='mt-auto flex flex-col gap-2 sm:flex-row'>
				<a
					href={track.url}
					target='_blank'
					rel='noreferrer'
					className='inline-flex w-full items-center justify-center gap-2 rounded-md border border-divider-soft bg-surface-pearl px-3 py-2 text-caption text-ink-muted-80 transition-colors hover:text-primary'
					aria-label={`Open ${track.name} on Spotify`}
				>
					<img src='/marqueeLogo/spotify.png' alt='' className='h-4 w-4' />
					Play on Spotify
				</a>

				{SPOTIFY_PROFILE_URL ? (
					<a
						href={SPOTIFY_PROFILE_URL}
						target='_blank'
						rel='noreferrer'
						className='inline-flex w-full items-center justify-center gap-2 rounded-md border border-divider-soft bg-surface-pearl px-3 py-2 text-caption text-ink-muted-80 transition-colors hover:text-primary'
						aria-label='Follow me on Spotify'
					>
						<img src='/marqueeLogo/spotify.png' alt='' className='h-4 w-4' />
						My profile
					</a>
				) : null}
			</div>
		</div>
	);
}
