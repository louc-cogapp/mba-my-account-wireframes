"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/wireframe";
import { t } from "@/lib/strings";
import { useAccountHref } from "@/providers/AccountProvider";

/**
 * Stand-in for the main MBA website. Every link that leaves My Account
 * lands here, so reviewers can see the exit points and the way back.
 */
function MainSiteContent() {
	const params = useSearchParams();
	const href = useAccountHref();
	const to = params.get("to") ?? "home";
	const loggedOut = to === "logged-out";

	return (
		<div className="min-h-[60vh] bg-white">
			<div className="border-b border-gray-300 bg-gray-800 px-4 py-3 text-white sm:px-8">
				<span className="font-mono text-body font-semibold">
					{t("mainSite.brand")}
				</span>
			</div>
			<Container size="sm" className="py-16">
				<p className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
					{t("mainSite.kicker")}
				</p>
				<h1 className="mt-2 font-mono text-page font-semibold leading-[1.15] tracking-tight">
					{t(`mainSite.dest.${to}`)}
				</h1>
				<p className="mt-4 font-mono text-body text-gray-600">
					{loggedOut ? t("mainSite.loggedOut") : t("mainSite.body")}
				</p>
				<Link
					href={href("/account-overview")}
					className="mt-8 inline-block border border-gray-500 px-4 py-2.5 font-mono text-meta hover:bg-gray-50"
				>
					{loggedOut ? t("mainSite.logBackIn") : t("mainSite.back")}
				</Link>
			</Container>
		</div>
	);
}

export default function MainSitePage() {
	return (
		<Suspense>
			<MainSiteContent />
		</Suspense>
	);
}
