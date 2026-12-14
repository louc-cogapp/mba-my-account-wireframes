"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";

/**
 * Wireframe-only step picker for multi-step flows (sign up, sign in,
 * password reset). Pages register their steps; the chrome renders the
 * picker. The current step lives in the `?step=` URL param, so any
 * screen can be shared as a link.
 */

export interface FlowStep {
	key: string;
	label: string;
}

interface StepContextValue {
	steps: readonly FlowStep[];
	setSteps: (steps: readonly FlowStep[]) => void;
}

const StepContext = createContext<StepContextValue>({
	steps: [],
	setSteps: () => {},
});

export function StepProvider({ children }: { children: ReactNode }) {
	const [steps, setSteps] = useState<readonly FlowStep[]>([]);
	return (
		<StepContext.Provider value={{ steps, setSteps }}>
			{children}
		</StepContext.Provider>
	);
}

export function useStepContext() {
	return useContext(StepContext);
}

/** Change the `?step=` param, keeping the page and other params. */
export function useGoToStep(): (key: string) => void {
	const router = useRouter();
	const pathname = usePathname();
	const params = useSearchParams();
	return useCallback(
		(key: string) => {
			const next = new URLSearchParams(params.toString());
			next.set("step", key);
			router.replace(`${pathname}?${next.toString()}`, { scroll: false });
			window.scrollTo({ top: 0 });
		},
		[router, pathname, params],
	);
}

/**
 * Register a page's steps with the chrome picker and return the active
 * step (first step if the param is missing or not in the list) and a
 * function to move to another step.
 */
export function usePageSteps<K extends string>(
	steps: readonly { key: K; label: string }[],
): [K, (key: K) => void] {
	const { setSteps } = useStepContext();
	const params = useSearchParams();
	const go = useGoToStep();
	const signature = steps.map((s) => `${s.key}:${s.label}`).join("|");

	// biome-ignore lint/correctness/useExhaustiveDependencies: re-register only when the step list changes
	useEffect(() => {
		setSteps(steps);
		return () => setSteps([]);
	}, [signature, setSteps]);

	const requested = params.get("step");
	const current = steps.find((s) => s.key === requested)?.key ?? steps[0].key;
	return [current, go as (key: K) => void];
}
