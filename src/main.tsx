import "./i18n";
import { Analytics } from "@vercel/analytics/react";
import { app } from "./data/content";
import { filterPageview } from "./lib/analytics";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
		{import.meta.env.PROD && location.origin === new URL(app.origin).origin && (
			<Analytics beforeSend={filterPageview} />
		)}
	</StrictMode>,
);
