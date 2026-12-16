"use client";

import { Container, SectionLabel } from "@/components/wireframe";
import { t } from "@/lib/strings";

interface Item {
	title: string;
	detail: string;
	refs?: string;
	/** Confirmed by MBA. */
	confirmed?: string;
	/** Short label, e.g. "Tradeoff". */
	tag?: string;
}

/** Content for this page. Sources: Jira stories PDF, Mem/Dev requirements
 * spreadsheet, journey flowcharts, draft membership flow, conversations. */
const decisions: Item[] = [
	{
		title: "My Account is a microsite inside the website",
		detail:
			"A sticky logo bar with the Aquarium website link and Log out. Under it on mobile, one primary button that scrolls away: Show my card for members, My tickets for guests with a booked visit, Buy tickets otherwise, Renew for lapsed members. Section nav is a scrolling tab strip under the header at every size (the bottom tabs option was dropped on 16 Dec).",
	},
	{
		title: "Anyone can create an account and log in",
		detail:
			"Not just members: ticket buyers, donors, board members, volunteers and other affiliates can all create an account. The persona switcher shows ten test accounts.",
		refs: "R-24, Order history story",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Orders holds every purchase",
		detail:
			"One Orders section: upcoming visits with tickets first, then a single purchase history of tickets, membership payments and gifts, filtered by type. There is no separate Visits section.",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Members request email changes",
		detail:
			"Email is read-only in Profile, with a 'Request a change' message to Membership. Phone and address can be edited directly. This replaces the self-service email change in the Jira profile story (AC4-5) and the journey flowchart.",
		refs: "R-11B",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Auth0 sends the activation email",
		detail:
			"Auth0 is the source of truth for authentication (logins, verification, sign-in). It only holds the email address and name. Everything else about the person lives in Salesforce.",
		refs: "Draft membership flow",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Sign-up matches existing contacts first",
		detail:
			"Auth0, Salesforce and Ticketure look for a matching contact. If one is found, the new login is matched to it, so past orders appear. If not, a new contact is created. This settles the difference between the integrations plan (always create a new contact) and the Jira story (match an existing record).",
		refs: "Account creation story AC2, integrations plan",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Ticketure is the source of truth for its own data",
		detail:
			"Under the current agreed plan, Ticketure owns all the data it holds, such as orders, tickets and payments. My Account shows it, but doesn't keep its own copy. To be confirmed: whether Ticketure will hold the Salesforce contact ID.",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Sign-up and sign-in use Auth0 Universal Login",
		detail:
			"The sign-up and sign-in wireframes show the content and states. The final layout is limited by what Universal Login can be styled to do.",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title:
			"Members whose account was created for them sign in with a one-time code",
		detail:
			"No set-password invite. They enter their email, get a one-time code (OTP) and are in. See Sign in > One-time code and blueprint journey 6B.",
		refs: "Draft membership flow, AC2",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "The cart is saved across sign-in",
		detail:
			"MBA is building a custom commerce integration with the cart hosted on the Aquarium website, so signing up or in mid-checkout keeps the cart.",
		refs: "R-04, Account creation story AC1",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Donors can attend all member events",
		detail:
			"Non-member donors, including Leadership Council, are eligible for every member event as well as donor events.",
		refs: "R-25",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Codes for all pass types",
		detail:
			"Member guest passes, donor comps, board and volunteer complimentary tickets are all codes. With the custom commerce integration, several codes can be used in one order.",
		confirmed: "Confirmed by MBA, 16 Dec 2026",
	},
	{
		title: "Email verification uses a link",
		detail:
			"Following the Jira account creation story, sign-up sends a verification link, not a code. Tradeoff: a link opened mid-checkout on a phone can land in the email app's browser. The saved cart on the website reduces the risk.",
		refs: "Account creation story AC4",
		tag: "Tradeoff",
	},
	{
		title: "Saved card management is MVP",
		detail:
			"Following the Jira billing story. 'Saved card management' means: see saved cards (brand, last 4 digits and expiry only), set a default card, remove a card, add a card from My Account or save one at checkout, and see expired cards marked so they can't be used. Card numbers are never stored in Salesforce or the website. Tradeoff: R-23 had this as a fast follower.",
		refs: "Billing story, R-12, R-23",
		tag: "Tradeoff",
	},
	{
		title: "Order history: 12 months at launch",
		detail:
			"MVP shows 12 months, as in Jira. Up to 2 years (R-08, for tax receipts) is the ideal future state.",
		refs: "Order history story, R-08",
		tag: "Tradeoff",
	},
	{
		title: "Address and phone are optional at sign-up",
		detail:
			"The aim is to keep them optional so sign-up stays short, unless Salesforce matching turns out to need them.",
		refs: "Account creation story",
	},
	{
		title: "My account theme maps to Salesforce",
		detail:
			"A new idea, not MVP: a crossover of animals, ecosystems and exhibits (four to start). The theme someone picks should map to Salesforce somehow, for example as an interest, so it can be tracked for people who set it.",
	},
	{
		title: "Upgrade and renew link out",
		detail:
			"Upgrade and renew buttons open the membership pages on the main site, as the membership card story says.",
		refs: "Membership card story",
	},
	{
		title: "Upsell rules",
		detail:
			"Logged-in non-members get a light touch: one line on Overview and a calm Membership tab. Members see a nudge to the next tier up. Ocean Advocate members see a nudge to give. Donors, board members and volunteers see no upsell.",
	},
	{
		title: "Fast followers are shown, marked post-MVP",
		detail:
			"Use the Scope toggle in the top bar to see which sections are MVP.",
	},
];

const inconsistencies: Item[] = [
	{
		title: "Households and more than one membership",
		detail:
			"R-03 needs every adult in a household to log in and see the same information. R-02 needs more than one membership per account, but Ticketure supports one active membership. The Jira profile story leaves editing other household members out of scope, while R-11A lets members add children.",
		refs: "R-02, R-03, R-11A, Profile story",
	},
	{
		title: "Phase labels vs MVP column",
		detail:
			"R-05 (entitlement countdown) and R-29 (staff-built RSVP forms) are in later phases but marked 'Must-have for MVP'.",
		refs: "R-05, R-29",
	},
];

const questions: Item[] = [
	{
		title: "Reservations vs RSVPs",
		detail:
			"What separates a member event reservation (R-28, MVP) from a donor event RSVP (R-09, fast follower)? Wireframes treat member events as ticket reservations and donor events as RSVP forms.",
	},
	{
		title: "What can a secondary cardholder manage?",
		detail:
			"Jira's membership card story treats primary and secondary cardholders the same: both see the membership summary, household, benefits, renew or upgrade actions, and a card each. Jira doesn't say who controls auto-renew or payment. Editing other household members is out of scope for everyone. Wireframes assume the secondary cardholder sees everything but can't change auto-renew or payment details.",
		refs: "Membership card story, Profile story",
	},
	{
		title: "Can a member whose membership sits under another email connect it?",
		detail:
			"For example, a membership bought under a work email. Unknown how this would work. A nice to have, not MVP.",
	},
	{
		title: "Logging in before Salesforce has the record",
		detail:
			"The draft membership flow shows a holding message when the Salesforce record doesn't exist yet. That state needs copy and a design. Orders and payments come from Ticketure, the source of truth for its own data. To be confirmed: whether Ticketure will hold the Salesforce contact ID.",
		refs: "Draft membership flow",
	},
	{
		title: "Returning people to where they were after login",
		detail:
			"R-04: after logging in to reserve an event, people should land back on the event, not on the My Account overview.",
		refs: "R-04",
	},
	{
		title: "Passwords or one-time codes for everyone",
		detail:
			"Members whose account was created for them will use a one-time code. If MBA chooses codes for everyone, there are no passwords: sign-up, password reset and the set-password emails go away. See Sign in > One-time code and blueprint journey 6B.",
	},
	{
		title: "Board allowance details",
		detail:
			"Board members get 36 complimentary tickets a year. Still to confirm: whether the board allowance resets each January like volunteers', whether unused tickets roll over, and whether volunteers see member events.",
		refs: "R-24, Ticketing PDF",
	},
];

function List({ items }: { items: Item[] }) {
	return (
		<ol className="flex list-none flex-col gap-3 p-0">
			{items.map((item, i) => (
				<li key={item.title} className="border border-gray-300 p-4 sm:p-5">
					<p className="font-mono text-card font-medium">
						<span className="mr-2 text-gray-400 tabular-nums">{i + 1}.</span>
						{item.title}
					</p>
					<p className="mt-2 font-mono text-meta leading-[1.6] text-gray-700">
						{item.detail}
					</p>
					{item.tag && (
						<p className="mt-2">
							<span className="border border-gray-400 bg-gray-100 px-1.5 py-0.5 font-mono text-label uppercase tracking-[0.08em]">
								{item.tag}
							</span>
						</p>
					)}
					{item.confirmed && (
						<p className="mt-2 font-mono text-meta font-medium">
							&#10003; {item.confirmed}
						</p>
					)}
					{item.refs && (
						<p className="mt-2 font-mono text-label uppercase tracking-[0.08em] text-gray-500">
							{item.refs}
						</p>
					)}
				</li>
			))}
		</ol>
	);
}

export default function OpenQuestionsPage() {
	return (
		<div className="bg-white">
			<Container size="md" className="py-12">
				<SectionLabel>{t("questions.label")}</SectionLabel>
				<h1 className="mt-2 font-mono text-page font-semibold leading-[1.15] tracking-tight">
					{t("questions.heading")}
				</h1>
				<p className="mt-4 font-mono text-body text-gray-600">
					{t("questions.intro")}
				</p>

				<h2 className="mt-12 mb-4 font-mono text-section font-medium">
					{t("questions.decisions")}
				</h2>
				<List items={decisions} />

				<h2 className="mt-12 mb-4 font-mono text-section font-medium">
					{t("questions.inconsistencies")}
				</h2>
				<List items={inconsistencies} />

				<h2 className="mt-12 mb-4 font-mono text-section font-medium">
					{t("questions.open")}
				</h2>
				<List items={questions} />
			</Container>
		</div>
	);
}
