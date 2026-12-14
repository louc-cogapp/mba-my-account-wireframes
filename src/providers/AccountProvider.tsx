"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useState,
} from "react";
import { getPersona, type Persona, type PersonaKey } from "@/lib/account";

/**
 * Wireframe-only state for My Account.
 *
 * - The active persona comes from the `?persona=` URL param so links can
 *   be shared with a specific account state.
 * - Favourite exhibit choices are kept in memory per persona, so picking
 *   one on Profile changes Home during a review session.
 */

interface AccountContextValue {
	favourites: Partial<Record<PersonaKey, string>>;
	setFavourite: (persona: PersonaKey, exhibit: string) => void;
}

const AccountContext = createContext<AccountContextValue>({
	favourites: {},
	setFavourite: () => {},
});

export function AccountProvider({ children }: { children: ReactNode }) {
	const [favourites, setFavourites] = useState<
		Partial<Record<PersonaKey, string>>
	>({});
	const setFavourite = useCallback((persona: PersonaKey, exhibit: string) => {
		setFavourites((prev) => ({ ...prev, [persona]: exhibit }));
	}, []);
	return (
		<AccountContext.Provider value={{ favourites, setFavourite }}>
			{children}
		</AccountContext.Provider>
	);
}

/** The persona selected in the switcher (defaults to Family primary). */
export function usePersona(): Persona {
	const params = useSearchParams();
	return getPersona(params.get("persona"));
}

/** The persona's favourite exhibit, and a setter. */
export function useFavourite(): [string, (exhibit: string) => void] {
	const persona = usePersona();
	const { favourites, setFavourite } = useContext(AccountContext);
	const value = favourites[persona.key] ?? persona.favouriteExhibit;
	return [value, (exhibit: string) => setFavourite(persona.key, exhibit)];
}

/** Build an internal href that keeps the persona and variation params. */
export function useAccountHref(): (path: string) => string {
	const params = useSearchParams();
	return useCallback(
		(path: string) => {
			const [beforeHash, hash] = path.split("#");
			const [base, query] = beforeHash.split("?");
			const keep = new URLSearchParams(query ?? "");
			for (const key of ["persona", "variation"]) {
				const value = params.get(key);
				if (value) keep.set(key, value);
			}
			const qs = keep.toString();
			return `${base}${qs ? `?${qs}` : ""}${hash ? `#${hash}` : ""}`;
		},
		[params],
	);
}

/** Switch persona, keeping the current page and other params. */
export function useSetPersona(): (key: string) => void {
	const router = useRouter();
	const pathname = usePathname();
	const params = useSearchParams();
	return useCallback(
		(key: string) => {
			const next = new URLSearchParams(params.toString());
			next.set("persona", key);
			router.replace(`${pathname}?${next.toString()}`, { scroll: false });
		},
		[router, pathname, params],
	);
}
