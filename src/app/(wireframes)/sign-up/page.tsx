"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import {
	Alert,
	AuthHeading,
	CodeField,
	Honeypot,
	LoggedOutShell,
	OrDivider,
	PasswordField,
	RecaptchaNote,
	SocialButtons,
	StepControl,
} from "@/components/account/auth";
import { mainSite } from "@/components/account/links";
import {
	Box,
	Button,
	ButtonLink,
	Checkbox,
	Field,
	ReviewNote,
} from "@/components/account/ui";
import {
	ScopeMark,
	usePageVariations,
	WireframeSection,
} from "@/components/wireframe";
import { t } from "@/lib/strings";
import { ScopePage } from "@/providers/ScopeProvider";

const ENTRY_POINTS = [
	{ key: "header", label: "From the header" },
	{ key: "checkout", label: "Mid-checkout" },
	{ key: "confirmation", label: "Order confirmation" },
] as const;

type Entry = (typeof ENTRY_POINTS)[number]["key"];

type Step =
	| "choose"
	| "form"
	| "form-errors"
	| "challenge"
	| "check"
	| "wrong-code"
	| "rate-limited"
	| "details"
	| "done";

function stepsFor(entry: Entry): { key: Step; label: string }[] {
	const all: { key: Step; label: string }[] = [
		{ key: "choose", label: t("signUp.step.choose") },
		{ key: "form", label: t("signUp.step.form") },
		{ key: "form-errors", label: t("signUp.step.formErrors") },
		{ key: "challenge", label: t("signUp.step.challenge") },
		{ key: "check", label: t("signUp.step.check") },
		{ key: "wrong-code", label: t("signUp.step.wrongCode") },
		{ key: "rate-limited", label: t("signUp.step.rateLimited") },
		{ key: "details", label: t("signUp.step.details") },
		{ key: "done", label: t("signUp.step.done") },
	];
	return all.filter((s) => {
		if (s.key === "choose") return entry === "checkout";
		if (s.key === "details") return entry !== "confirmation";
		return true;
	});
}

// ── Step: guest or account (checkout only) ──────────────────────────

function Choose({ go }: { go: (s: Step) => void }) {
	return (
		<WireframeSection label="Checkout choice">
			<AuthHeading
				title={t("signUp.choose.title")}
				intro={t("signUp.choose.intro")}
			/>
			<div className="flex flex-col gap-3">
				<Box className="flex flex-col gap-3">
					<p className="font-mono text-card font-medium">
						{t("signUp.choose.createTitle")}
					</p>
					<ul className="list-disc pl-5 font-mono text-meta leading-[1.7] text-gray-600">
						<li>{t("signUp.choose.benefit1")}</li>
						<li>{t("signUp.choose.benefit2")}</li>
						<li>{t("signUp.choose.benefit3")}</li>
					</ul>
					<Button onClick={() => go("form")}>
						{t("signUp.choose.create")}
					</Button>
				</Box>
				<Box className="flex flex-col gap-3">
					<p className="font-mono text-card font-medium">
						{t("signUp.choose.signInTitle")}
					</p>
					<ButtonLink href="/sign-in?variation=checkout" variant="secondary">
						{t("signUp.choose.signIn")}
					</ButtonLink>
				</Box>
				<Box dashed className="flex flex-col gap-3">
					<p className="font-mono text-card font-medium">
						{t("signUp.choose.guestTitle")}
					</p>
					<p className="font-mono text-meta text-gray-600">
						{t("signUp.choose.guestBody")}
					</p>
					<ButtonLink href={mainSite("checkout")} variant="secondary">
						{t("signUp.choose.guest")}
					</ButtonLink>
				</Box>
			</div>
		</WireframeSection>
	);
}

// ── Step: the form ──────────────────────────────────────────────────

function SignUpForm({
	entry,
	errors,
	challenge,
	go,
}: {
	entry: Entry;
	errors: boolean;
	challenge: boolean;
	go: (s: Step) => void;
}) {
	const fromOrder = entry === "confirmation";

	return (
		<WireframeSection label="Sign-up form">
			<AuthHeading
				title={fromOrder ? t("signUp.form.titleOrder") : t("signUp.form.title")}
				intro={fromOrder ? t("signUp.form.introOrder") : t("signUp.form.intro")}
			/>

			{errors && <Alert>{t("signUp.form.errorSummary")}</Alert>}

			{!fromOrder && (
				<>
					<ScopeMark label="Social sign-up">
						<SocialButtons verb="signUp" onClick={() => go("details")} />
					</ScopeMark>
					<OrDivider />
				</>
			)}

			<form
				noValidate
				className="flex flex-col gap-4"
				onSubmit={(e) => {
					e.preventDefault();
					go("check");
				}}
			>
				<p className="font-mono text-label text-gray-500">
					{t("signUp.form.required")}
				</p>
				{fromOrder ? (
					<Box className="flex flex-col gap-1 bg-gray-50">
						<span className="font-mono text-meta text-gray-500">
							{t("signUp.form.fromOrder")}
						</span>
						<span className="font-mono text-body">Sam Rivera</span>
						<span className="font-mono text-body">sam.rivera@example.com</span>
						<span className="font-mono text-meta text-gray-500">
							212 Lighthouse Ave, Pacific Grove, CA 93950
						</span>
					</Box>
				) : (
					<>
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<Field
								id="su-first"
								label={`${t("account.profile.first")} *`}
								autoComplete="given-name"
								error={errors ? t("signUp.form.errFirst") : undefined}
							/>
							<Field
								id="su-last"
								label={`${t("account.profile.last")} *`}
								autoComplete="family-name"
							/>
						</div>
						<Field
							id="su-email"
							type="email"
							label={`${t("account.profile.email")} *`}
							hint={t("signUp.form.emailHint")}
							autoComplete="email"
							error={errors ? t("signUp.form.errEmail") : undefined}
						/>
					</>
				)}
				<PasswordField
					id="su-password"
					label={`${t("signUp.form.password")} *`}
					newPassword
					error={errors ? t("signUp.form.errPassword") : undefined}
				/>

				{!fromOrder && (
					<ScopeMark label="Optional details">
						<fieldset className="flex flex-col gap-4 border border-gray-300 p-4">
							<legend className="px-1 font-mono text-meta font-medium">
								{t("signUp.form.optionalLegend")}
							</legend>
							<p className="-mt-2 font-mono text-label text-gray-500">
								{t("signUp.form.optionalHint")}
							</p>
							<Field
								id="su-phone"
								type="tel"
								label={t("account.profile.phone")}
								autoComplete="tel"
							/>
							<Field
								id="su-address"
								label={t("account.profile.address")}
								autoComplete="address-line1"
							/>
							<Field
								id="su-city"
								label={t("account.profile.cityZip")}
								autoComplete="address-level2"
							/>
						</fieldset>
					</ScopeMark>
				)}

				<Checkbox id="su-news" label={t("signUp.form.news")} />
				<Honeypot />

				{challenge && (
					<ScopeMark label="reCAPTCHA challenge">
						<fieldset className="flex flex-col gap-2 border border-dashed border-gray-500 p-4">
							<legend className="font-mono text-meta font-medium">
								{t("signUp.challenge.title")}
							</legend>
							<div className="flex h-20 items-center justify-center bg-gray-100 font-mono text-label text-gray-500">
								[reCAPTCHA challenge]
							</div>
						</fieldset>
					</ScopeMark>
				)}

				<Button type="submit" className="w-full">
					{t("signUp.form.submit")}
				</Button>
				<p className="font-mono text-label leading-[1.5] text-gray-500">
					{t("signUp.form.terms")}
				</p>
			</form>

			<RecaptchaNote />
			<p className="mt-6 font-mono text-meta">
				{t("signUp.form.haveAccount")}{" "}
				<Link
					href={
						entry === "checkout" ? "/sign-in?variation=checkout" : "/sign-in"
					}
					className="underline"
				>
					{t("signUp.form.signIn")}
				</Link>
			</p>
		</WireframeSection>
	);
}

// ── Step: check your email ──────────────────────────────────────────

function CheckEmail({
	wrong,
	limited,
	go,
}: {
	wrong: boolean;
	limited: boolean;
	go: (s: Step) => void;
}) {
	return (
		<WireframeSection label="Verify email">
			<AuthHeading
				title={t("signUp.check.title")}
				intro={
					<>
						{t("signUp.check.intro1")} <strong>sam.rivera@example.com</strong>.{" "}
						{t("signUp.check.intro2")}
					</>
				}
			/>
			{limited && <Alert>{t("signUp.check.limited")}</Alert>}
			<form
				className="flex flex-col gap-4"
				onSubmit={(e) => {
					e.preventDefault();
					go("done");
				}}
			>
				<CodeField error={wrong ? t("signUp.check.wrong") : undefined} />
				<div>
					<Button type="submit">{t("signUp.check.verify")}</Button>
				</div>
			</form>
			<p className="mt-4 font-mono text-meta text-gray-600">
				{t("signUp.check.linkAlt")}
			</p>
			<div className="mt-6 flex flex-col gap-2 border-t border-gray-200 pt-4">
				<ScopeMark label="Resend limit">
					{limited ? (
						<p className="font-mono text-meta text-gray-500">
							{t("signUp.check.resendDisabled")}
						</p>
					) : (
						<p className="font-mono text-meta">
							{t("signUp.check.noEmail")}{" "}
							<button type="button" className="underline">
								{t("signUp.check.resend")}
							</button>{" "}
							<span className="text-gray-500">
								{t("signUp.check.resendWait")}
							</span>
						</p>
					)}
				</ScopeMark>
				<p className="font-mono text-meta">
					<button
						type="button"
						onClick={() => go("form")}
						className="underline"
					>
						{t("signUp.check.wrongEmail")}
					</button>
				</p>
			</div>
			<ReviewNote>{t("signUp.check.note")}</ReviewNote>
		</WireframeSection>
	);
}

// ── Step: a few more details (after Google / Facebook) ──────────────

function MoreDetails({ go }: { go: (s: Step) => void }) {
	return (
		<WireframeSection label="Social follow-up">
			<AuthHeading
				title={t("signUp.details.title")}
				intro={t("signUp.details.intro")}
			/>
			<form
				className="flex flex-col gap-4"
				onSubmit={(e) => {
					e.preventDefault();
					go("done");
				}}
			>
				<Box className="flex flex-col gap-1 bg-gray-50">
					<span className="font-mono text-meta text-gray-500">
						{t("signUp.details.fromGoogle")}
					</span>
					<span className="font-mono text-body">Sam Rivera</span>
					<span className="font-mono text-body">sam.rivera@example.com</span>
				</Box>
				<Field
					id="sd-phone"
					type="tel"
					label={t("account.profile.phone")}
					autoComplete="tel"
				/>
				<Field
					id="sd-address"
					label={t("account.profile.address")}
					autoComplete="address-line1"
				/>
				<Field
					id="sd-city"
					label={t("account.profile.cityZip")}
					autoComplete="address-level2"
				/>
				<Checkbox id="sd-news" label={t("signUp.form.news")} />
				<div className="flex flex-col gap-2 sm:flex-row">
					<Button type="submit">{t("signUp.details.save")}</Button>
					<Button variant="secondary" onClick={() => go("done")}>
						{t("signUp.details.skip")}
					</Button>
				</div>
				<p className="font-mono text-label leading-[1.5] text-gray-500">
					{t("signUp.form.terms")}
				</p>
			</form>
		</WireframeSection>
	);
}

// ── Step: done ──────────────────────────────────────────────────────

function Done({ entry }: { entry: Entry }) {
	return (
		<WireframeSection label="Account ready">
			{entry === "checkout" ? (
				<>
					<AuthHeading
						title={t("signUp.done.checkoutTitle")}
						intro={t("signUp.done.checkoutIntro")}
					/>
					<Box className="mb-4 flex flex-col gap-1">
						<span className="font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{t("signUp.done.cart")}
						</span>
						<span className="font-mono text-body">
							{t("auth.checkout.cartLong")}
						</span>
					</Box>
					<ButtonLink href={mainSite("checkout")} className="w-full" external>
						{t("signUp.done.continue")}
					</ButtonLink>
					<ReviewNote>{t("signUp.done.checkoutNote")}</ReviewNote>
				</>
			) : entry === "confirmation" ? (
				<>
					<AuthHeading
						title={t("signUp.done.orderTitle")}
						intro={t("signUp.done.orderIntro")}
					/>
					<ButtonLink
						href="/account-orders?persona=non-member#history"
						className="w-full"
					>
						{t("signUp.done.viewOrder")}
					</ButtonLink>
				</>
			) : (
				<>
					<AuthHeading
						title={t("signUp.done.title")}
						intro={t("signUp.done.intro")}
					/>
					<ButtonLink
						href="/account-home?persona=non-member"
						className="w-full"
					>
						{t("signUp.done.goToAccount")}
					</ButtonLink>
					<p className="mt-4 font-mono text-meta">
						<Link href={mainSite("tickets")} className="underline">
							{t("account.home.buyTickets")} &#8599;
						</Link>
					</p>
				</>
			)}
		</WireframeSection>
	);
}

// ── Page ────────────────────────────────────────────────────────────

function Flow({ entry }: { entry: Entry }) {
	const steps = stepsFor(entry);
	const [step, setStep] = useState<Step>(steps[0].key);

	function go(s: Step) {
		setStep(s);
		window.scrollTo({ top: 0 });
	}

	return (
		<LoggedOutShell checkout={entry === "checkout"}>
			<StepControl steps={steps} current={step} onChange={go} />
			{step === "choose" && <Choose go={go} />}
			{(step === "form" || step === "form-errors" || step === "challenge") && (
				<SignUpForm
					entry={entry}
					errors={step === "form-errors"}
					challenge={step === "challenge"}
					go={go}
				/>
			)}
			{(step === "check" ||
				step === "wrong-code" ||
				step === "rate-limited") && (
				<CheckEmail
					wrong={step === "wrong-code"}
					limited={step === "rate-limited"}
					go={go}
				/>
			)}
			{step === "details" && <MoreDetails go={go} />}
			{step === "done" && <Done entry={entry} />}
		</LoggedOutShell>
	);
}

function SignUpContent() {
	const entry = usePageVariations(ENTRY_POINTS) as Entry;
	return (
		<ScopePage id="sign-up">
			<Flow key={entry} entry={entry} />
		</ScopePage>
	);
}

export default function SignUpPage() {
	return (
		<Suspense>
			<SignUpContent />
		</Suspense>
	);
}
