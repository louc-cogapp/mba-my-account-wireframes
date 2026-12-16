/**
 * Centralised scope annotations for wireframe sections and components.
 *
 * Each entry maps a "pageId/label" key to its MVP status, optional notes,
 * and an optional issue tracker URL. WireframeSection and ScopeMark look
 * up their annotations automatically via the ScopePage context.
 */

export interface ScopeEntry {
	mvp: boolean;
	note?: string;
	issueUrl?: string;
}

/**
 * Which issue tracker this project uses. Drives the icon rendered next to
 * issue links and the `issue()` URL helper below. Change to `"jira"` if
 * you track work in Atlassian Jira.
 */
export type IssueTracker = "linear" | "jira";
export const issueTracker: IssueTracker = "jira";

/**
 * Helpers to build issue tracker URLs. Uncomment the one you use and
 * replace the placeholders. The exported `issue` symbol below drives
 * every `issueUrl` in this file.
 */
// const linear = (id: string) => `https://linear.app/team/issue/${id}`;
const jira = (id: string) => `https://mbayaq.atlassian.net/browse/${id}`;

// Add `issueUrl: issue("PROD-123")` to entries once story keys are known.
export const issue = jira;

/**
 * Keys use the format "pageId/label" where:
 * - pageId matches the ScopePage id prop (usually the route segment)
 * - label matches the WireframeSection or ScopeMark label prop
 *
 * Example: "homepage/Hero" annotates <WireframeSection label="Hero">
 * inside <ScopePage id="homepage">.
 */
export const scope: Record<string, ScopeEntry> = {
	// ── Overview ───────────────────────────────────────────────────────────
	"account-overview/Greeting": {
		mvp: true,
		note: "Message varies by membership type",
	},
	"account-overview/My account theme": {
		mvp: false,
		note: "Delight: launch candidate. Visual treatment in design phase",
	},
	"account-overview/Effects slider": {
		mvp: false,
		note: "Delight: controls theme visual effects (design phase). Shown only for the 'Individual member, show slider' persona. Starts at lowest level with reduced motion",
	},
	"account-overview/Lapsed banner": {
		mvp: true,
		note: "Membership card story AC5",
	},
	"account-overview/Next visit": { mvp: true, note: "Order history story" },
	"account-overview/Quick actions": { mvp: true },
	"account-overview/Plan your next visit": {
		mvp: true,
		note: "Ticket buyers and volunteers. Exhibit cards from Craft",
	},
	"account-overview/Nudge": {
		mvp: true,
		note: "Upgrade, renew, donate or join, by persona",
	},
	"account-overview/Member events": { mvp: true, note: "R-28" },

	// ── Membership ─────────────────────────────────────────────────────
	"account-membership/Membership summary": {
		mvp: true,
		note: "Membership card story, R-14",
	},
	"account-membership/Membership cards": {
		mvp: true,
		note: "One per adult cardholder, wallet passes (R-01)",
	},
	"account-membership/Household": { mvp: true, note: "R-03" },
	"account-membership/Household change request": {
		mvp: true,
		note: "Second adult name needs Membership approval (R-11B)",
	},
	"account-membership/Add a child": {
		mvp: false,
		note: "R-11A, depends on age validation in Ticketure",
	},
	"account-membership/Guest passes and codes": {
		mvp: true,
		note: "Redemption code display story",
	},
	"account-membership/Benefits": { mvp: true },
	"account-membership/Manage membership": {
		mvp: true,
		note: "Auto-renew R-12. Renew and upgrade link to membership landing page",
	},
	"account-membership/Ticket allowance": {
		mvp: false,
		note: "R-05, Ticketure support unconfirmed",
	},
	"account-membership/Join": {
		mvp: true,
		note: "Logged-in non-members see the case for membership",
	},
	"account-membership/Link existing membership": {
		mvp: false,
		note: "Open question: how existing members connect a login",
	},
	"account-membership/Donor benefits": {
		mvp: true,
		note: "R-24, non-member donors",
	},
	"account-membership/Affiliate benefits": {
		mvp: true,
		note: "R-24 (board). Volunteers: confirm scope. Comp allowances are placeholders",
	},

	// ── Orders ─────────────────────────────────────────────────────────
	"account-orders/Upcoming visits": {
		mvp: true,
		note: "Order history story",
	},
	"account-orders/Ticket actions": {
		mvp: true,
		note: "QR, wallet, print, download, resend: upcoming visits only",
	},
	"account-orders/Purchase history": {
		mvp: true,
		note: "Order history story: tickets and membership. 12 months for MVP, R-08 asks for 2 years",
	},
	"account-orders/Gifts in history": {
		mvp: false,
		note: "Donation history R-07, possible fast follower",
	},
	"account-orders/Type filter": { mvp: true },

	// ── Events ─────────────────────────────────────────────────────────
	"account-events/Your reservations": { mvp: true, note: "R-28" },
	"account-events/Upcoming events": {
		mvp: true,
		note: "R-28, eligibility by membership level",
	},
	"account-events/Donor RSVP": {
		mvp: false,
		note: "R-09 / R-29 fast follower",
	},
	"account-events/Aquarium Live and Shorelines": {
		mvp: false,
		note: "R-17 possible fast follower",
	},
	"account-events/Past events": {
		mvp: true,
		note: "Content from the member and donor events listing",
	},

	// ── Profile ────────────────────────────────────────────────────────
	"account-profile/Personal details": {
		mvp: true,
		note: "Profile details story, R-11A, R-13",
	},
	"account-profile/Email change request": {
		mvp: true,
		note: "Decision: no direct email edits. Conflicts with Jira profile story",
	},
	"account-profile/Password": { mvp: true, note: "Profile details story" },
	"account-profile/Billing and payment": {
		mvp: true,
		note: "Billing story. R-23 lists saved cards as fast follower",
	},
	"account-profile/Recurring payments": { mvp: true, note: "R-12" },
	"account-profile/Contact preferences": { mvp: true, note: "R-10" },
	"account-profile/SMS sign-up": { mvp: false, note: "R-15" },
	"account-profile/My account theme": {
		mvp: false,
		note: "Delight: launch candidate. Four themes to start",
	},
	"account-profile/Donor relations contact": {
		mvp: false,
		note: "R-16 possible fast follower",
	},

	// ── Signed out ─────────────────────────────────────────────────────
	"sign-up/Checkout choice": {
		mvp: true,
		note: "Account creation story: create an account mid-order",
	},
	"sign-up/Sign-up form": {
		mvp: true,
		note: "Account creation story. Custom form on the site assumed, not Auth0 hosted page",
	},
	"sign-up/Social sign-up": {
		mvp: true,
		note: "Google and Facebook. Apple out of scope",
	},
	"sign-up/Optional details": {
		mvp: true,
		note: "Story lists address and phone. Shown as optional to cut friction; confirm Salesforce matching needs",
	},
	"sign-up/reCAPTCHA challenge": {
		mvp: true,
		note: "AC5: only shown when the reCAPTCHA score is low",
	},
	"sign-up/Verify email": {
		mvp: true,
		note: "Code assumed, link as fallback. AC4 mentions links",
	},
	"sign-up/Resend limit": {
		mvp: true,
		note: "AC4: repeated requests are limited",
	},
	"sign-up/Social follow-up": { mvp: true },
	"sign-up/Account ready": {
		mvp: true,
		note: "AC1 and AC3: back to checkout with the cart, or order shows in account",
	},
	"sign-in/Sign-in form": { mvp: true },
	"sign-in/Social sign-in": { mvp: true },
	"sign-in/Return to checkout": { mvp: true, note: "R-04" },
	"sign-in/One-time code: email": {
		mvp: true,
		note: "Only if MBA chooses one-time codes. Blueprint 6B",
	},
	"sign-in/One-time code: enter code": {
		mvp: true,
		note: "Only if MBA chooses one-time codes. Blueprint 6B",
	},
	"password-reset/Request reset": { mvp: true },
	"password-reset/Reset email sent": { mvp: true },
	"password-reset/Set new password": { mvp: true },
	"password-reset/Password changed": { mvp: true },
	"setting-up-account/Holding message": {
		mvp: true,
		note: "Draft membership flow: Salesforce record not there yet",
	},
	"sign-up-emails/New account": { mvp: true, note: "AC2" },
	"sign-up-emails/Email already has an account": { mvp: true, note: "AC2" },
	"sign-up-emails/Member who never set a password": {
		mvp: true,
		note: "Decision needed",
	},
	"sign-up-emails/Password reset": { mvp: true },

	// ── Accessibility statement ────────────────────────────────────────
	"accessibility-statement/Statement": { mvp: true },
	"accessibility-statement/Features": { mvp: true },
	"accessibility-statement/Known gaps": { mvp: true },
	"accessibility-statement/Feedback": { mvp: true },
};

export function getAnnotation(
	pageId: string | undefined,
	label: string,
): ScopeEntry | undefined {
	if (!pageId) return undefined;
	return scope[`${pageId}/${label}`];
}

/** A page is MVP if it has at least one section marked mvp: true. */
export function isPageMvp(pageId: string): boolean {
	const prefix = `${pageId}/`;
	return Object.entries(scope).some(
		([key, entry]) => key.startsWith(prefix) && entry.mvp,
	);
}

/** Flat scope row, derived from the keyed `scope` map. */
export interface ScopeRow extends ScopeEntry {
	pageId: string;
	label: string;
	key: string;
}

/** All scope entries as flat rows, parsing the `pageId/label` key. */
export function listScopeRows(): ScopeRow[] {
	return Object.entries(scope).map(([key, entry]) => {
		const slash = key.indexOf("/");
		return {
			pageId: slash >= 0 ? key.slice(0, slash) : key,
			label: slash >= 0 ? key.slice(slash + 1) : "",
			key,
			...entry,
		};
	});
}
