"use client";

import { ReviewNote } from "@/components/account/ui";
import {
	Container,
	SectionLabel,
	WireframeSection,
} from "@/components/wireframe";
import { t } from "@/lib/strings";
import { ScopePage } from "@/providers/ScopeProvider";

/**
 * The account emails. AC2: the screen after sign-up is the same whether or
 * not the email is known; only the email differs, so accounts can't be
 * discovered by trying addresses.
 */

interface Email {
	key: string;
	when: string;
	subject: string;
	body: string[];
	code?: boolean;
	primary: string;
	secondary?: string;
	note?: string;
}

const EMAILS: Email[] = [
	{
		key: "new",
		when: "email.new.when",
		subject: "email.new.subject",
		body: ["email.new.body1", "email.new.body2"],
		code: true,
		primary: "email.new.primary",
		note: "email.new.note",
	},
	{
		key: "exists",
		when: "email.exists.when",
		subject: "email.exists.subject",
		body: ["email.exists.body1", "email.exists.body2"],
		primary: "email.exists.primary",
		secondary: "email.exists.secondary",
	},
	{
		key: "not-activated",
		when: "email.notActivated.when",
		subject: "email.notActivated.subject",
		body: ["email.notActivated.body1", "email.notActivated.body2"],
		primary: "email.notActivated.primary",
		note: "email.notActivated.note",
	},
	{
		key: "reset",
		when: "email.reset.when",
		subject: "email.reset.subject",
		body: ["email.reset.body1", "email.reset.body2"],
		primary: "email.reset.primary",
	},
];

function EmailMock({ email }: { email: Email }) {
	return (
		<WireframeSection label={t(email.when)} className="flex flex-col">
			<p className="mb-2 font-mono text-label uppercase tracking-[0.08em] text-gray-500">
				{t(email.when)}
			</p>
			<div className="flex flex-1 flex-col border border-gray-400">
				<dl className="border-b border-gray-300 bg-gray-50 px-4 py-3 font-mono text-meta">
					<div className="flex gap-2">
						<dt className="text-gray-500">{t("email.from")}</dt>
						<dd>Monterey Bay Aquarium</dd>
					</div>
					<div className="flex gap-2">
						<dt className="text-gray-500">{t("email.subjectLabel")}</dt>
						<dd className="font-medium">{t(email.subject)}</dd>
					</div>
				</dl>
				<div className="flex flex-1 flex-col gap-4 p-4">
					<div className="flex h-10 items-center justify-center bg-gray-200 font-mono text-label text-gray-500">
						[{t("account.shell.logo")}]
					</div>
					<p className="font-mono text-body">{t("email.hi")}</p>
					{email.body.map((b) => (
						<p
							key={b}
							className="font-mono text-meta leading-[1.7] text-gray-700"
						>
							{t(b)}
						</p>
					))}
					{email.code && (
						<p className="self-start border-2 border-gray-800 px-4 py-2 font-mono text-section tracking-[0.3em]">
							482 913
						</p>
					)}
					<span className="block bg-gray-800 px-4 py-2.5 text-center font-mono text-meta text-white">
						{t(email.primary)}
					</span>
					{email.secondary && (
						<span className="block border border-gray-500 px-4 py-2.5 text-center font-mono text-meta">
							{t(email.secondary)}
						</span>
					)}
					<p className="mt-auto font-mono text-label leading-[1.5] text-gray-500">
						{t("email.footer")}
					</p>
				</div>
			</div>
			{email.note && <ReviewNote>{t(email.note)}</ReviewNote>}
		</WireframeSection>
	);
}

export default function SignUpEmailsPage() {
	return (
		<ScopePage id="sign-up-emails">
			<div className="bg-white">
				<Container size="xl" className="py-12">
					<SectionLabel>{t("email.label")}</SectionLabel>
					<h1 className="mt-2 font-mono text-page font-semibold leading-[1.15] tracking-tight">
						{t("email.heading")}
					</h1>
					<p className="mt-4 max-w-prose font-mono text-body text-gray-600">
						{t("email.intro")}
					</p>
					<div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
						{EMAILS.map((e) => (
							<EmailMock key={e.key} email={e} />
						))}
					</div>
				</Container>
			</div>
		</ScopePage>
	);
}
