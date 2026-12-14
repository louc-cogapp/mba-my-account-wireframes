"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

/** Show or hide reviewer notes (ReviewNote). Hidden by default. */
interface NotesContextValue {
	showNotes: boolean;
	setShowNotes: (show: boolean) => void;
}

const NotesContext = createContext<NotesContextValue>({
	showNotes: false,
	setShowNotes: () => {},
});

export function NotesProvider({ children }: { children: ReactNode }) {
	const [showNotes, setShowNotes] = useState(false);
	return (
		<NotesContext.Provider value={{ showNotes, setShowNotes }}>
			{children}
		</NotesContext.Provider>
	);
}

export function useNotes() {
	return useContext(NotesContext);
}
