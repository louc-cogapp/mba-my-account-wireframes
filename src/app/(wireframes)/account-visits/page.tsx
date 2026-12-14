"use client";

import { Suspense, useState } from "react";
import AccountShell, { mainSite } from "@/components/account/AccountShell";
import { PassActions } from "@/components/account/MembershipBits";
import {
	Box,
	Button,
	ButtonLink,
	PageHeader,
	QrPlaceholder,
	ReviewNote,
	SectionHeading,
	Tag,
} from "@/components/account/ui";
import { ScopeMark, WireframeSection } from "@/components/wireframe";
import {
	isMember,
	money,
	type Persona,
	type TicketLine,
	type Visit,
	visitTotal,
} from "@/lib/account";
import { t } from "@/lib/strings";
import { useAccountHref, usePersona } from "@/providers/AccountProvider";
import { ScopePage } from "@/providers/ScopeProvider";

function Lines({
	lines,
	showRedeemed,
}: {
	lines: TicketLine[];
	showRedeemed?: boolean;
}) {
	return (
		<ul className="flex flex-col gap-1">
			{lines.map((l) => (
				<li
					key={l.label}
					className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-meta"
				>
					<span className="flex items-center gap-2">
						{l.qty} x {l.label}
						{showRedeemed && l.redeemed && (
							<Tag>
								{t("account.visits.redeemed")} {l.redeemed}
							</Tag>
						)}
					</span>
					<span className="tabular-nums">{money(l.qty * l.price)}</span>
				</li>
			))}
		</ul>
	);
}

function UpcomingVisit({ persona, v }: { persona: Persona; v: Visit }) {
	const [resent, setResent] = useState(false);
	return (
		<article id={v.orderNumber} className="scroll-mt-28 border border-gray-300">
			<div className="grid grid-cols-1 md:grid-cols-[1fr_280px]">
				<div className="flex flex-col gap-4 p-4 sm:p-5">
					<div>
						<p className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{t("account.visits.yourVisit")}
						</p>
						<h3 className="mt-1 font-mono text-section font-medium">
							{v.date}
						</h3>
						<p className="font-mono text-meta text-gray-500">{v.time}</p>
					</div>
					<div className="border-t border-gray-200 pt-4">
						<Lines lines={v.lines} />
						{v.addOns && (
							<div className="mt-3">
								<Lines lines={v.addOns} />
							</div>
						)}
						<div className="mt-3 flex justify-between border-t border-gray-200 pt-3 font-mono text-body font-medium">
							<span>{t("account.visits.total")}</span>
							<span className="tabular-nums">{money(visitTotal(v))}</span>
						</div>
					</div>
					<dl className="grid grid-cols-2 gap-3 font-mono text-meta">
						<div>
							<dt className="text-gray-500">{t("account.visits.order")}</dt>
							<dd className="tabular-nums">{v.orderNumber}</dd>
						</div>
						<div>
							<dt className="text-gray-500">{t("account.visits.purchased")}</dt>
							<dd>{v.purchasedOn}</dd>
						</div>
						<div className="col-span-2">
							<dt className="text-gray-500">{t("account.visits.paidWith")}</dt>
							<dd>{v.paidWith}</dd>
						</div>
					</dl>
				</div>

				<ScopeMark label="Ticket actions">
					<div className="flex h-full flex-col items-center gap-3 border-t border-gray-300 bg-gray-50 p-4 sm:p-5 md:border-t-0 md:border-l">
						<p className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{t("account.visits.ticket")}
						</p>
						<QrPlaceholder size={160} />
						<p className="text-center font-mono text-label text-gray-500">
							{t("account.visits.purchasedBy")} {persona.firstName}{" "}
							{persona.lastName}
						</p>
						<div className="w-full">
							<PassActions download />
						</div>
						<Button variant="quiet" onClick={() => setResent(true)}>
							{t("account.visits.resend")}
						</Button>
						{resent && (
							<p role="status" className="font-mono text-label text-gray-600">
								{t("account.visits.resent")} {persona.email}
							</p>
						)}
					</div>
				</ScopeMark>
			</div>
		</article>
	);
}

function PastVisit({ v }: { v: Visit }) {
	return (
		<li className="border-t border-gray-200 first:border-t-0">
			<details className="group">
				<summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-2 px-4 py-3 hover:bg-gray-50">
					<span className="flex flex-col">
						<span className="font-mono text-body">{v.date}</span>
						<span className="font-mono text-meta tabular-nums text-gray-500">
							{t("account.visits.order")} {v.orderNumber} ·{" "}
							{v.lines.reduce((n, l) => n + l.qty, 0)}{" "}
							{t("account.visits.tickets")}
						</span>
					</span>
					<span className="font-mono text-meta tabular-nums">
						{money(visitTotal(v))}{" "}
						<span className="text-gray-500 underline">
							{t("account.visits.details")}
						</span>
					</span>
				</summary>
				<div className="border-t border-dashed border-gray-200 px-4 py-3">
					<Lines lines={v.lines} showRedeemed />
					{v.addOns && (
						<div className="mt-2">
							<Lines lines={v.addOns} showRedeemed />
						</div>
					)}
					<p className="mt-3 font-mono text-label text-gray-500">
						{t("account.visits.paidWith")}: {v.paidWith}
					</p>
				</div>
			</details>
		</li>
	);
}

function VisitsContent() {
	const persona = usePersona();
	const href = useAccountHref();
	const upcoming = persona.visits.filter((v) => !v.past);
	const past = persona.visits.filter((v) => v.past);
	const member = isMember(persona);

	const bookCta = (
		<ButtonLink
			href={href(mainSite(member ? "member-tickets" : "tickets"))}
			external
		>
			{member ? t("account.home.bookMember") : t("account.home.buyTickets")}
		</ButtonLink>
	);

	return (
		<ScopePage id="account-visits">
			<AccountShell active="visits">
				<PageHeader
					title={t("account.visits.title")}
					intro={t("account.visits.intro")}
				/>

				<WireframeSection label="Upcoming visits" className="mb-12">
					<SectionHeading action={upcoming.length > 0 ? bookCta : undefined}>
						{t("account.visits.upcoming")}
					</SectionHeading>
					{upcoming.length > 0 ? (
						<div className="flex flex-col gap-6">
							{upcoming.map((v) => (
								<UpcomingVisit key={v.orderNumber} persona={persona} v={v} />
							))}
						</div>
					) : (
						<Box dashed className="flex flex-col gap-3">
							<p className="font-mono text-body">{t("account.visits.none")}</p>
							<div>{bookCta}</div>
						</Box>
					)}
				</WireframeSection>

				<WireframeSection label="Past visits">
					<SectionHeading>{t("account.visits.past")}</SectionHeading>
					{past.length > 0 ? (
						<ul className="border border-gray-300">
							{past.map((v) => (
								<PastVisit key={v.orderNumber} v={v} />
							))}
						</ul>
					) : (
						<Box dashed>
							<p className="font-mono text-body">
								{t("account.visits.nonePast")}
							</p>
						</Box>
					)}
					<p className="mt-4 font-mono text-meta text-gray-500">
						{t("account.visits.older")}
					</p>
					<ReviewNote>{t("account.visits.note")}</ReviewNote>
				</WireframeSection>
			</AccountShell>
		</ScopePage>
	);
}

export default function AccountVisitsPage() {
	return (
		<Suspense>
			<VisitsContent />
		</Suspense>
	);
}
