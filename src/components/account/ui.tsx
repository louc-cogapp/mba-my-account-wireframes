"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef } from "react";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { CodeStatus } from "@/lib/account";
import { t } from "@/lib/strings";
import { useNotes } from "@/providers/NotesProvider";

// ── Buttons ──────────────────────────────────────────────────────────

const base =
	"inline-flex items-center justify-center px-4 py-2.5 text-center font-mono text-meta transition-colors";
const styles = {
	primary: `${base} bg-gray-800 text-white hover:bg-gray-600`,
	secondary: `${base} border border-gray-500 bg-white text-gray-900 hover:bg-gray-50`,
	quiet: "font-mono text-meta text-gray-700 underline hover:text-gray-900",
};

type Variant = keyof typeof styles;

export function Button({
	children,
	variant = "primary",
	onClick,
	className = "",
	type = "button",
}: {
	children: ReactNode;
	variant?: Variant;
	onClick?: () => void;
	className?: string;
	type?: "button" | "submit";
}) {
	return (
		<button
			type={type}
			onClick={onClick}
			className={`${styles[variant]} ${className}`}
		>
			{children}
		</button>
	);
}

/** Link styled as a button. External links get an "opens main site" cue. */
export function ButtonLink({
	children,
	href,
	variant = "primary",
	className = "",
	external = false,
}: {
	children: ReactNode;
	href: string;
	variant?: Variant;
	className?: string;
	external?: boolean;
}) {
	return (
		<Link href={href} className={`${styles[variant]} ${className}`}>
			{children}
			{external && <span className="ml-1.5 text-gray-400">&#8599;</span>}
		</Link>
	);
}

// ── Layout pieces ────────────────────────────────────────────────────

export function PageHeader({
	title,
	intro,
	children,
}: {
	title: string;
	intro?: string;
	children?: ReactNode;
}) {
	return (
		<header className="mb-8">
			<h1 className="font-mono text-page font-semibold leading-[1.15] tracking-tight">
				{title}
			</h1>
			{intro && (
				<p className="mt-3 max-w-prose font-mono text-body leading-[1.7] text-gray-600">
					{intro}
				</p>
			)}
			{children}
		</header>
	);
}

export function SectionHeading({
	id,
	children,
	action,
}: {
	id?: string;
	children: ReactNode;
	action?: ReactNode;
}) {
	return (
		<div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
			<h2
				id={id}
				className="scroll-mt-24 font-mono text-section font-medium tracking-tight"
			>
				{children}
			</h2>
			{action}
		</div>
	);
}

export function Box({
	children,
	className = "",
	dashed = false,
}: {
	children: ReactNode;
	className?: string;
	dashed?: boolean;
}) {
	return (
		<div
			className={`border ${dashed ? "border-dashed border-gray-400" : "border-gray-300"} p-4 sm:p-5 ${className}`}
		>
			{children}
		</div>
	);
}

/** Label / value row for definition-style summaries. */
export function Row({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-0.5 border-t border-gray-200 py-3 first:border-t-0 sm:flex-row sm:gap-6">
			<dt className="font-mono text-meta text-gray-500 sm:w-48 sm:shrink-0">
				{label}
			</dt>
			<dd className="font-mono text-body">{children}</dd>
		</div>
	);
}

export function Tag({ children }: { children: ReactNode }) {
	return (
		<span className="inline-block border border-gray-400 bg-gray-100 px-1.5 py-0.5 font-mono text-label uppercase tracking-[0.08em]">
			{children}
		</span>
	);
}

export function CodeStatusTag({ status }: { status: CodeStatus }) {
	const style =
		status === "available"
			? "border-gray-800 bg-gray-800 text-white"
			: "border-gray-400 bg-white text-gray-500";
	return (
		<span
			className={`inline-block border px-1.5 py-0.5 font-mono text-label uppercase tracking-[0.08em] ${style}`}
		>
			{t(`account.code.${status}`)}
		</span>
	);
}

/** Note that explains a wireframe assumption. Shown with the Notes toggle. */
export function ReviewNote({ children }: { children: ReactNode }) {
	const { showNotes } = useNotes();
	if (!showNotes) return null;
	return (
		<p className="mt-3 border-l-2 border-amber-400 bg-amber-50 px-3 py-2 font-mono text-label leading-[1.5] text-amber-800">
			<span className="font-semibold uppercase tracking-[0.08em]">
				{t("account.reviewNote")}
			</span>{" "}
			{children}
		</p>
	);
}

/** Fake QR code: grey square with a label. */
export function QrPlaceholder({ size = 128 }: { size?: number }) {
	return (
		<div
			role="img"
			aria-label={t("account.qrAlt")}
			className="flex items-center justify-center border-2 border-gray-800 bg-white"
			style={{ width: size, height: size }}
		>
			<span className="font-mono text-label text-gray-500">[QR]</span>
		</div>
	);
}

// ── Form fields ──────────────────────────────────────────────────────

export function Field({
	id,
	label,
	defaultValue,
	type = "text",
	hint,
	autoComplete,
	error,
	readOnly,
}: {
	id: string;
	label: string;
	defaultValue?: string;
	type?: string;
	hint?: string;
	autoComplete?: string;
	error?: string;
	readOnly?: boolean;
}) {
	const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""]
		.filter(Boolean)
		.join(" ");
	return (
		<div className="flex flex-col gap-1">
			<label htmlFor={id} className="font-mono text-meta font-medium">
				{label}
			</label>
			{hint && (
				<span id={`${id}-hint`} className="font-mono text-label text-gray-500">
					{hint}
				</span>
			)}
			<input
				id={id}
				type={type}
				defaultValue={defaultValue}
				autoComplete={autoComplete}
				readOnly={readOnly}
				aria-describedby={describedBy || undefined}
				aria-invalid={error ? true : undefined}
				className={`border px-3 py-2 font-mono text-body ${error ? "border-2 border-gray-900" : "border-gray-400"} ${readOnly ? "bg-gray-100" : ""}`}
			/>
			{error && (
				<p id={`${id}-error`} className="font-mono text-meta font-medium">
					<span aria-hidden="true">! </span>
					{error}
				</p>
			)}
		</div>
	);
}

export function Checkbox({
	id,
	label,
	description,
	defaultChecked,
}: {
	id: string;
	label: string;
	description?: string;
	defaultChecked?: boolean;
}) {
	return (
		<div className="flex gap-3 py-2">
			<input
				id={id}
				type="checkbox"
				defaultChecked={defaultChecked}
				className="mt-1 h-4 w-4 shrink-0 accent-gray-800"
			/>
			<label htmlFor={id} className="flex flex-col">
				<span className="font-mono text-body">{label}</span>
				{description && (
					<span className="font-mono text-meta text-gray-500">
						{description}
					</span>
				)}
			</label>
		</div>
	);
}

/** Simple on/off switch built on a button with aria-pressed. */
export function Toggle({
	label,
	on,
	onChange,
	disabled = false,
}: {
	label: string;
	on: boolean;
	onChange: (on: boolean) => void;
	disabled?: boolean;
}) {
	return (
		<button
			type="button"
			aria-pressed={on}
			disabled={disabled}
			onClick={() => onChange(!on)}
			className="flex items-center gap-3 disabled:opacity-50"
		>
			<span
				aria-hidden="true"
				className={`flex h-6 w-11 items-center border-2 border-gray-800 p-0.5 ${on ? "justify-end bg-gray-800" : "justify-start bg-white"}`}
			>
				<span className={`h-4 w-4 ${on ? "bg-white" : "bg-gray-800"}`} />
			</span>
			<span className="font-mono text-body">
				{label}: <strong>{on ? t("account.on") : t("account.off")}</strong>
			</span>
		</button>
	);
}

// ── Modal ────────────────────────────────────────────────────────────

export function Modal({
	open,
	onClose,
	title,
	children,
	fullScreenOnMobile = false,
}: {
	open: boolean;
	onClose: () => void;
	title: string;
	children: ReactNode;
	fullScreenOnMobile?: boolean;
}) {
	const ref = useRef<HTMLDivElement>(null);
	useClickOutside(ref, onClose, open);

	useEffect(() => {
		if (open) ref.current?.querySelector<HTMLElement>("button")?.focus();
	}, [open]);

	if (!open) return null;

	return (
		<div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 sm:items-center">
			<div
				ref={ref}
				role="dialog"
				aria-modal="true"
				aria-labelledby="modal-title"
				className={`w-full overflow-y-auto bg-white sm:max-w-lg sm:border sm:border-gray-400 ${
					fullScreenOnMobile ? "h-full sm:h-auto" : "max-h-[90vh]"
				}`}
			>
				<div className="flex items-center justify-between border-b border-gray-300 px-5 py-3">
					<h2 id="modal-title" className="font-mono text-card font-medium">
						{title}
					</h2>
					<button
						type="button"
						onClick={onClose}
						className="font-mono text-meta underline"
					>
						{t("account.close")}
					</button>
				</div>
				<div className="p-5">{children}</div>
			</div>
		</div>
	);
}
