import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { app } from "../../src/data/content";
import { trackAction } from "../../src/lib/analytics";

const send = vi.fn<typeof fetch>();
beforeEach(() => {
	vi.stubEnv("PROD", true);
	vi.stubEnv("VITE_POSTHOG_KEY", "phc_test");
	vi.stubEnv("VITE_POSTHOG_REGION", "us");
	vi.stubGlobal("location", new URL("/fil/?private=value#hidden", app.origin));
	vi.stubGlobal("navigator", { onLine: true });
	vi.stubGlobal("fetch", send.mockReset().mockResolvedValue(new Response()));
});
afterEach(() => {
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
});

test("sends only allowlisted fields with a fresh ID per action", () => {
	trackAction("draft_copied", "comment");
	vi.stubEnv("VITE_POSTHOG_REGION", "eu");
	trackAction("qr_download_requested");
	expect(send).toHaveBeenCalledTimes(2);
	const [[url, first], [other, second]] = send.mock.calls;
	expect(url).toBe("https://us.i.posthog.com/i/v0/e/");
	expect(other).toBe("https://eu.i.posthog.com/i/v0/e/");
	expect(first).toMatchObject({
		method: "POST",
		credentials: "omit",
		referrerPolicy: "no-referrer",
		redirect: "error",
		keepalive: true,
	});
	const payload = JSON.parse(String(first?.body));
	expect(payload).toEqual({
		api_key: "phc_test",
		event: "draft_copied",
		distinct_id: expect.any(String),
		properties: {
			app: "bago-i-post",
			language: "fil",
			mode: "comment",
			$process_person_profile: false,
			$geoip_disable: true,
		},
	});
	const qr = JSON.parse(String(second?.body));
	expect(qr.distinct_id).not.toBe(payload.distinct_id);
	expect(qr.properties).not.toHaveProperty("mode");
});

test("skips other origins, unknown paths, invalid settings and private values", () => {
	trackAction("private" as never, "post");
	trackAction("rules_opened", "private" as never);
	vi.stubGlobal("location", new URL("https://example.org/"));
	trackAction("rules_opened", "post");
	vi.stubGlobal("location", new URL("/unknown", app.origin));
	trackAction("rules_opened", "post");
	vi.stubGlobal("location", new URL(app.origin));
	vi.stubEnv("PROD", false);
	trackAction("rules_opened", "post");
	vi.stubEnv("PROD", true);
	vi.stubEnv("VITE_POSTHOG_REGION", "other");
	trackAction("rules_opened", "post");
	vi.stubEnv("VITE_POSTHOG_REGION", "us");
	vi.stubEnv("VITE_POSTHOG_KEY", "");
	trackAction("rules_opened", "post");
	expect(send).not.toHaveBeenCalled();
});

test("respects privacy signals and drops offline or blocked requests", async () => {
	for (const settings of [
		{ onLine: false },
		{ onLine: true, globalPrivacyControl: true },
		{ onLine: true, doNotTrack: "1" },
	]) {
		vi.stubGlobal("navigator", settings);
		trackAction("draft_check_requested", "post");
	}
	expect(send).not.toHaveBeenCalled();
	vi.stubGlobal("navigator", { onLine: true });
	send.mockRejectedValueOnce(new Error("offline")).mockImplementationOnce(() => {
		throw new Error("blocked");
	});
	trackAction("draft_check_requested", "post");
	trackAction("draft_check_requested", "post");
	await Promise.resolve();
	expect(send).toHaveBeenCalledTimes(2);
});
