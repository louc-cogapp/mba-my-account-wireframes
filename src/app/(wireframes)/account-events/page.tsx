"use client";

import { Suspense, useState } from "react";
import AccountShell, { mainSite } from "@/components/account/AccountShell";
import {
	Box,
	Button,
	ButtonLink,
	Field,
	Modal,
	PageHeader,
	SectionHeading,
	Tag,
} from "@/components/account/ui";
import {
	ImagePlaceholder,
	ScopeMark,
	WireframeSection,
} from "@/components/wireframe";
import {
	type AquariumEvent,
	type EventAccess,
	eventAccess,
	events,
	isMember,
	type Persona,
} from "@/lib/account";
import { t } from "@/lib/strings";
import { useAccountHref, usePersona } from "@/providers/AccountProvider";
import { ScopePage } from "@/providers/ScopeProvider";

const GUEST_SLOTS = [1, 2, 3, 4];

function ReserveModal({
	event,
	onClose,
	onReserved,
}: {
	event: AquariumEvent | null;
	onClose: () => void;
	onReserved: (id: string, tickets: number) => void;
}) {
	const [count, setCount] = useState(2);
	const [done, setDone] = useState(false);
	if (!event) return null;
	const isDonor = event.kind === "donor";

	function close() {
		setDone(false);
		setCount(2);
		onClose();
	}

	return (
		<Modal
			open={!!event}
			onClose={close}
			title={
				isDonor
					? t("account.events.rsvpTitle")
					: t("account.events.reserveTitle")
			}
		>
			{done ? (
				<div className="flex flex-col gap-4">
					<p className="font-mono text-body">
						{isDonor
							? t("account.events.rsvpDone")
							: t("account.events.reserveDone")}
					</p>
					<Button onClick={close}>{t("account.close")}</Button>
				</div>
			) : (
				<form
					className="flex flex-col gap-4"
					onSubmit={(e) => {
						e.preventDefault();
						onReserved(event.id, count);
						setDone(true);
					}}
				>
					<div>
						<p className="font-mono text-card font-medium">{event.title}</p>
						<p className="font-mono text-meta text-gray-500">{event.date}</p>
						{event.note && (
							<p className="mt-1 font-mono text-meta">{event.note}</p>
						)}
					</div>
					<fieldset>
						<legend className="mb-1 font-mono text-meta font-medium">
							{isDonor
								? t("account.events.attending")
								: t("account.events.howMany")}
						</legend>
						{!isDonor && (
							<p className="mb-2 font-mono text-label text-gray-500">
								{t("account.events.allowanceHint")}
							</p>
						)}
						<div className="flex items-center gap-3">
							<button
								type="button"
								aria-label={t("account.events.fewer")}
								onClick={() => setCount(Math.max(1, count - 1))}
								className="h-10 w-10 border border-gray-500 font-mono text-body"
							>
								-
							</button>
							<output
								aria-live="polite"
								className="w-8 text-center font-mono text-section tabular-nums"
							>
								{count}
							</output>
							<button
								type="button"
								aria-label={t("account.events.more")}
								onClick={() => setCount(Math.min(4, count + 1))}
								className="h-10 w-10 border border-gray-500 font-mono text-body"
							>
								+
							</button>
						</div>
					</fieldset>
					{isDonor && (
						<ScopeMark label="Donor RSVP">
							<div className="flex flex-col gap-3">
								{GUEST_SLOTS.slice(0, count).map((n) => (
									<Field
										key={n}
										id={`guest-${n}`}
										label={`${t("account.events.guestName")} ${n}`}
									/>
								))}
								<Field id="dietary" label={t("account.events.dietary")} />
								<Field id="notes" label={t("account.events.notes")} />
							</div>
						</ScopeMark>
					)}
					<Button type="submit">
						{isDonor
							? t("account.events.sendRsvp")
							: t("account.events.confirm")}
					</Button>
				</form>
			)}
		</Modal>
	);
}

function EventAction({
	access,
	event,
	tickets,
	onReserve,
}: {
	access: EventAccess;
	event: AquariumEvent;
	tickets?: number;
	onReserve: () => void;
}) {
	const href = useAccountHref();
	// One direct CTA per card, always a button. Context goes in the line above.
	if (access === "reserved") {
		return (
			<div className="flex flex-col gap-2">
				<p className="font-mono text-meta">
					{t("account.events.reservedFor")} {tickets}
				</p>
				<Button variant="secondary" className="w-full sm:w-auto">
					{t("account.events.addCalendar")}
				</Button>
			</div>
		);
	}
	if (access === "eligible") {
		return (
			<Button onClick={onReserve} className="w-full sm:w-auto">
				{event.kind === "donor"
					? t("account.events.rsvp")
					: t("account.events.reserve")}
			</Button>
		);
	}
	if (access === "upgrade") {
		return (
			<div className="flex flex-col gap-2">
				<p className="font-mono text-meta text-gray-600">
					{t("account.events.upgradeLine")}
				</p>
				<ButtonLink
					href={href(mainSite("donate"))}
					variant="secondary"
					className="w-full sm:w-auto"
					external
				>
					{t("account.events.upgradeCta")}
				</ButtonLink>
			</div>
		);
	}
	return (
		<div className="flex flex-col gap-2">
			<p className="font-mono text-meta text-gray-600">
				{t("account.events.joinLine")}
			</p>
			<JoinOrRenew className="w-full sm:w-auto" />
		</div>
	);
}

/** Lapsed members are asked to renew; everyone else to join. */
function JoinOrRenew({ className = "" }: { className?: string }) {
	const href = useAccountHref();
	const lapsed = usePersona().membership?.status === "lapsed";
	return (
		<ButtonLink
			href={lapsed ? href(mainSite("renew")) : href("/account-membership")}
			variant="secondary"
			className={className}
			external={lapsed}
		>
			{lapsed ? t("account.events.renewCta") : t("account.events.joinCta")}
		</ButtonLink>
	);
}

function ExtraCta({ member, cta }: { member: boolean; cta: string }) {
	const href = useAccountHref();
	if (!member) return <JoinOrRenew className="mt-4 w-full sm:w-auto" />;
	return (
		<ButtonLink
			href={href(mainSite("live"))}
			variant="secondary"
			className="mt-4 w-full sm:w-auto"
			external
		>
			{cta}
		</ButtonLink>
	);
}

function EventsContent() {
	const persona: Persona = usePersona();
	const href = useAccountHref();
	const [extra, setExtra] = useState<{ eventId: string; tickets: number }[]>(
		[],
	);
	const [reserving, setReserving] = useState<AquariumEvent | null>(null);

	const p: Persona = {
		...persona,
		reservations: [...persona.reservations, ...extra],
	};
	const upcoming = events.filter((e) => !e.past && e.kind !== "streaming");
	const past = events.filter((e) => e.past);
	const reserved = upcoming.filter((e) => eventAccess(p, e) === "reserved");
	const member = isMember(persona);

	return (
		<ScopePage id="account-events">
			<AccountShell active="events">
				<PageHeader
					title={t("account.events.title")}
					intro={t("account.events.intro")}
				/>

				<WireframeSection label="Your reservations" className="mb-12">
					<SectionHeading>{t("account.events.yours")}</SectionHeading>
					{reserved.length > 0 ? (
						<ul className="border border-gray-300">
							{reserved.map((e) => (
								<li
									key={e.id}
									className="flex flex-col gap-1 border-t border-gray-200 px-4 py-3 first:border-t-0 sm:flex-row sm:items-baseline sm:justify-between"
								>
									<span className="flex flex-col">
										<span className="font-mono text-body">{e.title}</span>
										<span className="font-mono text-meta tabular-nums text-gray-500">
											{e.date}
										</span>
									</span>
									<EventAction
										access="reserved"
										event={e}
										tickets={
											p.reservations.find((r) => r.eventId === e.id)?.tickets
										}
										onReserve={() => {}}
									/>
								</li>
							))}
						</ul>
					) : (
						<Box dashed>
							<p className="font-mono text-body">
								{t("account.events.noneReserved")}
							</p>
						</Box>
					)}
				</WireframeSection>

				<WireframeSection label="Upcoming events" className="mb-12">
					<SectionHeading>{t("account.events.upcoming")}</SectionHeading>
					<ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
						{upcoming.map((e) => {
							const access = eventAccess(p, e);
							return (
								<li
									key={e.id}
									id={e.id}
									className={`flex scroll-mt-28 flex-col border ${access === "join" || access === "upgrade" ? "border-dashed border-gray-400" : "border-gray-300"}`}
								>
									<ImagePlaceholder aspect="16/9" label={`[${e.title}]`} />
									<div className="flex flex-1 flex-col gap-2 p-4">
										<div>
											<Tag>{t(`account.events.kind.${e.kind}`)}</Tag>
										</div>
										<h3 className="font-mono text-card font-medium leading-snug">
											{e.title}
										</h3>
										<p className="font-mono text-meta tabular-nums text-gray-500">
											{e.date}
											{e.note && access !== "upgrade" ? ` · ${e.note}` : ""}
										</p>
										<p className="font-mono text-meta text-gray-600">
											{e.description}
										</p>
										<div className="mt-auto pt-2">
											<EventAction
												access={access}
												event={e}
												tickets={
													p.reservations.find((r) => r.eventId === e.id)
														?.tickets
												}
												onReserve={() => setReserving(e)}
											/>
										</div>
									</div>
								</li>
							);
						})}
					</ul>
				</WireframeSection>

				<WireframeSection
					label="Aquarium Live and Shorelines"
					className="mb-12"
				>
					<SectionHeading>{t("account.events.extrasHeading")}</SectionHeading>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<Box className={member ? "" : "border-dashed"}>
							<Tag>{t("account.events.kind.streaming")}</Tag>
							<h3 className="mt-2 font-mono text-card font-medium">
								{t("account.events.liveHeading")}
							</h3>
							<p className="mt-2 font-mono text-meta text-gray-600">
								{t("account.events.liveBody")}
							</p>
							{member && (
								<p className="mt-2 font-mono text-meta tabular-nums text-gray-500">
									{t("account.events.liveNext")}
								</p>
							)}
							<ExtraCta member={member} cta={t("account.events.liveCta")} />
						</Box>
						<Box className={member ? "" : "border-dashed"}>
							<Tag>{t("account.events.magazine")}</Tag>
							<h3 className="mt-2 font-mono text-card font-medium">
								{t("account.events.shorelinesHeading")}
							</h3>
							<p className="mt-2 font-mono text-meta text-gray-600">
								{t("account.events.shorelinesBody")}
							</p>
							<ExtraCta
								member={member}
								cta={t("account.events.shorelinesCta")}
							/>
						</Box>
					</div>
				</WireframeSection>

				<WireframeSection label="Past events">
					<SectionHeading>{t("account.events.past")}</SectionHeading>
					<p className="mb-4 max-w-prose font-mono text-meta text-gray-600">
						{t("account.events.pastIntro")}
					</p>
					<ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
						{past.map((e) => (
							<li key={e.id} className="flex flex-col gap-2">
								<ImagePlaceholder
									aspect="4/3"
									label={`[${t("account.events.photo")}]`}
								/>
								{persona.attended.includes(e.id) && (
									<div>
										<Tag>{t("account.events.youWereThere")}</Tag>
									</div>
								)}
								<h3 className="font-mono text-meta font-medium leading-snug">
									{e.title}
								</h3>
								<p className="font-mono text-label tabular-nums text-gray-500">
									{e.date}
								</p>
							</li>
						))}
					</ul>
					<ButtonLink
						href={href(mainSite("events"))}
						variant="secondary"
						className="mt-6"
						external
					>
						{t("account.events.allOnSite")}
					</ButtonLink>
				</WireframeSection>

				<ReserveModal
					event={reserving}
					onClose={() => setReserving(null)}
					onReserved={(id, tickets) =>
						setExtra((prev) => [...prev, { eventId: id, tickets }])
					}
				/>
			</AccountShell>
		</ScopePage>
	);
}

/** Remount on persona change so in-page reservations reset. */
function EventsKeyed() {
	const persona = usePersona();
	return <EventsContent key={persona.key} />;
}

export default function AccountEventsPage() {
	return (
		<Suspense>
			<EventsKeyed />
		</Suspense>
	);
}
