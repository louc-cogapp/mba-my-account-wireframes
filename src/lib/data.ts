/**
 * Central wireframe data layer.
 *
 * All wireframe metadata lives here: the page registry, review statuses,
 * and navigation structure. The index, top bar, footer, and scope system
 * all derive from this file.
 *
 * To add a new wireframe:
 * 1. Add an entry to `pages` below
 * 2. Add scope entries to `scope.ts`
 * 3. Create `app/(wireframes)/<id>/page.tsx`
 */

// ── Review status ────────────────────────────────────────────────────

export type ReviewStatus = "wip" | "review" | "with-client" | "approved";

export const STATUS_LABELS: Record<ReviewStatus, string> = {
	wip: "WIP",
	review: "Review",
	"with-client": "With client",
	approved: "Approved",
};

export const STATUS_STYLES: Record<ReviewStatus, string> = {
	wip: "border-gray-300 text-gray-400",
	review: "border-amber-400 text-amber-600",
	"with-client": "border-blue-400 text-blue-600",
	approved: "border-green-400 text-green-600",
};

// ── Page registry ────────────────────────────────────────────────────

export interface WireframePage {
	id: string;
	title: string;
	description: string;
	status: ReviewStatus;
}

export const pages: WireframePage[] = [
	{
		id: "account-overview",
		title: "My Account: Overview",
		description:
			"Logged-in landing page: greeting by membership type, next visit, card shortcut, quick actions and nudges",
		status: "wip",
	},
	{
		id: "account-membership",
		title: "My Account: Membership",
		description:
			"Membership cards, status, household, guest passes and auto-renew. Sells membership to non-members",
		status: "wip",
	},
	{
		id: "account-orders",
		title: "My Account: Orders",
		description:
			"Upcoming visits with tickets, then every purchase in one history: tickets, membership and gifts",
		status: "wip",
	},
	{
		id: "account-events",
		title: "My Account: Events",
		description:
			"Member and donor events: reservations, upcoming events by eligibility, RSVPs, past events",
		status: "wip",
	},
	{
		id: "account-profile",
		title: "My Account: Profile",
		description:
			"Personal details, password, billing and saved cards, contact preferences, My account theme",
		status: "wip",
	},
	{
		id: "sign-up",
		title: "Signed out: Sign up",
		description:
			"Account creation from the header, mid-checkout and the order confirmation page, with verification, errors and limits",
		status: "wip",
	},
	{
		id: "sign-in",
		title: "Signed out: Sign in",
		description:
			"Sign in with email or Google/Facebook, including mid-checkout with the guest option",
		status: "wip",
	},
	{
		id: "password-reset",
		title: "Signed out: Password reset",
		description: "Request, check email, choose a new password, expired link",
		status: "wip",
	},
	{
		id: "setting-up-account",
		title: "Signed out: Account being set up",
		description:
			"Holding page when someone signs in before Salesforce has their record",
		status: "wip",
	},
	{
		id: "sign-up-emails",
		title: "Signed out: Account emails",
		description:
			"New account code, already have an account, member who never set a password, password reset",
		status: "wip",
	},
	{
		id: "open-questions",
		title: "Assumptions, decisions and open questions",
		description:
			"Decisions taken for these wireframes, and inconsistencies between the requirements sources",
		status: "wip",
	},
	{
		id: "feature-status",
		title: "Feature Status",
		description:
			"Cross-page MVP / post-MVP feature inventory derived from scope annotations",
		status: "wip",
	},
	{
		id: "sitemap",
		title: "Site Map",
		description:
			"Information architecture, page hierarchy and navigation structure",
		status: "wip",
	},
	{
		// Utility page: reachable via footer (auto-derived from `pages`),
		// intentionally omitted from the top-bar `navigation` tree below.
		id: "accessibility-statement",
		title: "Accessibility Statement",
		description:
			"Conformance level, features in place, known gaps, and feedback contact",
		status: "wip",
	},
];

// ── Navigation tree ──────────────────────────────────────────────────

export interface NavNode {
	label: string;
	href: string;
	children?: NavNode[];
}

export const navigation: NavNode[] = [
	{ label: "Home", href: "/" },
	{
		label: "My Account",
		href: "",
		children: [
			{ label: "Overview", href: "/account-overview" },
			{ label: "Membership", href: "/account-membership" },
			{ label: "Orders", href: "/account-orders" },
			{ label: "Events", href: "/account-events" },
			{ label: "Profile", href: "/account-profile" },
		],
	},
	{
		label: "Signed out",
		href: "",
		children: [
			{ label: "Sign up", href: "/sign-up" },
			{ label: "Sign in", href: "/sign-in" },
			{ label: "Password reset", href: "/password-reset" },
			{ label: "Account being set up", href: "/setting-up-account" },
			{ label: "Account emails", href: "/sign-up-emails" },
		],
	},
	{ label: "Open questions", href: "/open-questions" },
	{ label: "Feature Status", href: "/feature-status" },
	{ label: "Site Map", href: "/sitemap" },
];

// ── Footer link groups ───────────────────────────────────────────────

export interface FooterGroup {
	heading: string;
	links: { label: string; href: string }[];
}

export const footerGroups: FooterGroup[] = [
	{
		heading: "Pages",
		links: pages.map((p) => ({ label: p.title, href: `/${p.id}` })),
	},
];
