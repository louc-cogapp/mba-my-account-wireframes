"use client";

import Link from "next/link";
import { useState } from "react";
import { isMember, money, type Persona, visitTotal } from "@/lib/account";
import { t } from "@/lib/strings";
import { useAccountHref, usePersona } from "@/providers/AccountProvider";
import { mainSite } from "./links";
import { CardModal, PassActions } from "./MembershipBits";
import { ButtonLink, Modal, QrPlaceholder } from "./ui";

/**
 * The one thing each persona most needs, always in the header:
 * - active members: their membership card (sheet)
 * - lapsed members: renew (links out)
 * - ticket buyers with a booked visit: their tickets (sheet)
 * - everyone else: buy tickets (links out)
 */
type ActionKind = "card" | "renew" | "tickets" | "buy";

export function primaryActionFor(p: Persona): ActionKind {
	if (isMember(p)) return "card";
	if (p.membership?.status === "lapsed") return "renew";
	if (p.visits.some((v) => !v.past)) return "tickets";
	return "buy";
}

function TicketsSheet({
	persona,
	open,
	onClose,
}: {
	persona: Persona;
	open: boolean;
	onClose: () => void;
}) {
	const href = useAccountHref();
	const upcoming = persona.visits.filter((v) => !v.past);
	return (
		<Modal
			open={open}
			onClose={onClose}
			title={t("account.action.ticketsTitle")}
			fullScreenOnMobile
		>
			<div className="flex flex-col gap-8">
				{upcoming.map((v) => (
					<section key={v.orderNumber} className="flex flex-col gap-3">
						<div>
							<h3 className="font-mono text-card font-medium">{v.date}</h3>
							<p className="font-mono text-meta text-gray-500">{v.time}</p>
							<p className="mt-1 font-mono text-meta text-gray-600">
								{v.lines.map((l) => `${l.qty} x ${l.label}`).join(", ")}
							</p>
						</div>
						<div className="flex justify-center border border-gray-300 bg-gray-50 py-4">
							<QrPlaceholder size={200} />
						</div>
						<p className="font-mono text-meta text-gray-500">
							{t("account.card.brightness")}
						</p>
						<PassActions download />
						<Link
							href={href(`/account-orders#${v.orderNumber}`)}
							onClick={onClose}
							className="font-mono text-meta underline"
						>
							{t("account.action.orderDetails")} {v.orderNumber} ·{" "}
							{money(visitTotal(v))}
						</Link>
					</section>
				))}
			</div>
		</Modal>
	);
}

/**
 * Renders the persona's primary action as a button or link.
 * `block` makes it full width (mobile action bar).
 */
export default function PrimaryAction({ block = false }: { block?: boolean }) {
	const persona = usePersona();
	const href = useAccountHref();
	const [open, setOpen] = useState(false);
	const kind = primaryActionFor(persona);
	const next = persona.visits.find((v) => !v.past);
	const width = block ? "w-full" : "";

	if (kind === "renew" || kind === "buy") {
		return (
			<ButtonLink
				href={href(mainSite(kind === "renew" ? "renew" : "tickets"))}
				className={width}
				external
			>
				{t(`account.action.${kind}`)}
			</ButtonLink>
		);
	}

	return (
		<>
			<button
				type="button"
				onClick={() => setOpen(true)}
				aria-haspopup="dialog"
				className={`inline-flex items-center justify-center bg-gray-800 px-4 py-2.5 font-mono text-meta text-white hover:bg-gray-600 ${width}`}
			>
				{t(`account.action.${kind}`)}
			</button>
			{kind === "card" ? (
				<CardModal persona={persona} open={open} onClose={() => setOpen(false)}>
					{next && (
						<Link
							href={href(`/account-orders#${next.orderNumber}`)}
							onClick={() => setOpen(false)}
							className="mt-4 block font-mono text-meta underline"
						>
							{t("account.action.nextVisitTickets")} ({next.date})
						</Link>
					)}
				</CardModal>
			) : (
				<TicketsSheet
					persona={persona}
					open={open}
					onClose={() => setOpen(false)}
				/>
			)}
		</>
	);
}
