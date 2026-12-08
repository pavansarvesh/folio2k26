type F1CarView = "side" | "top";

const ASSETS: Record<F1CarView, { src: string; width: number; height: number }> =
	{
		side: {
			src: "/f1-w11-side.png",
			width: 2688,
			height: 1280,
		},
		top: {
			src: "/f1-w11-top.png",
			width: 2688,
			height: 1280,
		},
	};

type F1CarBlueprintProps = {
	view: F1CarView;
	className?: string;
	eager?: boolean;
};

/**
 * Renders the clean Mercedes-AMG W11 #44 blueprint line art, adapting
 * automatically to light and dark themes via `.f1-blueprint-img`.
 */
export default function F1CarBlueprint({
	view,
	className = "",
	eager = false,
}: F1CarBlueprintProps) {
	const asset = ASSETS[view];

	return (
		<img
			src={asset.src}
			alt=''
			aria-hidden='true'
			width={asset.width}
			height={asset.height}
			loading={eager ? "eager" : "lazy"}
			decoding='async'
			draggable={false}
			className={`f1-blueprint-img pointer-events-none block h-auto select-none ${className}`.trim()}
		/>
	);
}
