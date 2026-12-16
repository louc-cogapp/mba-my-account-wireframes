"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useState } from "react";
import AccountShell, { mainSite } from "@/components/account/AccountShell";
import { Box, ButtonLink, SectionHeading, Tag } from "@/components/account/ui";
import {
	ImagePlaceholder,
	ScopeMark,
	WireframeSection,
} from "@/components/wireframe";
import {
	eventAccess,
	events,
	exhibits,
	featuredExhibits,
	isMember,
	money,
	type Persona,
	showsVisitPlanning,
	tiers,
	visitTotal,
} from "@/lib/account";
import { t } from "@/lib/strings";
import {
	useAccountHref,
	useFavourite,
	usePersona,
} from "@/providers/AccountProvider";
import { ScopePage } from "@/providers/ScopeProvider";

function statusLine(p: Persona): string {
	const m = p.membership;
	if (m && m.status !== "lapsed") {
		return `${tiers[m.tier].name} ${t("account.home.memberSince")} ${m.memberSince}`;
	}
	if (m?.status === "lapsed") return t("account.home.formerMember");
	if (p.affiliation === "board") return t("account.home.board");
	if (p.affiliation === "volunteer")
		return `${p.donorLevel} ${t("account.home.volunteerSince")} ${p.volunteerSince}`;
	if (p.donorLevel) return `${p.donorLevel} ${t("account.home.donor")}`;
	return t("account.home.guest");
}

function LapsedBanner({ persona }: { persona: Persona }) {
	const href = useAccountHref();
	const m = persona.membership;
	if (m?.status !== "lapsed") return null;
	return (
		<WireframeSection label="Lapsed banner" className="mb-8">
			<div className="border-2 border-gray-800 p-4 sm:p-5">
				<p className="font-mono text-card font-medium">
					{t("account.home.lapsedTitle")} {m.validUntil}.
				</p>
				<p className="mt-2 font-mono text-body text-gray-600">
					{t("account.home.lapsedBody")}
				</p>
				<ButtonLink
					href={href(mainSite("renew"))}
					className="mt-4 w-full sm:w-auto"
					external
				>
					{t("account.home.renewCta")}
				</ButtonLink>
			</div>
		</WireframeSection>
	);
}

const EFFECT_LEVELS = [0, 1, 2, 3] as const;

/**
 * Slider that turns the exhibit's visual effects up or down.
 * Starts at the lowest level when the device asks for reduced motion.
 */
function EffectsSlider({
	level,
	onChange,
	reduced,
}: {
	level: number;
	onChange: (level: number) => void;
	reduced: boolean;
}) {
	const id = useId();
	return (
		<ScopeMark label="Effects slider">
			<div className="mt-4 border border-gray-300 p-4">
				<div className="flex flex-wrap items-baseline justify-between gap-2">
					<label htmlFor={id} className="font-mono text-meta font-medium">
						{t("account.home.effects.label")}
					</label>
					<span aria-hidden="true" className="font-mono text-meta">
						{t(`account.home.effects.level${level}`)}
					</span>
				</div>
				<input
					id={id}
					type="range"
					min={0}
					max={3}
					step={1}
					value={level}
					onChange={(e) => onChange(Number(e.target.value))}
					aria-valuetext={t(`account.home.effects.level${level}`)}
					aria-describedby={`${id}-desc`}
					className="mt-3 w-full accent-gray-800"
				/>
				<div
					aria-hidden="true"
					className="mt-1 flex justify-between font-mono text-label text-gray-500"
				>
					<span>{t("account.home.effects.min")}</span>
					<span>{t("account.home.effects.max")}</span>
				</div>
				<p id={`${id}-desc`} className="mt-3 font-mono text-meta text-gray-600">
					{t(`account.home.effects.desc${level}`)}
				</p>
				<p className="mt-1 font-mono text-label text-gray-500">
					{reduced
						? t("account.home.effects.reduced")
						: t("account.home.effects.remember")}
				</p>
			</div>
		</ScopeMark>
	);
}

function Greeting({ persona }: { persona: Persona }) {
	const [fav] = useFavourite();
	const [reduced, setReduced] = useState(false);
	const [level, setLevel] = useState<number>(EFFECT_LEVELS[2]);

	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		if (mq.matches) {
			setReduced(true);
			setLevel(0);
		}
	}, []);
	const href = useAccountHref();
	const exhibit = exhibits.find((e) => e.key === fav) ?? exhibits[0];

	return (
		<WireframeSection label="Greeting" className="mb-10">
			<p className="mb-2 font-mono text-label uppercase tracking-[0.08em] text-gray-500">
				{statusLine(persona)}
			</p>
			<h1 className="font-mono text-page font-semibold leading-[1.15] tracking-tight">
				{t("account.home.hello")} {persona.firstName}
			</h1>
			<p className="mt-3 max-w-prose font-mono text-body leading-[1.7] text-gray-600">
				{persona.greeting}
			</p>

			<div className="mt-6">
				<ScopeMark label="My account theme">
					<ImagePlaceholder
						aspect="16/7"
						label={
							persona.showEffects
								? `[${t("account.home.heroFor")} ${exhibit.name} · ${t("account.home.effects.short")} ${t(`account.home.effects.level${level}`)}]`
								: `[${t("account.home.heroFor")} ${exhibit.name}]`
						}
						className="border border-gray-300 lg:max-h-72 lg:w-full"
					/>
					<div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
						<span className="font-mono text-meta text-gray-500">
							{t("account.home.yourExhibit")}{" "}
							<strong className="text-gray-900">{exhibit.name}</strong>
						</span>
						{exhibit.cam && (
							<Link
								href={href(mainSite("cams"))}
								className="font-mono text-meta underline"
							>
								{t("account.home.watch")} {exhibit.cam} &#8599;
							</Link>
						)}
						<Link
							href={href("/account-profile#theme")}
							className="font-mono text-meta underline"
						>
							{t("account.home.changeExhibit")}
						</Link>
					</div>
				</ScopeMark>
				{persona.showEffects && (
					<EffectsSlider level={level} onChange={setLevel} reduced={reduced} />
				)}
			</div>
		</WireframeSection>
	);
}

function NextVisit({ persona }: { persona: Persona }) {
	const href = useAccountHref();
	const next = persona.visits.find((v) => !v.past);
	return (
		<WireframeSection label="Next visit">
			{next ? (
				<Box className="flex h-full flex-col gap-3">
					<p className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
						{t("account.home.nextVisit")}
					</p>
					<p className="font-mono text-card font-medium">{next.date}</p>
					<p className="font-mono text-meta text-gray-600">
						{next.lines.map((l) => `${l.qty} x ${l.label}`).join(", ")}
						{next.addOns?.length
							? `, ${next.addOns.map((a) => a.label).join(", ")}`
							: ""}
					</p>
					<p className="font-mono text-meta tabular-nums text-gray-500">
						{t("account.visits.order")} {next.orderNumber} ·{" "}
						{money(visitTotal(next))}
					</p>
					<ButtonLink
						href={href(`/account-orders#${next.orderNumber}`)}
						className="mt-auto"
					>
						{t("account.home.viewTickets")}
					</ButtonLink>
				</Box>
			) : (
				<Box dashed className="flex h-full flex-col gap-3">
					<p className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
						{t("account.home.nextVisit")}
					</p>
					<p className="font-mono text-body">
						<strong className="font-semibold">
							{t("account.noVisit.title")}
						</strong>{" "}
						{t("account.noVisit.body")}
					</p>
					<ButtonLink
						href={href(
							mainSite(isMember(persona) ? "member-tickets" : "tickets"),
						)}
						variant="secondary"
						className="mt-auto"
						external
					>
						{isMember(persona)
							? t("account.home.bookMember")
							: t("account.home.buyTickets")}
					</ButtonLink>
				</Box>
			)}
		</WireframeSection>
	);
}

function QuickActions({ persona }: { persona: Persona }) {
	const href = useAccountHref();
	const member = isMember(persona);
	const actions = [
		member
			? {
					label: t("account.home.bookMember"),
					to: href(mainSite("member-tickets")),
					ext: true,
				}
			: {
					label: t("account.home.buyTickets"),
					to: href(mainSite("tickets")),
					ext: true,
				},
		{
			label: t("account.home.browseEvents"),
			to: href("/account-events"),
			ext: false,
		},
		{
			label: t("account.home.updateDetails"),
			to: href("/account-profile"),
			ext: false,
		},
		member
			? {
					label: t("account.home.manageMembership"),
					to: href("/account-membership#manage"),
					ext: false,
				}
			: persona.affiliation === "board" || persona.affiliation === "volunteer"
				? {
						label: t(`account.${persona.affiliation}.codesHeading`),
						to: href("/account-membership#codes"),
						ext: false,
					}
				: {
						label: t("account.home.donate"),
						to: href(mainSite("donate")),
						ext: true,
					},
	];
	return (
		<WireframeSection label="Quick actions" className="mt-10">
			<SectionHeading>{t("account.home.quickActions")}</SectionHeading>
			<ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
				{actions.map((a) => (
					<li key={a.label}>
						<Link
							href={a.to}
							className="flex items-center justify-between border border-gray-300 px-4 py-3 font-mono text-body hover:border-gray-500 hover:bg-gray-50"
						>
							{a.label}
							<span aria-hidden="true" className="text-gray-500">
								{a.ext ? "↗" : "→"}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</WireframeSection>
	);
}

/** Persona-specific nudge: join, renew, upgrade or give. Kept low-key. */
function Nudge({ persona }: { persona: Persona }) {
	const href = useAccountHref();
	const m = persona.membership;
	let key: string | null = null;
	let cta = "";
	let to = "";
	if (!m && !persona.donorLevel) {
		key = "join";
		to = href("/account-membership");
	} else if (m?.status === "renewal-due") {
		key = "renew";
		to = href("/account-membership#manage");
	} else if (m?.status === "active" && m.tier === "ocean-advocate") {
		key = "give";
		to = href(mainSite("donate"));
	} else if (m?.status === "active") {
		key = "upgrade";
		to = href(mainSite("membership"));
	}
	if (!key) return null;
	cta = t(`account.home.nudge.${key}.cta`);
	if (key === "join") {
		return (
			<WireframeSection label="Nudge" className="mt-10">
				<p className="border-t border-gray-200 pt-4 font-mono text-meta text-gray-600">
					{t("account.home.nudge.join.quiet")}{" "}
					<Link href={to} className="underline">
						{t("account.home.nudge.join.quietLink")}
					</Link>
				</p>
			</WireframeSection>
		);
	}
	return (
		<WireframeSection label="Nudge" className="mt-10">
			<Box dashed>
				<p className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
					{t(`account.home.nudge.${key}.kicker`)}
				</p>
				<p className="mt-2 font-mono text-card font-medium">
					{t(`account.home.nudge.${key}.title`)}
				</p>
				<p className="mt-2 max-w-prose font-mono text-body text-gray-600">
					{t(`account.home.nudge.${key}.body`)}
				</p>
				<div className="mt-4">
					<ButtonLink
						href={to}
						variant="secondary"
						external={to.includes("/main-site")}
					>
						{cta}
					</ButtonLink>
				</div>
			</Box>
		</WireframeSection>
	);
}

function EventsTeaser({ persona }: { persona: Persona }) {
	const href = useAccountHref();
	const upcoming = events
		.filter((e) => !e.past && e.kind !== "streaming")
		.filter((e) => eventAccess(persona, e) !== "upgrade")
		.slice(0, 2);
	return (
		<WireframeSection label="Member events" className="mt-10">
			<SectionHeading
				action={
					<Link
						href={href("/account-events")}
						className="font-mono text-meta underline"
					>
						{t("account.home.allEvents")}
					</Link>
				}
			>
				{t("account.home.eventsHeading")}
			</SectionHeading>
			<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{upcoming.map((e) => {
					const access = eventAccess(persona, e);
					return (
						<li key={e.id} className="flex flex-col border border-gray-300">
							<ImagePlaceholder aspect="16/9" label={`[${e.title}]`} />
							<div className="flex flex-1 flex-col gap-2 p-4">
								<div className="flex flex-wrap gap-2">
									<Tag>{t(`account.events.kind.${e.kind}`)}</Tag>
									{access === "reserved" && (
										<Tag>{t("account.events.reservedTag")}</Tag>
									)}
								</div>
								<p className="font-mono text-card font-medium leading-snug">
									{e.title}
								</p>
								<p className="font-mono text-meta tabular-nums text-gray-500">
									{e.date}
								</p>
								<Link
									href={href(`/account-events#${e.id}`)}
									className="mt-auto font-mono text-meta underline"
								>
									{access === "join"
										? t("account.events.membersOnlyLink")
										: access === "reserved"
											? t("account.events.viewReservation")
											: t("account.events.reserveLink")}
								</Link>
							</div>
						</li>
					);
				})}
			</ul>
		</WireframeSection>
	);
}

function PlanVisit() {
	const href = useAccountHref();
	return (
		<WireframeSection label="Plan your next visit" className="mt-10">
			<SectionHeading
				action={
					<Link
						href={href(mainSite("schedule"))}
						className="font-mono text-meta underline"
					>
						{t("account.home.dailySchedule")} &#8599;
					</Link>
				}
			>
				{t("account.home.planVisit")}
			</SectionHeading>
			<ul className="flex flex-col gap-6">
				{featuredExhibits.map((e) => (
					<li key={e.key} className="relative border border-gray-300">
						<ImagePlaceholder aspect="16/9" label={`[${e.name} photo]`} />
						<div className="flex flex-col gap-3 bg-gray-900 p-4 text-white sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-6">
							<div className="flex flex-col gap-1">
								<span className="font-mono text-label uppercase tracking-[0.08em] text-gray-300">
									{t("account.home.exhibitKicker")}
								</span>
								<h3 className="font-mono text-section font-semibold leading-tight tracking-tight">
									{e.name}
								</h3>
								<p className="max-w-prose font-mono text-meta leading-[1.6] text-gray-200">
									{e.blurb}
								</p>
							</div>
							<Link
								href={href(mainSite("exhibits"))}
								className="shrink-0 self-start border-2 border-white px-4 py-2 font-mono text-meta sm:self-end"
							>
								{t("account.home.exploreExhibit")}
							</Link>
						</div>
					</li>
				))}
			</ul>
		</WireframeSection>
	);
}

function OverviewContent() {
	const persona = usePersona();
	return (
		<ScopePage id="account-overview">
			<AccountShell active="overview">
				<LapsedBanner persona={persona} />
				<Greeting persona={persona} />
				<NextVisit persona={persona} />
				<QuickActions persona={persona} />
				<Nudge persona={persona} />
				{showsVisitPlanning(persona) ? (
					<PlanVisit />
				) : (
					<EventsTeaser persona={persona} />
				)}
			</AccountShell>
		</ScopePage>
	);
}

export default function AccountOverviewPage() {
	return (
		<Suspense>
			<OverviewContent />
		</Suspense>
	);
}
