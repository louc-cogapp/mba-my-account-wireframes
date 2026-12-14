import type { Metadata } from "next";
import { AccountProvider } from "@/providers/AccountProvider";
import { NotesProvider } from "@/providers/NotesProvider";
import { ScopeProvider } from "@/providers/ScopeProvider";
import { StepProvider } from "@/providers/StepProvider";
import { VariationProvider } from "@/providers/VariationProvider";
import "./globals.css";

export const metadata: Metadata = {
	title: {
		template: "%s | MBA My Account wireframes",
		default: "MBA My Account wireframes",
	},
	description: "Interactive wireframes for stakeholder review",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="h-full antialiased">
			<body className="flex min-h-full flex-col font-mono">
				<ScopeProvider>
					<VariationProvider>
						<AccountProvider>
							<StepProvider>
								<NotesProvider>{children}</NotesProvider>
							</StepProvider>
						</AccountProvider>
					</VariationProvider>
				</ScopeProvider>
			</body>
		</html>
	);
}
