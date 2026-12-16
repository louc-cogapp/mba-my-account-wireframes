"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { t } from "@/lib/strings";
import { useAccountHref, usePersona } from "@/providers/AccountProvider";
import { mainSite } from "./links";
import PrimaryAction from "./PrimaryAction";

/**
 * My Account microsite shell: its own header, section nav and footer,
 * with a constant route back to the main website.
 *
 * Section nav: a scrolling tab strip under the header at every size.
 */

export type AccountSection =
	| "overview"
	| "membership"
	| "orders"
	| "events"
	| "profile";

const NAV: { key: AccountSection; href: string }[] = [
	{ key: "overview", href: "/account-overview" },
	{ key: "membership", href: "/account-membership" },
	{ key: "orders", href: "/account-orders" },
	{ key: "events", href: "/account-events" },
	{ key: "profile", href: "/account-profile" },
];

export { mainSite };

/**
 * Two levels:
 * 1. Sticky logo bar: logo, Aquarium website, Log out. On larger screens
 *    the primary action sits here too.
 * 2. Mobile only: the primary action at full width. It scrolls away with
 *    the page so it doesn't eat screen height.
 */
function AccountHeader() {
	const persona = usePersona();
	const href = useAccountHref();

	return (
		<>
			<header className="sticky top-0 z-30 border-b border-gray-300 bg-white">
				<div className="mx-auto flex h-16 max-w-[var(--container-lg)] items-center justify-between gap-3 px-4 sm:px-8">
					<Link
						href={href("/account-overview")}
						className="flex items-center gap-2"
						aria-label={t("account.shell.homeLabel")}
					>
						<span
							aria-hidden="true"
							className="flex h-8 items-center justify-center border border-gray-500 px-2 font-mono text-label"
						>
							{t("account.shell.logo")}
						</span>
						<span className="hidden font-mono text-body font-semibold tracking-tight sm:inline">
							{t("account.shell.title")}
						</span>
					</Link>

					<div className="flex items-center gap-4 sm:gap-5">
						<Link
							href={href(mainSite("home"))}
							className="font-mono text-meta tracking-[0.02em] text-gray-700 underline"
						>
							{t("account.shell.backLong")}
						</Link>
						<span className="hidden font-mono text-meta text-gray-500 lg:inline">
							{persona.firstName} {persona.lastName}
						</span>
						<div className="hidden sm:block">
							<PrimaryAction />
						</div>
						<Link
							href={href(mainSite("logged-out"))}
							className="font-mono text-meta text-gray-700 underline"
						>
							{t("account.shell.logOut")}
						</Link>
					</div>
				</div>
			</header>
			<div className="border-b border-gray-300 bg-gray-50 px-4 py-3 sm:hidden">
				<PrimaryAction block />
			</div>
		</>
	);
}

function TopTabs({ active }: { active: AccountSection }) {
	const href = useAccountHref();
	return (
		<nav
			aria-label={t("account.shell.navLabel")}
			className="sticky top-16 z-20 border-b border-gray-300 bg-white"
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

function AccountFooter() {
	const href = useAccountHref();
	return (
		<footer className="border-t border-gray-300 bg-gray-50">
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
	return (
		<div className="min-h-screen bg-white">
			<AccountHeader />
			<TopTabs active={active} />
			<div className="mx-auto max-w-[var(--container-lg)] px-4 sm:px-8">
				<div className="min-w-0 py-6 sm:py-8">{children}</div>
			</div>
			<AccountFooter />
		</div>
	);
}
