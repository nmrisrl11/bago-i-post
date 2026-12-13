// Eight hues, four silhouettes and four symmetries give every name a distinct mark.
const petals = [
	"M16 14 Q8 7 16 3 Q24 7 16 14",
	"M16 3 L20 8 L16 14 L12 8 Z",
	"M16 14 Q10 5 20 3 Q21 10 16 14",
	"M12 4 H20 L18 13 H14 Z",
];
const hues = [252, 148, 48, 306, 192, 16, 96, 345];
export function Avatar({ slot }: { slot: number }) {
	const count = 4 + Math.floor(slot / 32);
	const path = petals[Math.floor(slot / 8) % 4];
	const hue = hues[slot % 8];
	return (
		<svg
			viewBox="0 0 32 32"
			aria-hidden="true"
			className="size-8 shrink-0 rounded-full"
			style={{
				backgroundColor: "oklch(93% 0.045 " + hue + ")",
				color: "oklch(44% 0.12 " + hue + ")",
			}}
			fill="currentColor"
		>
			{Array.from({ length: count }, (_, i) => (
				<path key={i} d={path} transform={`rotate(${(360 * i) / count} 16 16)`} />
			))}
			<circle cx="16" cy="16" r="1.6" />
		</svg>
	);
}
