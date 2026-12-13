import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { ComponentProps } from "react";

export function SearchField(props: ComponentProps<typeof Input>) {
	return (
		<div className="relative min-w-0">
			<SearchIcon
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
			/>
			<Input {...props} className="h-9 bg-editor pl-9" />
		</div>
	);
}
