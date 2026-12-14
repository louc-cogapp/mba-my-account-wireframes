"use client";

import Link from "next/link";
import { type ReactNode, useState } from "react";
import { t } from "@/lib/strings";
import { mainSite } from "./links";
import { Button } from "./ui";

/**
 * Shared pieces for the signed-out pages: sign up, sign in,
 * password reset and the account set-up holding page.
 */

/** Signed-out shell: logo bar with the way back, narrow content column. */
export function LoggedOutShell({
	children,
	checkout = false,
}: {
	children: ReactNode;
	checkout?: boolean;
}) {
	return (
		<div className="min-h-screen bg-white">
			<header className="border-b border-gray-300 bg-white">
				<div className="mx-auto flex h-16 max-w-[var(--container-lg)] items-center justify-between gap-3 px-4 sm:px-8">
					<Link href={mainSite("home")} className="flex items-center gap-2">
						<span
							aria-hidden="true"
							className="flex h-8 items-center border border-gray-500 px-2 font-mono text-label"
						>
							{t("account.shell.logo")}
						</span>
						<span className="sr-only">{t("auth.shell.homeLabel")}</span>
					</Link>
					<Link
						href={mainSite(checkout ? "cart" : "home")}
						className="font-mono text-meta text-gray-700 underline"
					>
						{checkout
							? t("auth.shell.backToCart")
							: t("account.shell.backLong")}
					</Link>
				</div>
			</header>
			{checkout && <CheckoutBar />}
			<main className="mx-auto max-w-[480px] px-4 py-8 sm:py-12">
				{children}
			</main>
		</div>
	);
}

/** Greyed-out stand-in for Ticketure's checkout, with the cart kept. */
function CheckoutBar() {
	return (
		<div className="border-b border-dashed border-gray-400 bg-gray-100">
			<div className="mx-auto flex max-w-[var(--container-lg)] flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
				<span className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
					{t("auth.checkout.steps")}
				</span>
				<span className="font-mono text-meta text-gray-600">
					{t("auth.checkout.cart")}
				</span>
			</div>
		</div>
	);
}

/**
 * Wireframe-only control to jump between steps and states of a flow.
 * Styled like the persona switcher so it reads as a review tool.
 */
export function StepControl<K extends string>({
	steps,
	current,
	onChange,
}: {
	steps: readonly { key: K; label: string }[];
	current: K;
	onChange: (key: K) => void;
}) {
	return (
		<div className="mb-8 border border-gray-300 bg-gray-100 p-3">
			<p className="mb-2 font-mono text-label uppercase tracking-[0.08em] text-gray-500">
				{t("auth.stepControl")}
			</p>
			<div className="flex flex-wrap gap-1.5">
				{steps.map((s, i) => (
					<button
						key={s.key}
						type="button"
						aria-pressed={s.key === current}
						onClick={() => onChange(s.key)}
						className={`border px-2 py-1 font-mono text-label ${s.key === current ? "border-gray-800 bg-gray-800 text-white" : "border-gray-400 bg-white hover:bg-gray-50"}`}
					>
						{i + 1}. {s.label}
					</button>
				))}
			</div>
		</div>
	);
}

export function AuthHeading({
	title,
	intro,
}: {
	title: string;
	intro?: ReactNode;
}) {
	return (
		<div className="mb-6">
			<h1 className="font-mono text-page font-semibold leading-[1.15] tracking-tight">
				{title}
			</h1>
			{intro && (
				<p className="mt-3 font-mono text-body leading-[1.7] text-gray-600">
					{intro}
				</p>
			)}
		</div>
	);
}

export function OrDivider() {
	return (
		<div className="my-6 flex items-center gap-3" aria-hidden="true">
			<span className="h-px flex-1 bg-gray-300" />
			<span className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
				{t("auth.or")}
			</span>
			<span className="h-px flex-1 bg-gray-300" />
		</div>
	);
}

export function SocialButtons({
	verb,
	onClick,
}: {
	verb: "signUp" | "signIn";
	onClick?: () => void;
}) {
	return (
		<div className="flex flex-col gap-2">
			<Button variant="secondary" onClick={onClick} className="w-full">
				{t(`auth.social.${verb}`)} Google
			</Button>
			<Button variant="secondary" onClick={onClick} className="w-full">
				{t(`auth.social.${verb}`)} Facebook
			</Button>
		</div>
	);
}

/** Password with show/hide and a visible rule. */
export function PasswordField({
	id,
	label,
	newPassword = false,
	error,
}: {
	id: string;
	label: string;
	newPassword?: boolean;
	error?: string;
}) {
	const [show, setShow] = useState(false);
	const describedBy = [
		newPassword ? `${id}-hint` : "",
		error ? `${id}-error` : "",
	]
		.filter(Boolean)
		.join(" ");
	return (
		<div className="flex flex-col gap-1">
			<label htmlFor={id} className="font-mono text-meta font-medium">
				{label}
			</label>
			{newPassword && (
				<span id={`${id}-hint`} className="font-mono text-label text-gray-500">
					{t("account.profile.pwHint")}
				</span>
			)}
			<div className="flex">
				<input
					id={id}
					type={show ? "text" : "password"}
					autoComplete={newPassword ? "new-password" : "current-password"}
					aria-describedby={describedBy || undefined}
					aria-invalid={error ? true : undefined}
					className={`min-w-0 flex-1 border px-3 py-2 font-mono text-body ${error ? "border-2 border-gray-900" : "border-gray-400"}`}
				/>
				<button
					type="button"
					onClick={() => setShow(!show)}
					aria-pressed={show}
					className="border border-l-0 border-gray-400 px-3 font-mono text-meta underline"
				>
					{show ? t("auth.hide") : t("auth.show")}
				</button>
			</div>
			{error && <FieldError id={`${id}-error`}>{error}</FieldError>}
		</div>
	);
}

export function FieldError({
	id,
	children,
}: {
	id: string;
	children: ReactNode;
}) {
	return (
		<p id={id} className="font-mono text-meta font-medium text-gray-900">
			<span aria-hidden="true">! </span>
			{children}
		</p>
	);
}

/** Message box for errors and limits, announced to screen readers. */
export function Alert({ children }: { children: ReactNode }) {
	return (
		<div
			role="alert"
			className="mb-6 border-2 border-gray-900 px-4 py-3 font-mono text-meta leading-[1.6]"
		>
			{children}
		</div>
	);
}

/** 6-digit code entry, one input so it works with autofill and paste. */
export function CodeField({ error }: { error?: string }) {
	return (
		<div className="flex flex-col gap-1">
			<label htmlFor="code" className="font-mono text-meta font-medium">
				{t("auth.code.label")}
			</label>
			<input
				id="code"
				inputMode="numeric"
				autoComplete="one-time-code"
				maxLength={6}
				placeholder="000000"
				aria-describedby={error ? "code-error" : undefined}
				aria-invalid={error ? true : undefined}
				className={`w-48 border px-3 py-2 font-mono text-section tracking-[0.3em] ${error ? "border-2 border-gray-900" : "border-gray-400"}`}
			/>
			{error && <FieldError id="code-error">{error}</FieldError>}
		</div>
	);
}

/** Visible reCAPTCHA notice (needed when the badge is hidden). */
export function RecaptchaNote() {
	return (
		<p className="mt-4 font-mono text-label leading-[1.5] text-gray-500">
			{t("auth.recaptcha")}
		</p>
	);
}

/** Honeypot field: hidden from people and assistive tech, visible to bots. */
export function Honeypot() {
	return (
		<div aria-hidden="true" className="hidden">
			<label htmlFor="website">Website</label>
			<input id="website" name="website" tabIndex={-1} autoComplete="off" />
		</div>
	);
}
