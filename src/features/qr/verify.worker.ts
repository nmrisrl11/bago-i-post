import jsQR from "jsqr";
import type { renderCard } from "./render";

self.onmessage = ({
	data: { pixels, bytes, id },
}: MessageEvent<ReturnType<typeof renderCard> & { id: number }>) => {
	try {
		const scan = jsQR(pixels.data, pixels.width, pixels.height, {
			inversionAttempts: "dontInvert",
		});
		const verified =
			scan?.binaryData.length === bytes.length &&
			bytes.every((byte, index) => scan.binaryData[index] === byte);
		self.postMessage({ id, status: verified ? "verified" : "unreadable" });
	} catch {
		self.postMessage({ id, status: "failed" });
	}
};
