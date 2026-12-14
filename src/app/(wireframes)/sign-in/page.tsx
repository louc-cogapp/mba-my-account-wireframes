"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import {
	Alert,
	AuthHeading,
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
	{ key: "standard", label: "From the header" },
	{ key: "checkout", label: "Mid-checkout" },
] as const;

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
	const [step, setStep] = useState<Step>("form");

	function signIn() {
		if (checkout) setStep("back-to-checkout");
		else router.push("/account-home");
	}

	return (
		<LoggedOutShell checkout={checkout}>
			<StepControl steps={steps} current={step} onChange={setStep} />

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
			<Flow key={entry} checkout={entry === "checkout"} />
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
