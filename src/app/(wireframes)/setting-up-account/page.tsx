"use client";

import Link from "next/link";
import { AuthHeading, LoggedOutShell } from "@/components/account/auth";
import { mainSite } from "@/components/account/links";
import { Box, Button, ReviewNote } from "@/components/account/ui";
import { WireframeSection } from "@/components/wireframe";
import { t } from "@/lib/strings";
import { ScopePage } from "@/providers/ScopeProvider";

/**
 * Holding page: signed in, but Salesforce doesn't have the record yet
 * (draft membership flow). Signed in, so it keeps the way out to the site.
 */
export default function AccountSettingUpPage() {
	return (
		<ScopePage id="setting-up-account">
			<LoggedOutShell>
				<WireframeSection label="Holding message">
					<AuthHeading title={t("pending.title")} intro={t("pending.intro")} />
					<Box className="mb-6 flex flex-col gap-2">
						<p className="font-mono text-meta font-medium">
							{t("pending.meanwhile")}
						</p>
						<ul className="list-disc pl-5 font-mono text-meta leading-[1.7] text-gray-600">
							<li>{t("pending.item1")}</li>
							<li>{t("pending.item2")}</li>
						</ul>
					</Box>
					<div className="flex flex-col gap-2 sm:flex-row">
						<Button>{t("pending.retry")}</Button>
						<Link
							href={mainSite("home")}
							className="inline-flex items-center justify-center border border-gray-500 px-4 py-2.5 font-mono text-meta hover:bg-gray-50"
						>
							{t("account.shell.backLong")}
						</Link>
					</div>
					<p className="mt-6 font-mono text-meta text-gray-500">
						{t("pending.help")}
					</p>
					<ReviewNote>{t("pending.note")}</ReviewNote>
				</WireframeSection>
			</LoggedOutShell>
		</ScopePage>
	);
}
