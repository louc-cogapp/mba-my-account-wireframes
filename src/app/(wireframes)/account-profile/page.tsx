"use client";

import { Suspense, useState } from "react";
import AccountShell from "@/components/account/AccountShell";
import { RequestChangeModal } from "@/components/account/MembershipBits";
import {
	Box,
	Button,
	Checkbox,
	Field,
	PageHeader,
	ReviewNote,
	Row,
	SectionHeading,
	Tag,
} from "@/components/account/ui";
import {
	ImagePlaceholder,
	JumpToNav,
	ScopeMark,
	WireframeSection,
} from "@/components/wireframe";
import {
	exhibits,
	isMember,
	money,
	type Persona,
	type SavedCard,
	tiers,
} from "@/lib/account";
import { t } from "@/lib/strings";
import { useFavourite, usePersona } from "@/providers/AccountProvider";
import { ScopePage } from "@/providers/ScopeProvider";

function Saved({ show }: { show: boolean }) {
	if (!show) return null;
	return (
		<p role="status" className="font-mono text-meta text-gray-700">
			{t("account.profile.saved")}
		</p>
	);
}

function Details({ persona }: { persona: Persona }) {
	const [editing, setEditing] = useState(false);
	const [saved, setSaved] = useState(false);
	const [requesting, setRequesting] = useState(false);

	return (
		<WireframeSection label="Personal details" className="mb-12">
			<SectionHeading
				id="details"
				action={
					!editing && (
						<Button variant="quiet" onClick={() => setEditing(true)}>
							{t("account.profile.edit")}
						</Button>
					)
				}
			>
				{t("account.profile.detailsHeading")}
			</SectionHeading>
			{editing ? (
				<form
					className="flex flex-col gap-4 border border-gray-300 p-4 sm:p-5"
					onSubmit={(e) => {
						e.preventDefault();
						setEditing(false);
						setSaved(true);
					}}
				>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<Field
							id="first"
							label={t("account.profile.first")}
							defaultValue={persona.firstName}
							autoComplete="given-name"
						/>
						<Field
							id="last"
							label={t("account.profile.last")}
							defaultValue={persona.lastName}
							autoComplete="family-name"
						/>
					</div>
					<Field
						id="phone"
						type="tel"
						label={t("account.profile.phone")}
						defaultValue={persona.phone}
						autoComplete="tel"
					/>
					<Field
						id="address1"
						label={t("account.profile.address")}
						defaultValue={persona.address[0]}
						autoComplete="address-line1"
					/>
					<Field
						id="address2"
						label={t("account.profile.cityZip")}
						defaultValue={persona.address[1]}
						autoComplete="address-level2"
					/>
					<p className="font-mono text-meta text-gray-500">
						{t("account.profile.nameCardNote")}
					</p>
					<div className="flex flex-col gap-2 sm:flex-row">
						<Button type="submit">{t("account.profile.save")}</Button>
						<Button variant="secondary" onClick={() => setEditing(false)}>
							{t("account.profile.cancel")}
						</Button>
					</div>
				</form>
			) : (
				<Box>
					<dl>
						<Row label={t("account.profile.name")}>
							{persona.firstName} {persona.lastName}
						</Row>
						<Row label={t("account.profile.email")}>
							<ScopeMark label="Email change request">
								<span className="flex flex-col gap-1">
									<span>{persona.email}</span>
									<button
										type="button"
										onClick={() => setRequesting(true)}
										className="self-start font-mono text-meta underline"
									>
										{t("account.profile.requestEmail")}
									</button>
								</span>
							</ScopeMark>
						</Row>
						<Row label={t("account.profile.phone")}>{persona.phone}</Row>
						<Row label={t("account.profile.address")}>
							{persona.address.map((line) => (
								<span key={line} className="block">
									{line}
								</span>
							))}
						</Row>
					</dl>
				</Box>
			)}
			<Saved show={saved && !editing} />
			<ReviewNote>{t("account.profile.emailNote")}</ReviewNote>
			<RequestChangeModal
				open={requesting}
				onClose={() => setRequesting(false)}
				topic="email"
			/>
		</WireframeSection>
	);
}

function Password() {
	const [saved, setSaved] = useState(false);
	return (
		<WireframeSection label="Password" className="mb-12">
			<SectionHeading id="password">
				{t("account.profile.passwordHeading")}
			</SectionHeading>
			<form
				className="flex max-w-md flex-col gap-4"
				onSubmit={(e) => {
					e.preventDefault();
					setSaved(true);
				}}
			>
				<Field
					id="pw-current"
					type="password"
					label={t("account.profile.pwCurrent")}
					autoComplete="current-password"
				/>
				<Field
					id="pw-new"
					type="password"
					label={t("account.profile.pwNew")}
					hint={t("account.profile.pwHint")}
					autoComplete="new-password"
				/>
				<div>
					<Button type="submit">{t("account.profile.pwSave")}</Button>
				</div>
				<Saved show={saved} />
			</form>
		</WireframeSection>
	);
}

function CardRow({ card }: { card: SavedCard }) {
	return (
		<li className="flex flex-col gap-3 border-t border-gray-200 px-4 py-3 first:border-t-0 sm:flex-row sm:items-center sm:justify-between">
			<span className="flex flex-col gap-1">
				<span className="flex flex-wrap items-center gap-2 font-mono text-body">
					{card.brand} &bull;&bull;&bull;&bull; {card.last4}
					{card.isDefault && <Tag>{t("account.payment.default")}</Tag>}
					{card.expired && <Tag>{t("account.payment.expired")}</Tag>}
				</span>
				<span className="font-mono text-meta tabular-nums text-gray-500">
					{card.expired
						? t("account.payment.expiredOn")
						: t("account.payment.expires")}{" "}
					{card.expires}
				</span>
			</span>
			<span className="flex flex-wrap gap-2">
				{card.expired ? (
					<Button variant="secondary">{t("account.payment.update")}</Button>
				) : (
					!card.isDefault && (
						<Button variant="secondary">
							{t("account.payment.makeDefault")}
						</Button>
					)
				)}
				<Button variant="secondary">{t("account.payment.remove")}</Button>
			</span>
		</li>
	);
}

function Payment({ persona }: { persona: Persona }) {
	const m = persona.membership;
	const card = persona.cards.find((c) => c.isDefault && !c.expired);
	const cardText = card
		? `${card.brand} ${t("account.payment.ending")} ${card.last4}`
		: t("account.membership.noCard");

	return (
		<WireframeSection label="Billing and payment" className="mb-12">
			<SectionHeading id="payment">
				{t("account.payment.heading")}
			</SectionHeading>
			<p className="mb-4 max-w-prose font-mono text-meta text-gray-600">
				{t("account.payment.intro")}
			</p>
			<Box className="mb-4">
				<dl>
					<Row label={t("account.payment.billingAddress")}>
						{persona.address.map((line) => (
							<span key={line} className="block">
								{line}
							</span>
						))}
						<button
							type="button"
							className="mt-1 font-mono text-meta underline"
						>
							{t("account.profile.edit")}
						</button>
					</Row>
				</dl>
			</Box>
			<h3 className="mb-2 font-mono text-card font-medium">
				{t("account.payment.savedCards")}
			</h3>
			{persona.cards.length > 0 ? (
				<ul className="border border-gray-300">
					{persona.cards.map((c) => (
						<CardRow key={c.last4} card={c} />
					))}
				</ul>
			) : (
				<Box dashed>
					<p className="font-mono text-body">{t("account.payment.none")}</p>
				</Box>
			)}
			<Button variant="secondary" className="mt-3">
				{t("account.payment.add")}
			</Button>

			{(m || persona.recurringGift) && (
				<div className="mt-8">
					<ScopeMark label="Recurring payments">
						<h3 className="mb-2 font-mono text-card font-medium">
							{t("account.payment.recurringHeading")}
						</h3>
						<ul className="border border-gray-300">
							{m && m.status !== "lapsed" && (
								<li className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between">
									<span className="font-mono text-body">
										{tiers[m.tier].name} {t("account.payment.autoRenewal")}
									</span>
									<span className="font-mono text-meta text-gray-600">
										{m.autoRenew ? cardText : t("account.payment.autoRenewOff")}
									</span>
								</li>
							)}
							{persona.recurringGift && (
								<li className="flex flex-col gap-1 border-t border-gray-200 px-4 py-3 first:border-t-0 sm:flex-row sm:justify-between">
									<span className="font-mono text-body">
										{persona.recurringGift.frequency}{" "}
										{t("account.payment.gift")}{" "}
										{money(persona.recurringGift.amount)}
									</span>
									<span className="font-mono text-meta text-gray-600">
										{cardText} · {t("account.payment.next")}{" "}
										{persona.recurringGift.next}
									</span>
								</li>
							)}
						</ul>
						<p className="mt-2 font-mono text-meta text-gray-500">
							{t("account.payment.recurringHint")}
						</p>
					</ScopeMark>
				</div>
			)}
		</WireframeSection>
	);
}

function Preferences({ persona }: { persona: Persona }) {
	const [saved, setSaved] = useState(false);
	const member = isMember(persona);
	return (
		<WireframeSection label="Contact preferences" className="mb-12">
			<SectionHeading id="preferences">
				{t("account.prefs.heading")}
			</SectionHeading>
			<form
				className="flex flex-col"
				onSubmit={(e) => {
					e.preventDefault();
					setSaved(true);
				}}
			>
				<fieldset className="border border-gray-300 px-4 py-2">
					<legend className="px-1 font-mono text-meta font-medium">
						{t("account.prefs.email")}
					</legend>
					<Checkbox
						id="pref-news"
						label={t("account.prefs.news")}
						description={t("account.prefs.newsDesc")}
						defaultChecked
					/>
					{member && (
						<Checkbox
							id="pref-member"
							label={t("account.prefs.member")}
							description={t("account.prefs.memberDesc")}
							defaultChecked
						/>
					)}
					<Checkbox
						id="pref-events"
						label={t("account.prefs.events")}
						defaultChecked={member}
					/>
					<Checkbox id="pref-giving" label={t("account.prefs.giving")} />
				</fieldset>
				<fieldset className="mt-4 border border-gray-300 px-4 py-2">
					<legend className="px-1 font-mono text-meta font-medium">
						{t("account.prefs.post")}
					</legend>
					<Checkbox
						id="pref-post"
						label={t("account.prefs.postMail")}
						defaultChecked={member}
					/>
				</fieldset>
				<div className="mt-4">
					<ScopeMark label="SMS sign-up">
						<fieldset className="border border-gray-300 px-4 py-2">
							<legend className="px-1 font-mono text-meta font-medium">
								{t("account.prefs.sms")}
							</legend>
							<Checkbox
								id="pref-sms"
								label={t("account.prefs.smsLabel")}
								description={`${t("account.prefs.smsDesc")} ${persona.phone}`}
							/>
						</fieldset>
					</ScopeMark>
				</div>
				<div className="mt-4 flex flex-col gap-2">
					<div>
						<Button type="submit">{t("account.prefs.save")}</Button>
					</div>
					<Saved show={saved} />
				</div>
			</form>
		</WireframeSection>
	);
}

function Favourite() {
	const [fav, setFav] = useFavourite();
	return (
		<WireframeSection label="Favourite exhibit" className="mb-12">
			<SectionHeading id="favourite">{t("account.fav.heading")}</SectionHeading>
			<p className="mb-4 max-w-prose font-mono text-meta text-gray-600">
				{t("account.fav.intro")}
			</p>
			<fieldset>
				<legend className="sr-only">{t("account.fav.heading")}</legend>
				<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
					{exhibits.map((e) => {
						const selected = fav === e.key;
						return (
							<label
								key={e.key}
								className={`flex cursor-pointer flex-col border ${selected ? "border-2 border-gray-800" : "border-gray-300 hover:border-gray-500"}`}
							>
								<input
									type="radio"
									name="favourite"
									value={e.key}
									checked={selected}
									onChange={() => setFav(e.key)}
									className="sr-only"
								/>
								<ImagePlaceholder aspect="4/3" label={`[${e.name}]`} />
								<span className="flex items-center justify-between gap-2 px-3 py-2 font-mono text-meta">
									{e.name}
									{selected && <span aria-hidden="true">&#10003;</span>}
								</span>
							</label>
						);
					})}
				</div>
			</fieldset>
			<p className="mt-3 font-mono text-meta text-gray-500">
				{t("account.fav.hint")}
			</p>
		</WireframeSection>
	);
}

function Donations({ persona }: { persona: Persona }) {
	const total = persona.donations.reduce((s, d) => s + d.amount, 0);
	return (
		<WireframeSection label="Donation history" className="mb-12">
			<SectionHeading id="donations">
				{t("account.donations.heading")}
			</SectionHeading>
			{persona.donations.length > 0 ? (
				<>
					<p className="mb-4 font-mono text-meta text-gray-600">
						{t("account.donations.total")}{" "}
						<strong className="tabular-nums">{money(total)}</strong>.{" "}
						{t("account.donations.thanks")}
					</p>
					<div className="overflow-x-auto border border-gray-300">
						<table className="w-full min-w-[480px] border-collapse font-mono text-meta">
							<caption className="sr-only">
								{t("account.donations.heading")}
							</caption>
							<thead>
								<tr className="border-b border-gray-300 bg-gray-50 text-left">
									<th scope="col" className="px-4 py-2 font-medium">
										{t("account.donations.date")}
									</th>
									<th scope="col" className="px-4 py-2 font-medium">
										{t("account.donations.gift")}
									</th>
									<th scope="col" className="px-4 py-2 text-right font-medium">
										{t("account.donations.amount")}
									</th>
									<th scope="col" className="px-4 py-2 font-medium">
										{t("account.donations.receipt")}
									</th>
								</tr>
							</thead>
							<tbody>
								{persona.donations.map((d) => (
									<tr
										key={d.date + d.description}
										className="border-t border-gray-200"
									>
										<td className="px-4 py-2 tabular-nums">{d.date}</td>
										<td className="px-4 py-2">{d.description}</td>
										<td className="px-4 py-2 text-right tabular-nums">
											{money(d.amount)}
										</td>
										<td className="px-4 py-2">
											<span className="underline">
												{t("account.donations.download")}
											</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</>
			) : (
				<Box dashed>
					<p className="font-mono text-body">{t("account.donations.none")}</p>
				</Box>
			)}
			{persona.membership && (
				<p className="mt-3 font-mono text-meta text-gray-500">
					{t("account.donations.levels")} {tiers[persona.membership.tier].name},{" "}
					{persona.membership.memberSince}
					{persona.membership.status === "lapsed"
						? ` - ${persona.membership.validUntil}`
						: ` ${t("account.donations.toNow")}`}
				</p>
			)}
			<p className="mt-2 font-mono text-meta text-gray-500">
				{t("account.donations.older")}
			</p>
		</WireframeSection>
	);
}

function DonorContact({ persona }: { persona: Persona }) {
	const c = persona.donorContact;
	if (!c) return null;
	return (
		<WireframeSection label="Donor relations contact" className="mb-12">
			<SectionHeading id="contact">
				{t("account.donorContact.heading")}
			</SectionHeading>
			<Box>
				<p className="font-mono text-body font-medium">{c.name}</p>
				<p className="mt-1 font-mono text-meta underline">{c.email}</p>
				<p className="font-mono text-meta">{c.phone}</p>
			</Box>
		</WireframeSection>
	);
}

function ProfileContent() {
	const persona = usePersona();
	const jump = [
		{ label: t("account.profile.detailsHeading"), id: "details" },
		{ label: t("account.profile.passwordHeading"), id: "password" },
		{ label: t("account.payment.heading"), id: "payment" },
		{ label: t("account.prefs.heading"), id: "preferences" },
		{ label: t("account.fav.heading"), id: "favourite" },
		{ label: t("account.donations.heading"), id: "donations" },
		...(persona.donorContact
			? [{ label: t("account.donorContact.heading"), id: "contact" }]
			: []),
	];

	return (
		<ScopePage id="account-profile">
			<AccountShell active="profile">
				<PageHeader
					title={t("account.profile.title")}
					intro={t("account.profile.intro")}
				>
					<JumpToNav items={jump} className="mt-4" />
				</PageHeader>
				<Details key={`d-${persona.key}`} persona={persona} />
				<Password />
				<Payment persona={persona} />
				<Preferences key={`p-${persona.key}`} persona={persona} />
				<Favourite />
				<Donations persona={persona} />
				<DonorContact persona={persona} />
			</AccountShell>
		</ScopePage>
	);
}

export default function AccountProfilePage() {
	return (
		<Suspense>
			<ProfileContent />
		</Suspense>
	);
}
