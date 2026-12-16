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

// ── Purchase history: tickets, membership and gifts in one list ──────

type OrderType = "tickets" | "membership" | "gift";

interface HistoryItem {
	id: string;
	type: OrderType;
	date: string;
	title: string;
	amount: number;
	ref?: string;
	visit?: Visit;
}

function buildHistory(p: Persona): HistoryItem[] {
	const items: HistoryItem[] = [
		...p.visits.map((v) => ({
			id: `h-${v.orderNumber}`,
			type: "tickets" as const,
			date: v.purchasedOn,
			title: `${t("account.orders.ticketsFor")} ${v.date}`,
			amount: visitTotal(v),
			ref: v.orderNumber,
			visit: v,
		})),
		...(p.membership?.history ?? []).map((h, i) => ({
			id: `m-${i}`,
			type: "membership" as const,
			date: h.date,
			title: h.description,
			amount: h.amount,
		})),
		...p.donations.map((d, i) => ({
			id: `g-${i}`,
			type: "gift" as const,
			date: d.date,
			title: d.description,
			amount: d.amount,
		})),
	];
	return items.sort((x, y) => Date.parse(y.date) - Date.parse(x.date));
}

function HistoryRow({ item }: { item: HistoryItem }) {
	const v = item.visit;
	const row = (
		<details className="group">
			<summary className="flex cursor-pointer items-start justify-between gap-3 px-4 py-3 hover:bg-gray-50">
				<span className="flex min-w-0 flex-col gap-1">
					<span className="flex flex-wrap items-center gap-2">
						<Tag>{t(`account.orders.type.${item.type}`)}</Tag>
						{v && !v.past && <Tag>{t("account.orders.upcomingTag")}</Tag>}
					</span>
					<span className="font-mono text-body">{item.title}</span>
					<span className="font-mono text-meta tabular-nums text-gray-500">
						{item.date}
						{item.ref ? ` · ${t("account.visits.order")} ${item.ref}` : ""}
					</span>
				</span>
				<span className="flex shrink-0 flex-col items-end gap-1 font-mono text-meta tabular-nums">
					{money(item.amount)}
					<span className="text-gray-500 underline">
						{t("account.visits.details")}
					</span>
				</span>
			</summary>
			<div className="flex flex-col gap-3 border-t border-dashed border-gray-200 px-4 py-3">
				{v && (
					<>
						<Lines lines={v.lines} showRedeemed />
						{v.addOns && <Lines lines={v.addOns} showRedeemed />}
						<p className="font-mono text-label text-gray-500">
							{t("account.visits.paidWith")}: {v.paidWith}
						</p>
						{!v.past && (
							<a
								href={`#${v.orderNumber}`}
								className="font-mono text-meta underline"
							>
								{t("account.orders.seeTickets")}
							</a>
						)}
					</>
				)}
				<span className="font-mono text-meta underline">
					{item.type === "gift"
						? t("account.orders.taxReceipt")
						: t("account.orders.receipt")}
				</span>
			</div>
		</details>
	);
	return (
		<li className="border-t border-gray-200 first:border-t-0">
			{item.type === "gift" ? (
				<ScopeMark label="Gifts in history">{row}</ScopeMark>
			) : (
				row
			)}
		</li>
	);
}

const FILTERS: ("all" | OrderType)[] = ["all", "tickets", "membership", "gift"];

function PurchaseHistory({ persona }: { persona: Persona }) {
	const [filter, setFilter] = useState<"all" | OrderType>("all");
	const all = buildHistory(persona);
	const shown = filter === "all" ? all : all.filter((i) => i.type === filter);
	const count = (f: "all" | OrderType) =>
		f === "all" ? all.length : all.filter((i) => i.type === f).length;

	return (
		<WireframeSection label="Purchase history">
			<SectionHeading id="history">
				{t("account.orders.history")}
			</SectionHeading>
			<ScopeMark label="Type filter">
				<fieldset className="mb-4">
					<legend className="sr-only">{t("account.orders.filterLabel")}</legend>
					<div className="flex flex-wrap gap-2">
						{FILTERS.filter((f) => count(f) > 0).map((f) => (
							<button
								key={f}
								type="button"
								aria-pressed={filter === f}
								onClick={() => setFilter(f)}
								className={`border px-3 py-1.5 font-mono text-meta ${filter === f ? "border-gray-800 bg-gray-800 text-white" : "border-gray-400 hover:bg-gray-50"}`}
							>
								{t(`account.orders.filter.${f}`)} ({count(f)})
							</button>
						))}
					</div>
				</fieldset>
			</ScopeMark>
			{shown.length > 0 ? (
				<ul className="border border-gray-300">
					{shown.map((item) => (
						<HistoryRow key={item.id} item={item} />
					))}
				</ul>
			) : (
				<Box dashed>
					<p className="font-mono text-body">{t("account.orders.none")}</p>
				</Box>
			)}
			<p className="mt-4 font-mono text-meta text-gray-500">
				{t("account.orders.older")}
			</p>
			<ReviewNote>{t("account.orders.note")}</ReviewNote>
		</WireframeSection>
	);
}

function OrdersContent() {
	const persona = usePersona();
	const href = useAccountHref();
	const upcoming = persona.visits.filter((v) => !v.past);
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
		<ScopePage id="account-orders">
			<AccountShell active="orders">
				<PageHeader
					title={t("account.orders.title")}
					intro={t("account.orders.intro")}
				/>

				<WireframeSection label="Upcoming visits" className="mb-12">
					<SectionHeading action={upcoming.length > 0 ? bookCta : undefined}>
						{t("account.orders.upcoming")}
					</SectionHeading>
					{upcoming.length > 0 ? (
						<div className="flex flex-col gap-6">
							{upcoming.map((v) => (
								<UpcomingVisit key={v.orderNumber} persona={persona} v={v} />
							))}
						</div>
					) : (
						<Box dashed className="flex flex-col gap-3">
							<p className="font-mono text-body">
								<strong className="font-semibold">
									{t("account.noVisit.title")}
								</strong>{" "}
								{t("account.noVisit.body")}
							</p>
							<div>{bookCta}</div>
						</Box>
					)}
				</WireframeSection>

				<PurchaseHistory key={persona.key} persona={persona} />
			</AccountShell>
		</ScopePage>
	);
}

export default function AccountOrdersPage() {
	return (
		<Suspense>
			<OrdersContent />
		</Suspense>
	);
}
