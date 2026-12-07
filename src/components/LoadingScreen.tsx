export default function LoadingScreen() {
	return (
		<div className='min-h-screen bg-canvas-parchment text-ink'>
			<div className='mx-auto flex min-h-screen w-full max-w-shell flex-col justify-center px-6 lg:px-12'>
				<p className='text-caption-strong text-primary'>Loading</p>
				<p className='mt-4 text-display-md font-display-lg text-ink sm:text-display-lg'>
					Pavan Sarvesh
				</p>
				<div className='mt-8 flex items-center gap-2'>
					<span className='h-1 w-12 rounded-pill bg-primary animate-pulse' />
					<span className='h-1 w-8 rounded-pill bg-hairline animate-pulse [animation-delay:150ms]' />
					<span className='h-1 w-6 rounded-pill bg-hairline animate-pulse [animation-delay:300ms]' />
				</div>
			</div>
		</div>
	);
}
