import { useEffect, useMemo, useState } from "react";
import { getOnChainResumeHash } from "../lib/getResumeHash";
import { RESUME_CONTRACT_ADDRESS } from "../lib/resumeContract";

import type { OnChainResumeHashResult } from "../lib/getResumeHash";

type ResumeVerifierProps = {
	onChainData?: OnChainResumeHashResult | null;
};

type VerificationStatus =
	| "loading"
	| "awaiting_file"
	| "ready"
	| "verifying"
	| "verified"
	| "mismatch"
	| "error";

function toHex0x(buffer: ArrayBuffer): `0x${string}` {
	const bytes = new Uint8Array(buffer);
	let hex = "0x";
	for (const byte of bytes) {
		hex += byte.toString(16).padStart(2, "0");
	}
	return hex as `0x${string}`;
}

async function sha256File(file: File): Promise<`0x${string}`> {
	const arrayBuffer = await file.arrayBuffer();
	const digest = await crypto.subtle.digest("SHA-256", arrayBuffer);
	return toHex0x(digest);
}

function badgeStyles(status: VerificationStatus): string {
	switch (status) {
		case "verified":
			return "border-status-success/30 bg-status-success/10 text-status-success";
		case "mismatch":
		case "error":
			return "border-status-danger/30 bg-status-danger/10 text-status-danger";
		case "verifying":
			return "border-primary/30 bg-primary/10 text-primary";
		case "ready":
			return "border-hairline bg-canvas text-ink-muted-80";
		case "awaiting_file":
			return "border-hairline bg-canvas-parchment text-ink-muted-48";
		case "loading":
		default:
			return "border-hairline bg-canvas-parchment text-ink-muted-48";
	}
}

function badgeLabel(status: VerificationStatus): string {
	switch (status) {
		case "loading":
			return "Loading";
		case "awaiting_file":
			return "Select a PDF";
		case "ready":
			return "Ready";
		case "verifying":
			return "Verifying";
		case "verified":
			return "Verified";
		case "mismatch":
			return "Mismatch";
		case "error":
			return "Error";
		default:
			return "";
	}
}

export default function ResumeVerifier({ onChainData }: ResumeVerifierProps) {
	const [onChain, setOnChain] = useState<OnChainResumeHashResult | null>(null);
	const [file, setFile] = useState<File | null>(null);
	const [uploadedHash, setUploadedHash] = useState<`0x${string}` | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);
	const [verifying, setVerifying] = useState(false);
	const [verified, setVerified] = useState<boolean | null>(null);

	const onChainHash = onChain?.resumeHash ?? null;

	useEffect(() => {
		let mounted = true;

		async function load() {
			try {
				const h = await getOnChainResumeHash();
				if (mounted) setOnChain(h);
			} catch (e: unknown) {
				if (mounted) {
					setError(e instanceof Error ? e.message : String(e));
				}
			} finally {
				if (mounted) setLoading(false);
			}
		}

		if (typeof onChainData !== "undefined") {
			setOnChain(onChainData ?? null);
			setLoading(false);
			return () => {
				mounted = false;
			};
		}

		load();
		return () => {
			mounted = false;
		};
	}, [onChainData]);

	const status: VerificationStatus = useMemo(() => {
		if (loading) return "loading";
		if (error) return "error";
		if (!file) return "awaiting_file";
		if (verifying) return "verifying";
		if (verified === true) return "verified";
		if (verified === false) return "mismatch";
		return "ready";
	}, [error, file, loading, verified, verifying]);

	async function onVerify() {
		setError(null);
		setVerified(null);
		setUploadedHash(null);

		if (!file) {
			setError("Please choose a PDF first.");
			return;
		}
		if (!onChainHash) {
			setError("On-chain hash not available.");
			return;
		}

		setVerifying(true);
		try {
			const localHash = await sha256File(file);
			setUploadedHash(localHash);
			setVerified(localHash.toLowerCase() === onChainHash.toLowerCase());
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : String(e));
		} finally {
			setVerifying(false);
		}
	}

	return (
		<div className='w-full rounded-lg border border-hairline bg-canvas p-lg'>
			<div className='flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between'>
				<div className='min-w-0'>
					<h3 className='text-body-strong text-ink'>Resume verifier</h3>
					<p className='mt-1 text-caption text-ink-muted-48'>
						Choose the downloaded PDF, then verify it against the on-chain hash.
					</p>
				</div>
				<div className='flex flex-wrap items-center gap-3'>
					<span
						className={`inline-flex w-fit items-center rounded-pill border px-3 py-1 text-caption font-normal ${badgeStyles(
							status
						)}`}
					>
						{badgeLabel(status)}
					</span>
					<a
						href={`https://sepolia.etherscan.io/address/${RESUME_CONTRACT_ADDRESS}`}
						target='_blank'
						rel='noreferrer'
						className='whitespace-nowrap text-caption text-primary transition-colors hover:text-primary-focus'
					>
						Etherscan
					</a>
				</div>
			</div>

			<div className='mt-5 flex flex-col gap-3 sm:flex-row sm:items-center'>
				<label className='flex w-full min-w-0 flex-col gap-2 overflow-hidden rounded-md border border-hairline bg-canvas-parchment px-4 py-2.5 text-caption text-ink-muted-80 sm:flex-1 sm:flex-row sm:items-center sm:gap-3'>
					<span className='shrink-0 text-ink-muted-48'>PDF</span>
					<input
						type='file'
						accept='application/pdf'
						className='w-full min-w-0 text-caption text-ink-muted-80 file:mr-4 file:rounded-pill file:border-0 file:bg-canvas file:px-4 file:py-2 file:text-caption file:text-ink-muted-80'
						onChange={(e) => {
							const next = e.target.files?.[0] ?? null;
							setFile(next);
							setError(null);
							setVerified(null);
							setUploadedHash(null);
						}}
					/>
				</label>

				<button
					type='button'
					onClick={onVerify}
					disabled={loading || verifying || !file || !onChainHash}
					className='inline-flex w-full items-center justify-center rounded-pill bg-primary px-5 py-2.5 text-body-base text-on-primary transition-colors hover:bg-primary-focus disabled:cursor-not-allowed disabled:opacity-40 active:scale-95 sm:w-auto'
				>
					{verifying ? "Verifying…" : "Verify"}
				</button>
			</div>

			{error ? (
				<div className='mt-4 rounded-sm border border-status-danger/30 bg-status-danger/10 p-4 text-caption text-status-danger'>
					<p className='font-normal'>Verification failed</p>
					<p className='mt-1 whitespace-pre-wrap'>{error}</p>
				</div>
			) : null}

			<div className='mt-5 space-y-3'>
				<div>
					<p className='text-caption-strong text-ink-muted-48'>On-chain hash</p>
					<p className='mt-1 break-all rounded-sm border border-hairline bg-canvas-parchment p-3 font-code text-fine-print text-ink-muted-80'>
						{onChainHash ?? ""}
					</p>
				</div>

				<div>
					<p className='text-caption-strong text-ink-muted-48'>
						Uploaded file hash
					</p>
					<p className='mt-1 break-all rounded-sm border border-hairline bg-canvas-parchment p-3 font-code text-fine-print text-ink-muted-80'>
						{uploadedHash ?? ""}
					</p>
				</div>
			</div>
		</div>
	);
}
