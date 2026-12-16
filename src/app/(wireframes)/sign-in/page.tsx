"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense } from "react";
import {
	Alert,
	AuthHeading,
	CodeField,
	LoggedOutShell,
	OrDivider,
	PasswordField,
	RecaptchaNote,
	SocialButtons,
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
import { usePageSteps } from "@/providers/StepProvider";

const ENTRY_POINTS = [
	{ key: "standard", label: "From the header" },
	{ key: "checkout", label: "Mid-checkout" },
	{ key: "otp", label: "One-time code" },
] as const;

type OtpStep = "email" | "code" | "code-wrong" | "code-expired" | "too-many";

/** Alternative if MBA chooses passwordless sign-in (blueprint journey 6B). */
function OtpFlow() {
	const router = useRouter();
	const steps: { key: OtpStep; label: string }[] = [
		{ key: "email", label: t("otp.step.email") },
		{ key: "code", label: t("otp.step.code") },
		{ key: "code-wrong", label: t("otp.step.wrong") },
		{ key: "code-expired", label: t("otp.step.expired") },
		{ key: "too-many", label: t("otp.step.tooMany") },
	];
	const [step, setStep] = usePageSteps(steps);

	if (step === "email") {
		return (
			<LoggedOutShell checkout={false}>
				<WireframeSection label="One-time code: email">
					<AuthHeading title={t("signIn.title")} intro={t("otp.email.intro")} />
					<ScopeMark label="Social sign-in">
						<SocialButtons
							verb="signIn"
							onClick={() => router.push("/account-overview")}
						/>
					</ScopeMark>
					<OrDivider />
					<form
						className="flex flex-col gap-4"
						onSubmit={(e) => {
							e.preventDefault();
							setStep("code");
						}}
					>
						<Field
							id="otp-email"
							type="email"
							label={t("account.profile.email")}
							autoComplete="email"
						/>
						<Button type="submit" className="w-full">
							{t("otp.email.submit")}
						</Button>
					</form>
					<RecaptchaNote />
					<p className="mt-6 border-t border-gray-200 pt-4 font-mono text-meta text-gray-600">
						{t("otp.email.firstTime")}
					</p>
					<ReviewNote>{t("otp.email.note")}</ReviewNote>
				</WireframeSection>
			</LoggedOutShell>
		);
	}

	const locked = step === "too-many";
	return (
		<LoggedOutShell checkout={false}>
			<WireframeSection label="One-time code: enter code">
				<AuthHeading title={t("otp.code.title")} intro={t("otp.code.intro")} />
				{step === "code-expired" && <Alert>{t("otp.code.expired")}</Alert>}
				{locked && <Alert>{t("otp.code.tooMany")}</Alert>}
				{!locked && (
					<form
						className="flex flex-col gap-4"
						onSubmit={(e) => {
							e.preventDefault();
							router.push("/account-overview");
						}}
					>
						<CodeField
							error={step === "code-wrong" ? t("otp.code.wrong") : undefined}
						/>
						<Checkbox
							id="otp-remember"
							label={t("otp.code.remember")}
							description={t("otp.code.rememberHint")}
							defaultChecked
						/>
						<Button type="submit" className="w-full">
							{t("signIn.submit")}
						</Button>
					</form>
				)}
				<div className="mt-6 flex flex-col gap-2 border-t border-gray-200 pt-4">
					<p className="font-mono text-meta">
						{t("otp.code.noEmail")}{" "}
						<button
							type="button"
							className="underline"
							onClick={() => setStep("code")}
						>
							{t("otp.code.resend")}
						</button>
					</p>
					<p className="font-mono text-meta">
						<button
							type="button"
							className="underline"
							onClick={() => setStep("email")}
						>
							{t("otp.code.changeEmail")}
						</button>
					</p>
				</div>
				<ReviewNote>{t("otp.code.note")}</ReviewNote>
			</WireframeSection>
		</LoggedOutShell>
	);
}

type Step = "form" | "wrong" | "locked" | "back-to-checkout";

function Flow({ checkout }: { checkout: boolean }) {
	const router = useRouter();
	const steps: { key: Step; label: string }[] = [
		{ key: "form", label: t("signIn.step.form") },
		{ key: "wrong", label: t("signIn.step.wrong") },
		{ key: "locked", label: t("signIn.step.locked") },
		...(checkout
			? [{ key: "back-to-checkout" as const, label: t("signIn.step.back") }]
			: []),
	];
	const [step, setStep] = usePageSteps(steps);

	function signIn() {
		if (checkout) setStep("back-to-checkout");
		else router.push("/account-overview");
	}

	return (
		<LoggedOutShell checkout={checkout}>
			{step === "back-to-checkout" ? (
				<WireframeSection label="Return to checkout">
					<AuthHeading
						title={t("signIn.back.title")}
						intro={t("signIn.back.intro")}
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
					<ReviewNote>{t("signIn.back.note")}</ReviewNote>
				</WireframeSection>
			) : (
				<WireframeSection label="Sign-in form">
					<AuthHeading
						title={t("signIn.title")}
						intro={checkout ? t("signIn.introCheckout") : t("signIn.intro")}
					/>
					{step === "wrong" && <Alert>{t("signIn.wrong")}</Alert>}
					{step === "locked" && (
						<Alert>
							{t("signIn.locked")}{" "}
							<Link href="/password-reset" className="underline">
								{t("signIn.resetLink")}
							</Link>
						</Alert>
					)}

					<ScopeMark label="Social sign-in">
						<SocialButtons verb="signIn" onClick={signIn} />
					</ScopeMark>
					<OrDivider />

					<form
						className="flex flex-col gap-4"
						onSubmit={(e) => {
							e.preventDefault();
							signIn();
						}}
					>
						<Field
							id="si-email"
							type="email"
							label={t("account.profile.email")}
							autoComplete="email"
						/>
						<PasswordField id="si-password" label={t("signUp.form.password")} />
						<Link
							href="/password-reset"
							className="self-start font-mono text-meta underline"
						>
							{t("signIn.forgot")}
						</Link>
						<Button type="submit" className="w-full">
							{t("signIn.submit")}
						</Button>
					</form>
					<RecaptchaNote />

					<div className="mt-6 flex flex-col gap-2 border-t border-gray-200 pt-4">
						<p className="font-mono text-meta">
							{t("signIn.new")}{" "}
							<Link
								href={checkout ? "/sign-up?variation=checkout" : "/sign-up"}
								className="underline"
							>
								{t("signIn.create")}
							</Link>
						</p>
						{checkout && (
							<p className="font-mono text-meta">
								<Link href={mainSite("checkout")} className="underline">
									{t("signUp.choose.guest")}
								</Link>
							</p>
						)}
					</div>
					<ReviewNote>{t("signIn.note")}</ReviewNote>
				</WireframeSection>
			)}
		</LoggedOutShell>
	);
}

function SignInContent() {
	const entry = usePageVariations(ENTRY_POINTS);
	return (
		<ScopePage id="sign-in">
			{entry === "otp" ? <OtpFlow /> : <Flow checkout={entry === "checkout"} />}
		</ScopePage>
	);
}

export default function SignInPage() {
	return (
		<Suspense>
			<SignInContent />
		</Suspense>
	);
}
