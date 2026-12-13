import { useTranslation } from "react-i18next";
import { ChevronUpIcon, LockKeyholeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverTrigger,
	PopoverContent,
	PopoverTitle,
	PopoverDescription,
} from "@/components/ui/popover";
import { codenames } from "@/data/codenames";
import { usePresence } from "@/hooks/use-presence";
import { hostedEndpoint } from "@/lib/presence-endpoint";
import { Avatar } from "./avatar";

const local = import.meta.env.DEV && import.meta.env.MODE === "presence";
const hosted = import.meta.env.PROD && import.meta.env.VITE_PRESENCE_URL;
const endpoint = local
	? `ws://127.0.0.1:${import.meta.env.VITE_PRESENCE_PORT ?? "8787"}/presence`
	: hosted && hostedEndpoint(hosted, window.location.origin);
export const presenceEnabled = !!endpoint;

const triggerSize = "w-32 min-h-10 pointer-coarse:min-h-11";

export function Presence() {
	const { t } = useTranslation();
	const room = usePresence(endpoint || "");
	// Keep the footer stable during the first snapshot and reconnects.
	if (!room) return <span aria-hidden="true" className={triggerSize} />;
	const ordered = [room.self, ...room.slots.filter((slot) => slot !== room.self)];
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant="ghost" className={`group gap-2 px-2 tabular-nums ${triggerSize}`}>
					<span
						aria-hidden="true"
						className="size-2 rounded-full bg-success-ink ring-4 ring-success"
					/>
					<span className="flex-1 text-right">
						{t("presence.online", { count: ordered.length })}
					</span>
					<ChevronUpIcon
						aria-hidden="true"
						className="size-3.5 group-data-[state=open]:rotate-180"
					/>
				</Button>
			</PopoverTrigger>
			<PopoverContent
				side="top"
				sideOffset={8}
				collisionPadding={12}
				aria-label={t("presence.heading")}
				className="@container/roster max-h-(--radix-popover-content-available-height) w-76 max-w-[calc(100vw-1.5rem)] gap-0 overflow-y-auto rounded-2xl border border-border p-0 shadow-lg"
			>
				<div className="flex shrink-0 items-center gap-2 px-4 pt-4 pb-2 text-foreground @max-[17rem]/roster:gap-1 @max-[17rem]/roster:px-2 @max-[17rem]/roster:py-1">
					<PopoverTitle className="min-w-0 text-base font-semibold tracking-tight wrap-anywhere @max-[17rem]/roster:leading-tight">
						{t("presence.heading")}
					</PopoverTitle>
					<span className="rounded-md bg-muted px-1.5 text-xs leading-5 font-medium tabular-nums">
						{ordered.length}
					</span>
				</div>
				<ul
					tabIndex={0}
					aria-label={t("presence.heading")}
					className="mx-2 mb-2 max-h-60 min-h-12 overflow-y-auto overscroll-contain rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
				>
					{ordered.map((slot) => (
						<li
							key={slot}
							data-self={slot === room.self}
							className="grid min-h-12 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 rounded-xl px-2 py-2 font-medium data-[self=true]:bg-muted/70 @max-[17rem]/roster:grid-cols-[auto_minmax(0,1fr)] @max-[17rem]/roster:gap-x-1.5 @max-[17rem]/roster:px-1"
						>
							<Avatar slot={slot} />
							<span className="wrap-anywhere">{codenames[slot]}</span>
							{slot === room.self && (
								<span className="pr-1 text-xs font-medium text-muted-foreground @max-[17rem]/roster:col-start-2">
									{t("presence.you")}
								</span>
							)}
						</li>
					))}
				</ul>
				<PopoverDescription className="flex shrink-0 gap-2 border-t border-border px-4 py-3 text-xs leading-relaxed @max-[17rem]/roster:gap-1 @max-[17rem]/roster:px-2 @max-[17rem]/roster:py-1.5 @max-[17rem]/roster:leading-snug">
					<LockKeyholeIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
					{t("presence.hint")}
				</PopoverDescription>
			</PopoverContent>
		</Popover>
	);
}
