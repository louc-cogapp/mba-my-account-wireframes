"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePageVariations } from "@/components/wireframe";
import { t } from "@/lib/strings";
import { useAccountHref, usePersona } from "@/providers/AccountProvider";

/**
 * My Account microsite shell: its own header, section nav and footer,
 * with a constant route back to the main website.
 *
 * Two navigation options are offered as wireframe variations:
 * - "bottom": bottom tab bar on mobile, side nav on desktop
 * - "top": scrolling tab strip under the header at every size
 */

export type AccountSection =
	| "home"
	| "membership"
	| "visits"
	| "events"
	| "profile";

const NAV: { key: AccountSection; href: string }[] = [
	{ key: "home", href: "/account-home" },
	{ key: "membership", href: "/account-membership" },
	{ key: "visits", href: "/account-visits" },
	{ key: "events", href: "/account-events" },
	{ key: "profile", href: "/account-profile" },
];

const NAV_VARIATIONS = [
	{ key: "bottom", label: "Nav: bottom tabs" },
	{ key: "top", label: "Nav: top tabs" },
] as const;

/** Link to the stub page that stands in for the main website. */
export function mainSite(to: string): string {
	return `/main-site?to=${to}`;
}

function AccountHeader() {
	const persona = usePersona();
	const href = useAccountHref();

	return (
		<header className="sticky top-0 z-30 border-b border-gray-300 bg-white">
			<div className="mx-auto flex max-w-[var(--container-lg)] items-center justify-between gap-3 px-4 py-3 sm:px-8">
				<div className="flex items-center gap-4">
					<Link
						href={href(mainSite("home"))}
						className="font-mono text-meta text-gray-700 underline sm:hidden"
					>
						&larr; {t("account.shell.backShort")}
					</Link>
					<Link
						href={href("/account-home")}
						className="hidden items-center gap-2 sm:flex"
					>
						<span
							aria-hidden="true"
							className="flex h-8 w-8 items-center justify-center border border-gray-500 font-mono text-label"
						>
							MBA
						</span>
						<span className="font-mono text-body font-semibold tracking-tight">
							{t("account.shell.title")}
						</span>
					</Link>
				</div>

				<Link
					href={href("/account-home")}
					className="font-mono text-body font-semibold tracking-tight sm:hidden"
				>
					{t("account.shell.title")}
				</Link>

				<div className="flex items-center gap-5">
					<Link
						href={href(mainSite("tickets"))}
						className="hidden font-mono text-meta tracking-[0.02em] text-gray-700 underline lg:inline"
					>
						{t("account.shell.buyTickets")}
					</Link>
					<Link
						href={href(mainSite("home"))}
						className="hidden font-mono text-meta tracking-[0.02em] text-gray-700 underline sm:inline"
					>
						{t("account.shell.backLong")} &rarr;
					</Link>
					<span className="hidden font-mono text-meta text-gray-500 lg:inline">
						{persona.firstName} {persona.lastName}
					</span>
					<Link
						href={href(mainSite("logged-out"))}
						className="font-mono text-meta text-gray-700 underline"
					>
						{t("account.shell.logOut")}
					</Link>
				</div>
			</div>
		</header>
	);
}

function NavIcon() {
	return (
		<span
			aria-hidden="true"
			className="mx-auto block h-4 w-4 border border-current"
		/>
	);
}

function BottomTabs({ active }: { active: AccountSection }) {
	const href = useAccountHref();
	return (
		<nav
			aria-label={t("account.shell.navLabel")}
			className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-400 bg-white lg:hidden"
		>
			<ul className="grid grid-cols-5">
				{NAV.map((item) => {
					const isActive = item.key === active;
					return (
						<li key={item.key}>
							<Link
								href={href(item.href)}
								aria-current={isActive ? "page" : undefined}
								className={`flex flex-col items-center gap-1 border-t-2 px-1 pt-2 pb-3 font-mono text-label ${
									isActive
										? "border-gray-900 font-semibold text-gray-900"
										: "border-transparent text-gray-500"
								}`}
							>
								<NavIcon />
								{t(`account.nav.${item.key}`)}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

function SideNav({ active }: { active: AccountSection }) {
	const href = useAccountHref();
	const persona = usePersona();
	return (
		<nav
			aria-label={t("account.shell.navLabel")}
			className="hidden w-56 shrink-0 py-8 lg:block"
		>
			<p className="mb-1 font-mono text-label uppercase tracking-[0.08em] text-gray-500">
				{t("account.shell.signedInAs")}
			</p>
			<p className="mb-6 font-mono text-meta font-medium">
				{persona.firstName} {persona.lastName}
			</p>
			<ul className="flex flex-col border-l border-gray-300">
				{NAV.map((item) => {
					const isActive = item.key === active;
					return (
						<li key={item.key}>
							<Link
								href={href(item.href)}
								aria-current={isActive ? "page" : undefined}
								className={`-ml-px block border-l-2 py-2 pl-4 font-mono text-body ${
									isActive
										? "border-gray-900 font-semibold"
										: "border-transparent text-gray-600 hover:text-gray-900"
								}`}
							>
								{t(`account.nav.${item.key}`)}
							</Link>
						</li>
					);
				})}
			</ul>
			<div className="mt-8 border-t border-gray-200 pt-6">
				<Link
					href={href(mainSite("home"))}
					className="font-mono text-meta text-gray-700 underline"
				>
					&larr; {t("account.shell.backLong")}
				</Link>
			</div>
		</nav>
	);
}

function TopTabs({ active }: { active: AccountSection }) {
	const href = useAccountHref();
	return (
		<nav
			aria-label={t("account.shell.navLabel")}
			className="sticky top-[57px] z-20 border-b border-gray-300 bg-white"
		>
			<ul className="mx-auto flex max-w-[var(--container-lg)] gap-1 overflow-x-auto px-4 sm:px-8">
				{NAV.map((item) => {
					const isActive = item.key === active;
					return (
						<li key={item.key} className="shrink-0">
							<Link
								href={href(item.href)}
								aria-current={isActive ? "page" : undefined}
								className={`block border-b-2 px-3 py-3 font-mono text-meta tracking-[0.02em] ${
									isActive
										? "border-gray-900 font-semibold"
										: "border-transparent text-gray-600 hover:text-gray-900"
								}`}
							>
								{t(`account.nav.${item.key}`)}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

function AccountFooter({ padForTabs }: { padForTabs: boolean }) {
	const href = useAccountHref();
	return (
		<footer
			className={`border-t border-gray-300 bg-gray-50 ${padForTabs ? "pb-20 lg:pb-0" : ""}`}
		>
			<div className="mx-auto flex max-w-[var(--container-lg)] flex-col gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-8">
				<div>
					<p className="font-mono text-meta font-medium">
						{t("account.shell.helpHeading")}
					</p>
					<p className="mt-1 font-mono text-meta text-gray-600">
						{t("account.shell.helpText")}
					</p>
				</div>
				<ul className="flex flex-wrap gap-x-5 gap-y-2">
					<li>
						<Link
							href={href(mainSite("home"))}
							className="font-mono text-meta underline"
						>
							{t("account.shell.backLong")}
						</Link>
					</li>
					<li>
						<Link
							href={href(mainSite("faq"))}
							className="font-mono text-meta underline"
						>
							{t("account.shell.faq")}
						</Link>
					</li>
					<li>
						<Link
							href={href(mainSite("privacy"))}
							className="font-mono text-meta underline"
						>
							{t("account.shell.privacy")}
						</Link>
					</li>
				</ul>
			</div>
		</footer>
	);
}

export default function AccountShell({
	active,
	children,
}: {
	active: AccountSection;
	children: ReactNode;
}) {
	const variation = usePageVariations(NAV_VARIATIONS);
	const bottom = variation === "bottom";

	return (
		<div className="min-h-screen bg-white">
			<AccountHeader />
			{!bottom && <TopTabs active={active} />}
			<div className="mx-auto flex max-w-[var(--container-lg)] gap-12 px-4 sm:px-8">
				{bottom && <SideNav active={active} />}
				<div className="min-w-0 flex-1 py-6 sm:py-8">{children}</div>
			</div>
			<AccountFooter padForTabs={bottom} />
			{bottom && <BottomTabs active={active} />}
		</div>
	);
}
