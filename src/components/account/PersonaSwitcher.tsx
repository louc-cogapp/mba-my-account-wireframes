"use client";

import { personas } from "@/lib/account";
import { t } from "@/lib/strings";
import { usePersona, useSetPersona } from "@/providers/AccountProvider";

/** Wireframe control: pick which test account My Account is shown for. */
export default function PersonaSwitcher() {
	const persona = usePersona();
	const setPersona = useSetPersona();

	return (
		<div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-gray-300 bg-gray-100 px-4 py-2 sm:px-[var(--margin-xl)]">
			<label
				htmlFor="persona-switcher"
				className="font-mono text-label uppercase tracking-[0.08em] text-gray-500"
			>
				{t("persona.label")}
			</label>
			<select
				id="persona-switcher"
				value={persona.key}
				onChange={(e) => setPersona(e.target.value)}
				className="w-full min-w-0 border border-gray-400 bg-white px-2 py-1 font-mono text-meta sm:w-auto"
			>
				{personas.map((p) => (
					<option key={p.key} value={p.key}>
						{p.label} ({p.firstName} {p.lastName})
					</option>
				))}
			</select>
			<span className="font-mono text-label text-gray-500">
				{t("persona.hint")}
			</span>
		</div>
	);
}
