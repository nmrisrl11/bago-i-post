import { readFileSync } from "node:fs";
import { app, locales, paths } from "../data/content.ts";

export const errorStyle = `<style>${readFileSync(new URL("../styles/error-page.css", import.meta.url), "utf8")}</style>`;
export function missingPage() {
	const copy = locales.en.errors;
	return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${copy.missing} — ${app.name}</title>
<link rel="icon" href="${app.favicon.light}">
<meta name="color-scheme" content="light dark">${errorStyle}</head>
<body><main class="error-page"><div class="error-content">
<div class="error-brand"><img width="44" height="44" alt="" src="${app.logo}">${app.name}</div>
<h1>${copy.missing}</h1><p>${copy.detail}</p>
<a href="${paths.en}"><span>${copy.home}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a>
</div></main><script>
if(location.pathname.startsWith("${paths.fil}")){
const copy=${JSON.stringify(locales.fil.errors)}
document.documentElement.lang="fil"
document.title=copy.missing+" — ${app.name}"
document.querySelector("h1").textContent=copy.missing
document.querySelector("p").textContent=copy.detail
const link=document.querySelector("a")
link.querySelector("span").textContent=copy.home
link.href="${paths.fil}"
}
</script></body></html>`;
}
