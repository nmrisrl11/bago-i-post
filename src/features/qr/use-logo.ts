import { useEffect, useState } from "react";
export function useLogo(file: File | null) {
	const [loaded, setLoaded] = useState<{ file: File; image: ImageBitmap | null }>();
	useEffect(() => {
		if (!file) return;
		let active = true;
		let image: ImageBitmap | undefined;
		async function readLogo(source: File) {
			try {
				if (
					!["image/png", "image/jpeg", "image/webp"].includes(source.type) ||
					source.size > 5 * 1024 * 1024
				)
					throw new Error();
				const bitmap = await createImageBitmap(source);
				if (!active) {
					bitmap.close();
					return;
				}
				image = bitmap;
				setLoaded({ file: source, image });
			} catch {
				if (active) setLoaded({ file: source, image: null });
			}
		}
		void readLogo(file);
		return () => {
			active = false;
			image?.close();
		};
	}, [file]);
	return file === loaded?.file ? loaded.image : undefined;
}
