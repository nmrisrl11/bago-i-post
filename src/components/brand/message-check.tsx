import type { ComponentProps } from "react";

type MessageCheckProps = ComponentProps<"svg"> & { inverted?: boolean };

export function MessageCheck({ inverted = false, ...props }: MessageCheckProps) {
	const ink = inverted ? "#fff" : "#000";
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 64 64"
			width="1em"
			height="1em"
			aria-hidden={props["aria-label"] || props["aria-labelledby"] ? undefined : true}
			{...props}
		>
			<rect data-part="tile" width="64" height="64" rx="15" fill={ink} />
			<path
				data-part="bubble"
				fill={inverted ? "#000" : "#fff"}
				d="M17 15H47Q54 15 54 22V39Q54 46 47 46H27L17 56V46Q10 46 10 39V22Q10 15 17 15Z"
			/>
			<path
				data-part="check"
				d="M22 29L30 37L53 13"
				fill="none"
				stroke={ink}
				strokeWidth="6"
				pathLength="1"
			/>
		</svg>
	);
}
