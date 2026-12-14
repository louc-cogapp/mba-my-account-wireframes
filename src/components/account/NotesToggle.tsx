"use client";

import { t } from "@/lib/strings";
import { useNotes } from "@/providers/NotesProvider";

/** Top-bar toggle for reviewer notes, styled like the Scope toggle. */
export default function NotesToggle() {
	const { showNotes, setShowNotes } = useNotes();
	return (
		<button
			type="button"
			aria-pressed={showNotes}
			onClick={() => setShowNotes(!showNotes)}
			className={`flex items-center gap-1.5 border px-2 py-1 font-mono text-label uppercase tracking-[0.08em] transition-colors ${
				showNotes
					? "border-amber-400 bg-amber-50 text-amber-800"
					: "border-gray-300 text-gray-400 hover:border-gray-400"
			}`}
		>
			<span
				aria-hidden="true"
				className={`inline-block h-2 w-2 border ${
					showNotes ? "border-amber-500 bg-amber-500" : "border-gray-400"
				}`}
			/>
			{t("notes.toggle")}
		</button>
	);
}
