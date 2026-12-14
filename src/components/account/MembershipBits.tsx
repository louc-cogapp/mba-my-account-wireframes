"use client";

import { type ReactNode, useState } from "react";
import { type Persona, tiers } from "@/lib/account";
import { t } from "@/lib/strings";
import { Button, Modal, QrPlaceholder } from "./ui";

/** Wallet / print / save buttons, matching the purchase confirmation pages. */
export function PassActions({ download = false }: { download?: boolean }) {
	return (
		<div className="grid grid-cols-2 gap-2">
			<Button variant="secondary">{t("account.pass.apple")}</Button>
			<Button variant="secondary">{t("account.pass.google")}</Button>
			<Button variant="secondary">{t("account.pass.print")}</Button>
			<Button variant="secondary">
				{download ? t("account.pass.download") : t("account.pass.save")}
			</Button>
		</div>
	);
}

/** Digital membership card for one adult cardholder. */
export function MembershipCard({
	persona,
	holder,
	large = false,
}: {
	persona: Persona;
	holder: string;
	large?: boolean;
}) {
	const m = persona.membership;
	if (!m) return null;
	const inactive = m.status === "lapsed";

	return (
		<div
			className={`flex flex-col border-2 ${inactive ? "border-dashed border-gray-400 text-gray-500" : "border-gray-800"}`}
		>
			<div className="flex items-center justify-between border-b border-gray-300 bg-gray-100 px-4 py-2">
				<span className="font-mono text-label uppercase tracking-[0.08em]">
					{t("account.card.brand")}
				</span>
				<span className="font-mono text-label uppercase tracking-[0.08em]">
					{t("account.card.member")}
				</span>
			</div>
			<div className="flex h-16 items-center justify-center bg-gray-200">
				<span className="font-mono text-label text-gray-500">
					{t("account.card.artwork")}
				</span>
			</div>
			<div className="flex flex-col gap-3 p-4">
				<dl className="grid grid-cols-2 gap-x-4 gap-y-2">
					<div className="col-span-2">
						<dt className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{t("account.card.name")}
						</dt>
						<dd className="font-mono text-body font-medium">{holder}</dd>
					</div>
					<div>
						<dt className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{t("account.card.level")}
						</dt>
						<dd className="font-mono text-meta">{tiers[m.tier].name}</dd>
					</div>
					<div>
						<dt className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{t("account.card.number")}
						</dt>
						<dd className="font-mono text-meta tabular-nums">
							{m.memberNumber}
						</dd>
					</div>
					<div className="col-span-2">
						<dt className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{inactive
								? t("account.card.ended")
								: t("account.card.validUntil")}
						</dt>
						<dd className="font-mono text-meta">{m.validUntil}</dd>
					</div>
				</dl>
				<div className="flex justify-center py-2">
					{inactive ? (
						<div className="flex h-32 w-32 items-center justify-center border border-dashed border-gray-400 p-2 text-center">
							<span className="font-mono text-label">
								{t("account.card.inactive")}
							</span>
						</div>
					) : (
						<QrPlaceholder size={large ? 200 : 128} />
					)}
				</div>
			</div>
		</div>
	);
}

/** Full-screen card for scanning at the gate. */
export function CardModal({
	persona,
	open,
	onClose,
	children,
}: {
	persona: Persona;
	open: boolean;
	onClose: () => void;
	children?: ReactNode;
}) {
	const m = persona.membership;
	const holders =
		m?.household.filter(
			(h) =>
				h.role === "Primary cardholder" || h.role === "Secondary cardholder",
		) ?? [];
	const mine = `${persona.firstName} ${persona.lastName}`;
	const [holder, setHolder] = useState(mine);

	if (!m) return null;

	return (
		<Modal
			open={open}
			onClose={onClose}
			title={t("account.card.modalTitle")}
			fullScreenOnMobile
		>
			{holders.length > 1 && (
				<fieldset className="mb-4">
					<legend className="mb-2 font-mono text-meta text-gray-500">
						{t("account.card.whichCard")}
					</legend>
					<div className="flex flex-wrap gap-2">
						{holders.map((h) => (
							<button
								key={h.name}
								type="button"
								aria-pressed={holder === h.name}
								onClick={() => setHolder(h.name)}
								className={`border px-3 py-1.5 font-mono text-meta ${holder === h.name ? "border-gray-800 bg-gray-800 text-white" : "border-gray-400"}`}
							>
								{h.name}
							</button>
						))}
					</div>
				</fieldset>
			)}
			<MembershipCard persona={persona} holder={holder} large />
			<p className="mt-3 font-mono text-meta text-gray-500">
				{t("account.card.brightness")}
			</p>
			<div className="mt-4">
				<PassActions />
			</div>
			{children}
		</Modal>
	);
}

/**
 * Message form for changes members can't make themselves
 * (email address, second adult name, other household changes).
 */
export function RequestChangeModal({
	open,
	onClose,
	topic,
}: {
	open: boolean;
	onClose: () => void;
	topic: "email" | "household" | "other";
}) {
	const [sent, setSent] = useState(false);

	function close() {
		setSent(false);
		onClose();
	}

	return (
		<Modal open={open} onClose={close} title={t("account.request.title")}>
			{sent ? (
				<div className="flex flex-col gap-4">
					<p className="font-mono text-body">{t("account.request.sent")}</p>
					<Button onClick={close}>{t("account.close")}</Button>
				</div>
			) : (
				<form
					className="flex flex-col gap-4"
					onSubmit={(e) => {
						e.preventDefault();
						setSent(true);
					}}
				>
					<p className="font-mono text-meta text-gray-600">
						{t("account.request.intro")}
					</p>
					<div className="flex flex-col gap-1">
						<label
							htmlFor="request-topic"
							className="font-mono text-meta font-medium"
						>
							{t("account.request.topicLabel")}
						</label>
						<select
							id="request-topic"
							defaultValue={topic}
							className="border border-gray-400 px-3 py-2 font-mono text-body"
						>
							<option value="email">{t("account.request.topicEmail")}</option>
							<option value="household">
								{t("account.request.topicHousehold")}
							</option>
							<option value="other">{t("account.request.topicOther")}</option>
						</select>
					</div>
					<div className="flex flex-col gap-1">
						<label
							htmlFor="request-detail"
							className="font-mono text-meta font-medium"
						>
							{t("account.request.detailLabel")}
						</label>
						<textarea
							id="request-detail"
							rows={4}
							className="border border-gray-400 px-3 py-2 font-mono text-body"
						/>
					</div>
					<Button type="submit">{t("account.request.send")}</Button>
					<p className="font-mono text-label text-gray-500">
						{t("account.request.phone")}
					</p>
				</form>
			)}
		</Modal>
	);
}
