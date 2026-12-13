import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { realpathSync } from "node:fs";

if (
	!process.env.CI &&
	!process.env.VERCEL &&
	process.env.LEFTHOOK !== "0" &&
	process.env.NODE_ENV !== "production"
) {
	const repo = spawnSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" });
	if (repo.status === 0 && realpathSync(repo.stdout.trim()) === realpathSync(process.cwd())) {
		const require = createRequire(import.meta.url);
		const result = spawnSync(process.execPath, [require.resolve("lefthook"), "install"], {
			stdio: "inherit",
		});
		if (result.error) throw result.error;
		process.exitCode = result.status ?? 1;
	}
}
