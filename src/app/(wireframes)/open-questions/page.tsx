"use client";

import { Container, SectionLabel } from "@/components/wireframe";
import { t } from "@/lib/strings";

interface Item {
	title: string;
	detail: string;
	refs?: string;
	/** Confirmed by MBA. */
	confirmed?: string;
}

/** Content for this page. Sources: Jira stories PDF, Mem/Dev requirements
 * spreadsheet, journey flowcharts, draft membership flow, conversations. */
const decisions: Item[] = [
	{
		title: "My Account is a microsite inside the website",
		detail:
			"A sticky logo bar with the Aquarium website link and Log out. Under it on mobile, one primary button that scrolls away: Show my card for members, My tickets for guests with a booked visit, Buy tickets otherwise, Renew for lapsed members. Two section nav options to compare: bottom tabs on mobile with a side nav on desktop, or a scrolling tab strip at every size.",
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
	},
	{
		title: "Members can't change their own email",
		detail:
			"Email is read-only, with a 'Request a change' message to Membership. Phone and address can be edited directly.",
		refs: "R-11A, R-11B",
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
			"Non-members see the case for membership. Members see a nudge to the next tier up. Ocean Advocate members see a nudge to give. Donors at Leadership Council level and above see no upsell.",
	},
	{
		title: "Fast followers are shown, marked post-MVP",
		detail:
			"Use the Scope toggle in the top bar to see which sections are MVP.",
	},
];

const inconsistencies: Item[] = [
	{
		title: "Verification: link or code",
		detail:
			"AC4 talks about 'requests for links'. The wireframes use a 6-digit code with the link as a fallback, because a link opened mid-checkout on a phone often lands in the email app's browser and loses the cart.",
		refs: "Account creation story AC4",
	},
	{
		title: "Email changes: self-service or approved?",
		detail:
			"The Jira profile story lets guests change email with a verification link and no staff review. R-11B says email changes need Membership approval. The journey flowchart shows self-service (Auth0 > Salesforce > Ticketure). Wireframes assume approval via a message.",
		refs: "Profile story AC4-5, R-11B, journey flowchart",
	},
	{
		title: "Which system sends the activation email",
		detail:
			"The journey flowchart says 'Salesforce/Craft? sends activation email'. The draft membership flow has Auth0 sending a set-password email.",
		refs: "Journey flowchart, draft membership flow",
	},
	{
		title: "Households and more than one membership",
		detail:
			"R-03 needs every adult in a household to log in and see the same information. R-02 needs more than one membership per account, but Ticketure supports one active membership. The Jira profile story leaves editing other household members out of scope, while R-11A lets members add children.",
		refs: "R-02, R-03, R-11A, Profile story",
	},
	{
		title: "Saved cards: MVP or fast follower",
		detail:
			"The Jira billing story is a full MVP story. R-23 calls saved card management an immediate critical fast follower. R-12 (auto-renew and recurring payment cards) is Required for Go Live on one tab and a possible fast follower on the '1027' tab.",
		refs: "Billing story, R-12, R-23",
	},
	{
		title: "How far back order history goes",
		detail:
			"Jira says 12 months for MVP. R-08 says up to 2 years for tax purposes.",
		refs: "Order history story, R-08",
	},
	{
		title: "Phase labels vs MVP column",
		detail:
			"R-05 (entitlement countdown) and R-29 (staff-built RSVP forms) are in later phases but marked 'Must-have for MVP'.",
		refs: "R-05, R-29",
	},
	{
		title: "Guest cards, guest passes or redemption codes",
		detail:
			"The Become a member page says 'transferable guest cards'. Jira says 'redemption codes' and 'guest passes'. One label is needed for members.",
		refs: "Redemption code story, Become a member page",
	},
];

const questions: Item[] = [
	{
		title: "Custom sign-up forms or Auth0's hosted page?",
		detail:
			"The wireframes assume custom forms on the site. Auth0 Universal Login limits layout, the mid-checkout return and the order-confirmation version.",
	},
	{
		title: "Does Salesforce need address and phone at sign-up?",
		detail:
			"The story lists them as sign-up fields. The wireframes make them optional to keep sign-up short. Confirm whether Salesforce matching needs them.",
		refs: "Account creation story",
	},
	{
		title: "Members whose account was created for them",
		detail:
			"If a member who never set a password tries to sign up, the wireframes send a 'Set my password' email rather than 'You already have an account'.",
		refs: "Draft membership flow, AC2",
	},
	{
		title: "Can Ticketure keep the cart across sign-in?",
		detail:
			"Sign-up and sign-in mid-checkout assume the cart survives and people return to it (AC1, R-04).",
	},
	{
		title: "Reservations vs RSVPs",
		detail:
			"What separates a member event reservation (R-28, MVP) from a donor event RSVP (R-09, fast follower)? Wireframes treat member events as ticket reservations and donor events as RSVP forms.",
	},
	{
		title: "What can a secondary cardholder manage?",
		detail:
			"Wireframes assume the secondary cardholder sees everything but can't change auto-renew or payment details.",
	},
	{
		title: "Can non-member donors attend member events?",
		detail:
			"Wireframes assume Leadership Council donors are eligible for all member and donor events (R-25).",
	},
	{
		title: "Linking an existing membership",
		detail:
			"How does a member whose membership sits under another email connect it to their login?",
	},
	{
		title: "Logging in before Salesforce has the record",
		detail:
			"The draft membership flow shows a holding message when the Salesforce record doesn't exist yet. That state needs copy and a design.",
		refs: "Draft membership flow",
	},
	{
		title: "Returning people to where they were after login",
		detail:
			"R-04: after logging in to reserve an event, people should land back on the event, not on the My Account overview.",
		refs: "R-04",
	},
	{
		title: "Passwords or one-time codes",
		detail:
			"If MBA chooses one-time email codes, there are no passwords: sign-up, password reset and the set-password invite go away, and existing members are given logins just in time on first sign-in. See Sign in > One-time code and blueprint journey 6B.",
	},
	{
		title: "My account theme list",
		detail:
			"Four themes for now (Into the Deep, Jellies, Kelp Forest, Sea otters). Confirm whether the list comes from the CMS taxonomy. Visual changes per theme are for the design phase.",
	},
	{
		title: "Board and volunteer ticket allowances",
		detail:
			"Volunteer allowances come from the Ticketing requirements (Alumni 12, Limited 18, Regular 36, VAP 6, resetting each January; Teen Conservation Leaders by program dates). Board members get 36. Still to confirm: whether the board allowance also resets each January, whether unused tickets roll over, whether volunteers see member events, and how booking for a group works: each code covers one ticket, so can several codes go into one Ticketure order, can people share several at once, or could logged-in board members and volunteers book against their allowance at checkout without codes?",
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
