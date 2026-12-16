"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import AccountShell, { mainSite } from "@/components/account/AccountShell";
import {
	MembershipCard,
	PassActions,
	RequestChangeModal,
} from "@/components/account/MembershipBits";
import {
	Box,
	Button,
	ButtonLink,
	CodeStatusTag,
	PageHeader,
	ReviewNote,
	Row,
	SectionHeading,
	Tag,
	Toggle,
} from "@/components/account/ui";
import {
	ImagePlaceholder,
	ScopeMark,
	WireframeSection,
} from "@/components/wireframe";
import {
	admissionSpend,
	type Membership,
	memberBenefits,
	money,
	type Persona,
	type RedemptionCode,
	tierOrder,
	tiers,
} from "@/lib/account";
import { t } from "@/lib/strings";
import { useAccountHref, usePersona } from "@/providers/AccountProvider";
import { ScopePage } from "@/providers/ScopeProvider";

// ── Shared: codes list ───────────────────────────────────────────────

function CodeList({
	codes,
	limit,
}: {
	codes: RedemptionCode[];
	/** Show this many of each list, with a "Show all" button for the rest. */
	limit?: number;
}) {
	const [showAll, setShowAll] = useState({ available: false, used: false });
	const allAvailable = codes.filter((c) => c.status === "available");
	const allUsed = codes.filter((c) => c.status !== "available");
	const cut = (list: RedemptionCode[], all: boolean) =>
		limit && !all ? list.slice(0, limit) : list;
	const available = cut(allAvailable, showAll.available);
	const used = cut(allUsed, showAll.used);
	const more = (list: RedemptionCode[], key: "available" | "used") =>
		limit && list.length > limit ? (
			<button
				type="button"
				onClick={() => setShowAll((s) => ({ ...s, [key]: !s[key] }))}
				aria-expanded={showAll[key]}
				className="mt-3 font-mono text-meta underline"
			>
				{showAll[key]
					? t("account.codes.showFewer")
					: `${t("account.codes.showAll")} ${list.length}`}
			</button>
		) : null;
	return (
		<div className="flex flex-col gap-6">
			<div>
				<h3 className="mb-2 font-mono text-card font-medium">
					{t("account.codes.available")} ({allAvailable.length})
				</h3>
				<ul className="flex flex-col gap-2">
					{available.map((c) => (
						<li
							key={c.code}
							className="flex flex-col gap-3 border border-gray-300 p-4 sm:flex-row sm:items-center sm:justify-between"
						>
							<div className="flex flex-col gap-1">
								<span className="font-mono text-body">{c.label}</span>
								<span className="font-mono text-meta tabular-nums text-gray-500">
									<span className="font-medium text-gray-900">{c.code}</span> ·{" "}
									{t("account.codes.expires")} {c.expires}
								</span>
							</div>
							<div className="flex items-center gap-2">
								<CodeStatusTag status={c.status} />
								<Button variant="secondary">{t("account.codes.copy")}</Button>
								<Button variant="secondary">{t("account.codes.share")}</Button>
							</div>
						</li>
					))}
				</ul>
				{more(allAvailable, "available")}
			</div>
			{allUsed.length > 0 && (
				<div>
					<h3 className="mb-2 font-mono text-card font-medium">
						{t("account.codes.used")} ({allUsed.length})
					</h3>
					<ul className="flex flex-col border border-gray-300">
						{used.map((c) => (
							<li
								key={c.code}
								className="flex flex-col gap-1 border-t border-gray-200 px-4 py-3 text-gray-500 first:border-t-0 sm:flex-row sm:items-center sm:justify-between"
							>
								<span className="font-mono text-meta">
									{c.label} · <span className="tabular-nums">{c.code}</span>
								</span>
								<span className="flex items-center gap-2 font-mono text-meta tabular-nums">
									<CodeStatusTag status={c.status} />
									{c.status === "redeemed"
										? `${t("account.codes.redeemedOn")} ${c.redeemedOn}`
										: `${t("account.codes.expiredOn")} ${c.expires}`}
								</span>
							</li>
						))}
					</ul>
					{more(allUsed, "used")}
				</div>
			)}
		</div>
	);
}

// ── Member view ──────────────────────────────────────────────────────

function statusText(m: Membership): string {
	if (m.status === "lapsed") return t("account.membership.statusLapsed");
	if (m.status === "renewal-due")
		return t("account.membership.statusRenewalDue");
	return t("account.membership.statusActive");
}

function Summary({ persona, m }: { persona: Persona; m: Membership }) {
	return (
		<WireframeSection label="Membership summary" className="mb-10">
			<SectionHeading>{t("account.membership.detailsHeading")}</SectionHeading>
			<Box>
				<dl>
					<Row label={t("account.membership.level")}>{tiers[m.tier].name}</Row>
					<Row label={t("account.membership.status")}>
						<strong>{statusText(m)}</strong>
					</Row>
					<Row label={t("account.membership.number")}>
						<span className="tabular-nums">{m.memberNumber}</span>
					</Row>
					<Row label={t("account.membership.since")}>{m.memberSince}</Row>
					<Row
						label={
							m.status === "lapsed"
								? t("account.membership.ended")
								: t("account.membership.validUntil")
						}
					>
						{m.validUntil}
					</Row>
					<Row label={t("account.membership.autoRenew")}>
						{m.autoRenew ? t("account.on") : t("account.off")}
					</Row>
					<Row label={t("account.membership.yourRole")}>
						{persona.firstName} {persona.lastName},{" "}
						{m.role === "primary"
							? t("account.membership.primary")
							: t("account.membership.secondary")}
					</Row>
				</dl>
			</Box>
		</WireframeSection>
	);
}

function Cards({ persona, m }: { persona: Persona; m: Membership }) {
	const adults = m.household.filter(
		(h) => h.role === "Primary cardholder" || h.role === "Secondary cardholder",
	);
	return (
		<WireframeSection label="Membership cards" className="mb-10">
			<SectionHeading id="cards">
				{adults.length > 1
					? t("account.membership.cardsHeading")
					: t("account.membership.cardHeading")}
			</SectionHeading>
			<p className="mb-4 max-w-prose font-mono text-meta text-gray-600">
				{m.status === "lapsed"
					? t("account.membership.cardsLapsed")
					: t("account.membership.cardsIntro")}
			</p>
			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
				{adults.map((a) => (
					<div key={a.name} className="flex flex-col gap-3">
						<MembershipCard persona={persona} holder={a.name} />
						{m.status !== "lapsed" && <PassActions />}
					</div>
				))}
			</div>
		</WireframeSection>
	);
}

function Manage({ persona, m }: { persona: Persona; m: Membership }) {
	const href = useAccountHref();
	const [autoRenew, setAutoRenew] = useState(m.autoRenew);
	const tier = tiers[m.tier];
	const next = tier.upgradeTo ? tiers[tier.upgradeTo] : undefined;
	const card = persona.cards.find((c) => c.isDefault && !c.expired);
	const isPrimary = m.role === "primary";

	return (
		<WireframeSection label="Manage membership" className="mb-10">
			<SectionHeading id="manage">
				{t("account.membership.manageHeading")}
			</SectionHeading>
			<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
				<Box className="flex flex-col gap-3">
					<h3 className="font-mono text-card font-medium">
						{t("account.membership.autoRenewHeading")}
					</h3>
					{m.status === "lapsed" ? (
						<p className="font-mono text-meta text-gray-600">
							{t("account.membership.autoRenewLapsed")}
						</p>
					) : (
						<>
							<Toggle
								label={t("account.membership.autoRenew")}
								on={autoRenew}
								onChange={setAutoRenew}
								disabled={!isPrimary}
							/>
							<p className="font-mono text-meta text-gray-600">
								{autoRenew
									? `${t("account.membership.autoRenewOn")} ${m.validUntil}.`
									: `${t("account.membership.autoRenewOff")} ${m.validUntil}.`}
							</p>
							{autoRenew && (
								<p className="font-mono text-meta">
									{t("account.membership.renewWith")}{" "}
									{card
										? `${card.brand} ${t("account.payment.ending")} ${card.last4}`
										: t("account.membership.noCard")}{" "}
									·{" "}
									<Link
										href={href("/account-profile#payment")}
										className="underline"
									>
										{t("account.membership.changeCard")}
									</Link>
								</p>
							)}
							{!isPrimary && (
								<ReviewNote>{t("account.membership.secondaryNote")}</ReviewNote>
							)}
						</>
					)}
				</Box>
				<Box className="flex flex-col gap-3">
					<h3 className="font-mono text-card font-medium">
						{t("account.membership.renewUpgradeHeading")}
					</h3>
					{(m.status === "renewal-due" || m.status === "lapsed") && (
						<ButtonLink href={href(mainSite("renew"))} external>
							{t("account.membership.renewNow")}
						</ButtonLink>
					)}
					{next ? (
						<>
							<p className="font-mono text-meta text-gray-600">
								{t(`account.membership.upgradeLine.${m.tier}`)}
							</p>
							<ButtonLink
								href={href(mainSite("membership"))}
								variant="secondary"
								external
							>
								{t("account.membership.upgradeTo")} {next.name} (+
								{money(next.price - tier.price)})
							</ButtonLink>
						</>
					) : (
						<>
							<p className="font-mono text-meta text-gray-600">
								{t("account.membership.topTierLine")}
							</p>
							<ButtonLink
								href={href(mainSite("donate"))}
								variant="secondary"
								external
							>
								{t("account.membership.giveCta")}
							</ButtonLink>
						</>
					)}
					<ReviewNote>{t("account.membership.linkOutNote")}</ReviewNote>
				</Box>
			</div>
			<div className="mt-4">
				<ScopeMark label="Ticket allowance">
					<Box>
						<p className="font-mono text-meta">
							{t("account.membership.allowance")}{" "}
							<strong className="tabular-nums">
								{m.eventTicketsUsed} {t("account.of")} 4
							</strong>{" "}
							{t("account.membership.used")}
						</p>
						<div
							aria-hidden="true"
							className="mt-2 h-2 w-full border border-gray-400"
						>
							<div
								className="h-full bg-gray-700"
								style={{ width: `${(m.eventTicketsUsed / 4) * 100}%` }}
							/>
						</div>
					</Box>
				</ScopeMark>
			</div>
		</WireframeSection>
	);
}

function Household({ m }: { m: Membership }) {
	const [open, setOpen] = useState(false);
	return (
		<WireframeSection label="Household" className="mb-10">
			<SectionHeading>
				{t("account.membership.householdHeading")}
			</SectionHeading>
			<p className="mb-4 max-w-prose font-mono text-meta text-gray-600">
				{t("account.membership.householdIntro")}
			</p>
			<ul className="border border-gray-300">
				{m.household.map((h) => (
					<li
						key={h.name}
						className="flex flex-wrap items-baseline justify-between gap-2 border-t border-gray-200 px-4 py-3 first:border-t-0"
					>
						<span className="font-mono text-body">{h.name}</span>
						<span className="font-mono text-meta text-gray-500">
							{h.role}
							{h.detail ? ` · ${h.detail}` : ""}
						</span>
					</li>
				))}
			</ul>
			<div className="mt-4 flex flex-col gap-3 sm:flex-row">
				<ScopeMark label="Household change request">
					<Button variant="secondary" onClick={() => setOpen(true)}>
						{t("account.membership.requestChange")}
					</Button>
				</ScopeMark>
				{m.tier !== "individual" && m.tier !== "student" && (
					<ScopeMark label="Add a child">
						<Button variant="secondary">
							{t("account.membership.addChild")}
						</Button>
					</ScopeMark>
				)}
			</div>
			<RequestChangeModal
				open={open}
				onClose={() => setOpen(false)}
				topic="household"
			/>
		</WireframeSection>
	);
}

function Codes({ m }: { m: Membership }) {
	const href = useAccountHref();
	return (
		<WireframeSection label="Guest passes and codes" className="mb-10">
			<SectionHeading id="codes">
				{t("account.membership.codesHeading")}
			</SectionHeading>
			{m.codes.length > 0 ? (
				<CodeList codes={m.codes} />
			) : (
				<Box dashed>
					<p className="font-mono text-body">
						{tiers[m.tier].name} {t("account.membership.noCodes")}
					</p>
					{m.status !== "lapsed" && (
						<p className="mt-2 font-mono text-meta text-gray-600">
							{t("account.membership.noCodesUpsell")}{" "}
							<Link href={href(mainSite("membership"))} className="underline">
								{t("account.membership.compareLevels")} &#8599;
							</Link>
						</p>
					)}
				</Box>
			)}
		</WireframeSection>
	);
}

function Benefits({ m }: { m: Membership }) {
	const href = useAccountHref();
	return (
		<WireframeSection label="Benefits" className="mb-10">
			<SectionHeading>
				{m.status === "lapsed"
					? t("account.membership.benefitsBack")
					: t("account.membership.benefitsHeading")}
			</SectionHeading>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Box>
					<h3 className="mb-2 font-mono text-card font-medium">
						{tiers[m.tier].name}
					</h3>
					<ul className="list-disc pl-5 font-mono text-meta leading-[1.7]">
						{tiers[m.tier].summary.map((b) => (
							<li key={b}>{b}</li>
						))}
					</ul>
				</Box>
				<Box>
					<h3 className="mb-2 font-mono text-card font-medium">
						{t("account.membership.allMembers")}
					</h3>
					<ul className="list-disc pl-5 font-mono text-meta leading-[1.7]">
						{memberBenefits.map((b) => (
							<li key={b}>{b}</li>
						))}
					</ul>
				</Box>
			</div>
			<Link
				href={href(mainSite("membership"))}
				className="mt-3 inline-block font-mono text-meta underline"
			>
				{t("account.membership.fullBenefits")} &#8599;
			</Link>
		</WireframeSection>
	);
}

function OrdersLink() {
	const href = useAccountHref();
	return (
		<p className="mb-10 font-mono text-meta text-gray-600">
			{t("account.membership.paymentsInOrders")}{" "}
			<Link href={href("/account-orders#history")} className="underline">
				{t("account.membership.seeOrders")}
			</Link>
		</p>
	);
}

function MemberView({ persona, m }: { persona: Persona; m: Membership }) {
	return (
		<>
			<PageHeader
				title={t("account.membership.title")}
				intro={
					m.status === "lapsed"
						? t("account.membership.introLapsed")
						: t("account.membership.intro")
				}
			/>
			<Cards persona={persona} m={m} />
			<Summary persona={persona} m={m} />
			<Manage persona={persona} m={m} />
			{m.status !== "lapsed" && <Codes m={m} />}
			<Household m={m} />
			<Benefits m={m} />
			<OrdersLink />
		</>
	);
}

// ── Non-member view: the case for membership ─────────────────────────

function JoinView({ persona }: { persona: Persona }) {
	const href = useAccountHref();
	const spend = admissionSpend(persona);
	const boughtYouth = persona.visits.some((v) =>
		v.lines.some((l) => l.label.toLowerCase().includes("youth")),
	);
	const suggested = boughtYouth ? "family" : "individual";

	return (
		<WireframeSection label="Join">
			<ImagePlaceholder
				aspect="16/7"
				label={t("account.join.hero")}
				className="mb-6 border border-gray-300"
			/>
			<PageHeader
				title={t("account.join.title")}
				intro={t("account.join.intro")}
			/>

			{spend > 0 && (
				<div className="mb-8">
					<ScopeMark label="Savings nudge">
						<Box>
							<p className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
								{t("account.join.yearKicker")}
							</p>
							<p className="mt-2 font-mono text-card font-medium">
								{t("account.home.savings1")} {money(spend)}{" "}
								{t("account.home.savings2")} {tiers[suggested].name}{" "}
								{t("account.home.savings3")} {money(tiers[suggested].price)}.
							</p>
							<p className="mt-2 font-mono text-meta text-gray-600">
								{persona.visits.length} {t("account.join.visitsCount")}
							</p>
						</Box>
					</ScopeMark>
				</div>
			)}

			<SectionHeading>{t("account.join.benefitsHeading")}</SectionHeading>
			<ul className="mb-10 grid grid-cols-1 gap-2 sm:grid-cols-2">
				{memberBenefits.map((b) => (
					<li
						key={b}
						className="border border-gray-300 px-4 py-3 font-mono text-meta"
					>
						{b}
					</li>
				))}
			</ul>

			<SectionHeading>{t("account.join.levelsHeading")}</SectionHeading>
			<ul className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{tierOrder.map((key) => {
					const tier = tiers[key];
					const isSuggested = key === suggested;
					return (
						<li
							key={key}
							className={`flex flex-col gap-3 border p-4 ${isSuggested ? "border-2 border-gray-800" : "border-gray-300"}`}
						>
							{isSuggested && <Tag>{t("account.join.suggested")}</Tag>}
							<div className="flex items-baseline justify-between">
								<h3 className="font-mono text-card font-medium">{tier.name}</h3>
								<span className="font-mono text-body tabular-nums">
									{money(tier.price)}
								</span>
							</div>
							<ul className="list-disc pl-5 font-mono text-meta leading-[1.6] text-gray-600">
								{tier.summary.map((s) => (
									<li key={s}>{s}</li>
								))}
							</ul>
							<ButtonLink
								href={href(mainSite("membership"))}
								variant={isSuggested ? "primary" : "secondary"}
								className="mt-auto"
								external
							>
								{t("account.join.joinCta")} {tier.name}
							</ButtonLink>
						</li>
					);
				})}
			</ul>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Box>
					<h3 className="font-mono text-card font-medium">
						{t("account.join.giftHeading")}
					</h3>
					<p className="mt-2 font-mono text-meta text-gray-600">
						{t("account.join.giftBody")}
					</p>
					<Link
						href={href(mainSite("gift"))}
						className="mt-3 inline-block font-mono text-meta underline"
					>
						{t("account.join.giftCta")} &#8599;
					</Link>
				</Box>
				<ScopeMark label="Link existing membership">
					<Box>
						<h3 className="font-mono text-card font-medium">
							{t("account.join.linkHeading")}
						</h3>
						<p className="mt-2 font-mono text-meta text-gray-600">
							{t("account.join.linkBody")}
						</p>
						<Button variant="secondary" className="mt-3">
							{t("account.join.linkCta")}
						</Button>
					</Box>
				</ScopeMark>
			</div>
		</WireframeSection>
	);
}

// ── Non-member donor view ────────────────────────────────────────────

function AffiliateView({ persona }: { persona: Persona }) {
	const href = useAccountHref();
	const kind = persona.affiliation ?? "donor";
	const k = (key: string) => t(`account.${kind}.${key}`);
	const codes = persona.compCodes ?? [];
	const left = codes.filter((c) => c.status === "available").length;
	return (
		<>
			<PageHeader title={k("title")} intro={k("intro")} />
			<WireframeSection
				label={kind === "donor" ? "Donor benefits" : "Affiliate benefits"}
				className="mb-10"
			>
				<Box className="mb-8">
					<dl>
						<Row label={k("level")}>{persona.donorLevel}</Row>
						{persona.volunteerType && (
							<Row label={t("account.volunteer.type")}>
								{persona.volunteerType}
							</Row>
						)}
						{persona.volunteerSince && (
							<Row label={t("account.volunteer.since")}>
								{persona.volunteerSince}
							</Row>
						)}
						{persona.compAllowance !== undefined && (
							<Row label={k("allowance")}>
								{left} {t("account.affiliate.of")} {persona.compAllowance}{" "}
								{t("account.affiliate.left")}
								{persona.compResets && (
									<span className="mt-1 block font-mono text-meta text-gray-500">
										{t("account.affiliate.resets")} {persona.compResets}
									</span>
								)}
							</Row>
						)}
						<Row label={k("contact")}>{persona.donorContact?.name}</Row>
					</dl>
				</Box>
				<SectionHeading id="codes">{k("codesHeading")}</SectionHeading>
				<p className="mb-4 max-w-prose font-mono text-meta text-gray-600">
					{k("codesIntro")}
				</p>
				<CodeList codes={codes} limit={3} />
				{kind !== "donor" && (
					<div className="mt-10">
						<SectionHeading id="perks">{k("perksHeading")}</SectionHeading>
						<ul className="flex max-w-prose list-disc flex-col gap-2 pl-5 font-mono text-body text-gray-700">
							{[1, 2, 3].map((n) => (
								<li key={n}>{k(`perk${n}`)}</li>
							))}
						</ul>
					</div>
				)}
				<div className="mt-8 flex flex-col gap-3 sm:flex-row">
					<ButtonLink
						href={href(
							kind === "volunteer"
								? mainSite("volunteerHub")
								: "/account-events",
						)}
						external={kind === "volunteer"}
					>
						{k("primaryCta")}
					</ButtonLink>
					<ButtonLink
						href={href(mainSite("membership"))}
						variant="secondary"
						external
					>
						{t("account.donor.addMembership")}
					</ButtonLink>
				</div>
				<ReviewNote>{k("note")}</ReviewNote>
			</WireframeSection>
		</>
	);
}

function MembershipContent() {
	const persona = usePersona();
	const m = persona.membership;
	return (
		<ScopePage id="account-membership">
			<AccountShell active="membership">
				{m ? (
					<MemberView key={persona.key} persona={persona} m={m} />
				) : persona.donorLevel ? (
					<AffiliateView persona={persona} />
				) : (
					<JoinView persona={persona} />
				)}
			</AccountShell>
		</ScopePage>
	);
}

export default function AccountMembershipPage() {
	return (
		<Suspense>
			<MembershipContent />
		</Suspense>
	);
}
