"use client";

import Link from "next/link";
import { useState } from "react";
import {
	Alert,
	AuthHeading,
	LoggedOutShell,
	PasswordField,
	RecaptchaNote,
	StepControl,
} from "@/components/account/auth";
import { Button, ButtonLink, Field, ReviewNote } from "@/components/account/ui";
import { WireframeSection } from "@/components/wireframe";
import { t } from "@/lib/strings";
import { ScopePage } from "@/providers/ScopeProvider";

type Step = "request" | "sent" | "new-password" | "expired" | "done";

export default function PasswordResetPage() {
	const steps: { key: Step; label: string }[] = [
		{ key: "request", label: t("reset.step.request") },
		{ key: "sent", label: t("reset.step.sent") },
		{ key: "new-password", label: t("reset.step.newPassword") },
		{ key: "expired", label: t("reset.step.expired") },
		{ key: "done", label: t("reset.step.done") },
	];
	const [step, setStep] = useState<Step>("request");

	return (
		<ScopePage id="password-reset">
			<LoggedOutShell>
				<StepControl steps={steps} current={step} onChange={setStep} />

				{step === "request" && (
					<WireframeSection label="Request reset">
						<AuthHeading title={t("reset.title")} intro={t("reset.intro")} />
						<form
							className="flex flex-col gap-4"
							onSubmit={(e) => {
								e.preventDefault();
								setStep("sent");
							}}
						>
							<Field
								id="reset-email"
								type="email"
								label={t("account.profile.email")}
								autoComplete="email"
							/>
							<Button type="submit" className="w-full">
								{t("reset.send")}
							</Button>
						</form>
						<RecaptchaNote />
						<p className="mt-6 font-mono text-meta">
							<Link href="/sign-in" className="underline">
								{t("reset.backToSignIn")}
							</Link>
						</p>
					</WireframeSection>
				)}

				{step === "sent" && (
					<WireframeSection label="Reset email sent">
						<AuthHeading
							title={t("signUp.check.title")}
							intro={t("reset.sent")}
						/>
						<p className="font-mono text-meta">
							{t("signUp.check.noEmail")}{" "}
							<button type="button" className="underline">
								{t("signUp.check.resend")}
							</button>
						</p>
						<ReviewNote>{t("reset.sentNote")}</ReviewNote>
					</WireframeSection>
				)}

				{(step === "new-password" || step === "expired") && (
					<WireframeSection label="Set new password">
						{step === "expired" ? (
							<>
								<AuthHeading title={t("reset.expiredTitle")} />
								<Alert>{t("reset.expired")}</Alert>
								<Button onClick={() => setStep("request")}>
									{t("reset.sendNew")}
								</Button>
							</>
						) : (
							<>
								<AuthHeading
									title={t("reset.newTitle")}
									intro={t("reset.newIntro")}
								/>
								<form
									className="flex flex-col gap-4"
									onSubmit={(e) => {
										e.preventDefault();
										setStep("done");
									}}
								>
									<PasswordField
										id="reset-new"
										label={t("account.profile.pwNew")}
										newPassword
									/>
									<Button type="submit" className="w-full">
										{t("reset.save")}
									</Button>
								</form>
							</>
						)}
					</WireframeSection>
				)}

				{step === "done" && (
					<WireframeSection label="Password changed">
						<AuthHeading
							title={t("reset.doneTitle")}
							intro={t("reset.doneIntro")}
						/>
						<ButtonLink href="/account-home" className="w-full">
							{t("signUp.done.goToAccount")}
						</ButtonLink>
					</WireframeSection>
				)}
			</LoggedOutShell>
		</ScopePage>
	);
}
