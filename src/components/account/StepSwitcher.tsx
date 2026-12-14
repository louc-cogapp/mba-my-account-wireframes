"use client";

import { useSearchParams } from "next/navigation";
import { t } from "@/lib/strings";
import { useGoToStep, useStepContext } from "@/providers/StepProvider";

/** Wireframe control in the chrome: jump to any step or state of a flow. */
export default function StepSwitcher() {
	const { steps } = useStepContext();
	const params = useSearchParams();
	const go = useGoToStep();
	if (steps.length === 0) return null;

	const requested = params.get("step");
	const current = steps.find((s) => s.key === requested)?.key ?? steps[0].key;

	return (
		<div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-gray-300 bg-gray-100 px-4 py-2 sm:px-[var(--margin-xl)]">
			<label
				htmlFor="step-switcher"
				className="font-mono text-label uppercase tracking-[0.08em] text-gray-500"
			>
				{t("auth.stepLabel")}
			</label>
			<select
				id="step-switcher"
				value={current}
				onChange={(e) => go(e.target.value)}
				className="w-full min-w-0 border border-gray-400 bg-white px-2 py-1 font-mono text-meta sm:w-auto"
			>
				{steps.map((s, i) => (
					<option key={s.key} value={s.key}>
						{i + 1}. {s.label}
					</option>
				))}
			</select>
			<span className="font-mono text-label text-gray-500">
				{t("auth.stepHint")}
			</span>
		</div>
	);
}
