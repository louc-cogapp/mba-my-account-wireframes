/**
 * Mock data for the My Account wireframes.
 *
 * Each persona is a test account that shows a different state of
 * My Account. The persona switcher (wireframe chrome) sets `?persona=`.
 * All names, numbers and dates are invented. "Today" is 14 Dec 2026.
 */

// ── Membership tiers (from the Become a member page) ────────────────

export type TierKey =
	| "student"
	| "senior"
	| "individual"
	| "family"
	| "ocean-advocate";

export interface Tier {
	key: TierKey;
	name: string;
	price: number;
	summary: string[];
	upgradeTo?: TierKey;
}

export const tiers: Record<TierKey, Tier> = {
	"ocean-advocate": {
		key: "ocean-advocate",
		name: "Ocean Advocate",
		price: 500,
		summary: [
			"Two designated adults",
			"Your children or grandchildren (ages 5-21)",
			"Two transferable guest cards",
			"Invitations to special exhibit previews and exclusive donor events",
			"Complimentary passes for a behind-the-scenes tour",
		],
	},
	family: {
		key: "family",
		name: "Family",
		price: 295,
		summary: [
			"Two designated adults",
			"Your children or grandchildren (ages 5-21)",
			"No transferable guest cards",
		],
		upgradeTo: "ocean-advocate",
	},
	individual: {
		key: "individual",
		name: "Individual",
		price: 125,
		summary: [
			"One designated adult",
			"No children or grandchildren included",
			"No transferable guest cards",
		],
		upgradeTo: "family",
	},
	senior: {
		key: "senior",
		name: "Senior",
		price: 95,
		summary: [
			"One designated adult (age 70+), or two adults 70+ for $190",
			"No children or grandchildren included",
			"No transferable guest cards",
		],
		upgradeTo: "family",
	},
	student: {
		key: "student",
		name: "Student",
		price: 75,
		summary: [
			"One designated college student with valid ID",
			"No children or grandchildren included",
			"No transferable guest cards",
		],
		upgradeTo: "individual",
	},
};

export const tierOrder: TierKey[] = [
	"ocean-advocate",
	"family",
	"individual",
	"senior",
	"student",
];

/** Benefits every membership level gets. */
export const memberBenefits = [
	"Free admission all year",
	"Exclusive member-only hours and events",
	"Discounts on tours, dining, and merchandise",
	"Shorelines, the member magazine, and member text updates",
	"Aquarium Live: members-only virtual events",
];

// ── Exhibits (placeholder for the CMS taxonomy) ─────────────────────

export interface Exhibit {
	key: string;
	name: string;
	cam?: string;
}

/** The four My account themes (matches the client's theme screenshot). */
export const exhibits: Exhibit[] = [
	{ key: "into-the-deep", name: "Into the Deep" },
	{ key: "jellies", name: "Jellies", cam: "Jelly Cam" },
	{ key: "kelp-forest", name: "Kelp Forest", cam: "Kelp Forest Cam" },
	{ key: "sea-otters", name: "Sea otters", cam: "Sea Otter Cam" },
];

/** Exhibits promoted to non-members in "Plan your next visit". */
export const featuredExhibits = [
	{
		key: "ocean-in-motion",
		name: "Ocean in Motion",
		blurb:
			"Our newest exhibit invites the young and young at heart to play, move, and connect with ocean animals.",
	},
	{
		key: "into-the-deep",
		name: "Into the Deep",
		blurb:
			"Our Into the Deep exhibit explores the dark abyss that is mostly out of sight, but thriving with life.",
	},
];

/** Ticket buyers and volunteers see visit planning, not member events. */
export function showsVisitPlanning(p: Persona): boolean {
	return (!p.membership && !p.affiliation) || p.affiliation === "volunteer";
}

// ── Events (from the Member & donor events listing) ─────────────────

export type EventKind = "member" | "donor" | "streaming";

export interface AquariumEvent {
	id: string;
	title: string;
	kind: EventKind;
	date: string;
	description: string;
	past: boolean;
	note?: string;
	allotment?: number;
}

export const events: AquariumEvent[] = [
	{
		id: "feb-night",
		title: "February Member Night",
		kind: "member",
		date: "Fri, Feb 5, 2027",
		description:
			"Enjoy our exhibits during exclusive access hours for members ages 18 and up.",
		past: false,
		note: "Ages 18+",
		allotment: 4,
	},
	{
		id: "mar-night",
		title: "March Member Night",
		kind: "member",
		date: "Fri, Mar 19, 2027",
		description: "Enjoy an exclusive evening in our exhibits just for members.",
		past: false,
		allotment: 4,
	},
	{
		id: "apr-morning",
		title: "April Member Morning",
		kind: "member",
		date: "Fri, Apr 9, 2027",
		description:
			"Experience the Aquarium before it opens to the public at this exclusive morning event.",
		past: false,
		allotment: 4,
	},
	{
		id: "packards-evening",
		title: "Packards' Circle Evening",
		kind: "donor",
		date: "Thu, May 13, 2027",
		description:
			"A special evening of connection for our Packards' Circle and Leadership Council donors.",
		past: false,
		note: "Packards' Circle and Leadership Council",
	},
	{
		id: "jun-donor-morning",
		title: "June Donor Morning",
		kind: "donor",
		date: "Fri, Jun 11, 2027",
		description:
			"Donors get an exclusive opportunity to experience the Aquarium before it opens to the public.",
		past: false,
	},
	{
		id: "aquarium-live",
		title: "Aquarium Live",
		kind: "streaming",
		date: "Monthly, online",
		description:
			"Exclusive members-only streaming program, presented live from the Aquarium throughout the year.",
		past: false,
	},
	{
		id: "holiday-2026",
		title: "Holiday Member Evening",
		kind: "member",
		date: "Thu, Dec 3, 2026",
		description:
			"Experience the Aquarium with live music, dining, holiday shopping, and more to end the year.",
		past: true,
	},
	{
		id: "halloween-2026",
		title: "Halloween Member Nights",
		kind: "member",
		date: "Oct 22 and 23, 2026",
		description:
			"Show off your costume and explore your favorite exhibits at one of our Halloween Member Nights.",
		past: true,
	},
	{
		id: "sep-morning-2026",
		title: "September Member Morning",
		kind: "member",
		date: "Thu, Sep 3, 2026",
		description:
			"See what happens at the Aquarium before opening hours, and view our amazing exhibits before opening.",
		past: true,
	},
	{
		id: "aug-night-2026",
		title: "August Member Night",
		kind: "member",
		date: "Wed, Aug 12, 2026",
		description:
			"Enjoy our exhibits during exclusive access hours for members ages 18 and up.",
		past: true,
	},
];

// ── Visits (ticket orders) ──────────────────────────────────────────

export interface TicketLine {
	label: string;
	qty: number;
	price: number;
	redeemed?: string;
}

export interface Visit {
	orderNumber: string;
	date: string;
	time: string;
	purchasedOn: string;
	past: boolean;
	lines: TicketLine[];
	addOns?: TicketLine[];
	paidWith: string;
}

export function visitTotal(v: Visit): number {
	return [...v.lines, ...(v.addOns ?? [])].reduce(
		(sum, l) => sum + l.qty * l.price,
		0,
	);
}

// ── Codes (guest passes, comp tickets) ──────────────────────────────

export type CodeStatus = "available" | "redeemed" | "expired";

export interface RedemptionCode {
	code: string;
	label: string;
	status: CodeStatus;
	expires: string;
	redeemedOn?: string;
}

// ── People, payments, donations ─────────────────────────────────────

export interface HouseholdMember {
	name: string;
	role: "Primary cardholder" | "Secondary cardholder" | "Child" | "Named guest";
	detail?: string;
}

export interface SavedCard {
	brand: string;
	last4: string;
	expires: string;
	isDefault?: boolean;
	expired?: boolean;
}

export interface Donation {
	date: string;
	description: string;
	amount: number;
}

export interface MembershipOrder {
	date: string;
	description: string;
	amount: number;
}

export type MembershipStatus = "active" | "renewal-due" | "lapsed";

export interface Membership {
	tier: TierKey;
	status: MembershipStatus;
	memberNumber: string;
	memberSince: string;
	validUntil: string;
	autoRenew: boolean;
	role: "primary" | "secondary";
	household: HouseholdMember[];
	codes: RedemptionCode[];
	history: MembershipOrder[];
	eventTicketsUsed: number;
}

export type PersonaKey =
	| "non-member"
	| "individual-renewal"
	| "individual-effects"
	| "family-primary"
	| "family-secondary"
	| "ocean-advocate"
	| "lapsed"
	| "donor"
	| "board"
	| "volunteer";

/**
 * Volunteer types and their yearly complimentary tickets, from the
 * Ticketing requirements (Purchase terms and conditions). Allowances reset
 * each January. Teen Conservation Leaders: based on program dates.
 */
export type VolunteerType = "Alumni" | "Limited" | "Regular" | "VAP" | "TCL";
export const volunteerAllowance: Record<VolunteerType, number | null> = {
	Alumni: 12,
	Limited: 18,
	Regular: 36,
	VAP: 6,
	TCL: null,
};

/** Non-member groups with their own benefits (R-24). */
export type Affiliation = "donor" | "board" | "volunteer";

export interface Persona {
	key: PersonaKey;
	label: string;
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	address: string[];
	greeting: string;
	membership?: Membership;
	/** Set for non-member donors, board members and volunteers. */
	affiliation?: Affiliation;
	/** Donor level, board role or volunteer role, shown on Membership. */
	donorLevel?: string;
	donorContact?: { name: string; email: string; phone: string };
	/** Complimentary admissions or guest passes for affiliates. */
	compCodes?: RedemptionCode[];
	/** Allowance for the year, e.g. 4 complimentary admissions (placeholder). */
	compAllowance?: number;
	/** Show the ocean effects slider on Overview (test persona only). */
	showEffects?: boolean;
	/** When the comp allowance resets (volunteers: each January). */
	compResets?: string;
	/** Volunteer type, which sets the yearly ticket allowance. */
	volunteerType?: VolunteerType;
	/** Year the volunteer started. */
	volunteerSince?: string;
	visits: Visit[];
	reservations: { eventId: string; tickets: number }[];
	attended: string[];
	donations: Donation[];
	recurringGift?: { amount: number; frequency: string; next: string };
	cards: SavedCard[];
	favouriteExhibit: string;
}

const lopezHousehold: HouseholdMember[] = [
	{ name: "Maria Lopez", role: "Primary cardholder" },
	{ name: "James Lopez", role: "Secondary cardholder" },
	{ name: "Ava Lopez", role: "Child", detail: "Age 9" },
	{ name: "Leo Lopez", role: "Child", detail: "Age 6" },
];

const lopezMembership: Membership = {
	tier: "family",
	status: "active",
	memberNumber: "M-2041-8833",
	memberSince: "2019",
	validUntil: "Aug 31, 2027",
	autoRenew: true,
	role: "primary",
	household: lopezHousehold,
	codes: [],
	history: [
		{
			date: "Aug 20, 2026",
			description: "Family membership renewal",
			amount: 295,
		},
		{
			date: "Aug 18, 2025",
			description: "Family membership renewal",
			amount: 285,
		},
	],
	eventTicketsUsed: 2,
};

const lopezVisits: Visit[] = [
	{
		orderNumber: "4DF-2ED-911",
		date: "Mon, Dec 28, 2026",
		time: "10 a.m. - 5 p.m.",
		purchasedOn: "Dec 1, 2026",
		past: false,
		lines: [
			{ label: "Member admission (adult)", qty: 2, price: 0 },
			{ label: "Member admission (youth)", qty: 2, price: 0 },
		],
		addOns: [{ label: "Underwater Explorers (11 a.m.)", qty: 1, price: 50 }],
		paidWith: "Visa ending 4242",
	},
	{
		orderNumber: "4DF-2ED-456",
		date: "Thu, Aug 13, 2026",
		time: "10 a.m. - 5 p.m.",
		purchasedOn: "Aug 2, 2026",
		past: true,
		lines: [
			{
				label: "Member admission (adult)",
				qty: 2,
				price: 0,
				redeemed: "Aug 13",
			},
			{
				label: "Member admission (youth)",
				qty: 2,
				price: 0,
				redeemed: "Aug 13",
			},
		],
		paidWith: "No payment",
	},
	{
		orderNumber: "4DF-1KA-208",
		date: "Sat, Apr 4, 2026",
		time: "10 a.m. - 5 p.m.",
		purchasedOn: "Mar 30, 2026",
		past: true,
		lines: [
			{
				label: "Member admission (adult)",
				qty: 2,
				price: 0,
				redeemed: "Apr 4",
			},
			{
				label: "Member admission (youth)",
				qty: 2,
				price: 0,
				redeemed: "Apr 4",
			},
		],
		paidWith: "No payment",
	},
];

const lopezCards: SavedCard[] = [
	{ brand: "Visa", last4: "4242", expires: "08/28", isDefault: true },
	{ brand: "Mastercard", last4: "5100", expires: "10/26", expired: true },
];

export const personas: Persona[] = [
	{
		key: "non-member",
		label: "Non-member ticket buyer",
		firstName: "Sam",
		lastName: "Rivera",
		email: "sam.rivera@example.com",
		phone: "(831) 555-0142",
		address: ["212 Lighthouse Ave", "Pacific Grove, CA 93950"],
		greeting: "Good to see you, Sam. Your next visit is coming up.",
		visits: [
			{
				orderNumber: "7KQ-3PL-120",
				date: "Mon, Dec 28, 2026",
				time: "10 a.m. - 5 p.m.",
				purchasedOn: "Dec 10, 2026",
				past: false,
				lines: [
					{ label: "Adult", qty: 2, price: 65 },
					{ label: "Youth", qty: 2, price: 50 },
				],
				paidWith: "Visa ending 1881",
			},
			{
				orderNumber: "7KQ-2RT-044",
				date: "Thu, Aug 13, 2026",
				time: "10 a.m. - 5 p.m.",
				purchasedOn: "Aug 1, 2026",
				past: true,
				lines: [
					{ label: "Adult", qty: 2, price: 65, redeemed: "Aug 13" },
					{ label: "Youth", qty: 2, price: 50, redeemed: "Aug 13" },
				],
				addOns: [{ label: "Underwater Explorers (3 p.m.)", qty: 1, price: 50 }],
				paidWith: "Visa ending 1881",
			},
			{
				orderNumber: "7KQ-1MM-517",
				date: "Sun, Apr 12, 2026",
				time: "10 a.m. - 5 p.m.",
				purchasedOn: "Apr 3, 2026",
				past: true,
				lines: [{ label: "Adult", qty: 2, price: 65, redeemed: "Apr 12" }],
				paidWith: "Visa ending 1881",
			},
		],
		reservations: [],
		attended: [],
		donations: [
			{ date: "Aug 1, 2026", description: "Gift at checkout", amount: 10 },
		],
		cards: [
			{ brand: "Visa", last4: "1881", expires: "03/29", isDefault: true },
		],
		favouriteExhibit: "sea-otters",
	},
	{
		key: "individual-renewal",
		label: "Individual member, renewal due",
		firstName: "Alex",
		lastName: "Chen",
		email: "alex.chen@example.com",
		phone: "(408) 555-0199",
		address: ["48 Alvarado St", "Monterey, CA 93940"],
		greeting:
			"Thanks for being a member, Alex. Your support helps protect the ocean.",
		membership: {
			tier: "individual",
			status: "renewal-due",
			memberNumber: "M-3310-0417",
			memberSince: "2024",
			validUntil: "Jan 9, 2027",
			autoRenew: false,
			role: "primary",
			household: [{ name: "Alex Chen", role: "Primary cardholder" }],
			codes: [],
			history: [
				{
					date: "Jan 9, 2026",
					description: "Individual membership renewal",
					amount: 125,
				},
			],
			eventTicketsUsed: 1,
		},
		visits: [
			{
				orderNumber: "9AB-4CC-301",
				date: "Sat, Nov 7, 2026",
				time: "10 a.m. - 5 p.m.",
				purchasedOn: "Nov 6, 2026",
				past: true,
				lines: [
					{
						label: "Member admission (adult)",
						qty: 1,
						price: 0,
						redeemed: "Nov 7",
					},
				],
				paidWith: "No payment",
			},
		],
		reservations: [],
		attended: ["halloween-2026"],
		donations: [],
		cards: [
			{ brand: "Amex", last4: "3005", expires: "11/27", isDefault: true },
		],
		favouriteExhibit: "jellies",
	},
	{
		key: "individual-effects",
		label: "Individual member, show slider",
		firstName: "Sofia",
		lastName: "Martin",
		email: "sofia.martin@example.com",
		phone: "(831) 555-0133",
		address: ["5 Wave St", "Monterey, CA 93940"],
		greeting:
			"Thanks for being a member, Sofia. Your support helps protect the ocean.",
		showEffects: true,
		membership: {
			tier: "individual",
			status: "active",
			memberNumber: "M-3402-1186",
			memberSince: "2023",
			validUntil: "Jun 30, 2027",
			autoRenew: true,
			role: "primary",
			household: [{ name: "Sofia Martin", role: "Primary cardholder" }],
			codes: [],
			history: [
				{
					date: "Jun 30, 2026",
					description: "Individual membership renewal",
					amount: 125,
				},
			],
			eventTicketsUsed: 0,
		},
		visits: [],
		reservations: [],
		attended: [],
		donations: [],
		cards: [
			{ brand: "Visa", last4: "3311", expires: "04/29", isDefault: true },
		],
		favouriteExhibit: "kelp-forest",
	},
	{
		key: "family-primary",
		label: "Family member, primary cardholder",
		firstName: "Maria",
		lastName: "Lopez",
		email: "maria.lopez@example.com",
		phone: "(831) 555-0175",
		address: ["1450 Ocean View Blvd", "Pacific Grove, CA 93950"],
		greeting: "Thanks for sharing the ocean with your family, Maria.",
		membership: lopezMembership,
		visits: lopezVisits,
		reservations: [{ eventId: "feb-night", tickets: 2 }],
		attended: ["halloween-2026", "holiday-2026"],
		donations: [
			{ date: "Dec 1, 2026", description: "Year-end gift", amount: 50 },
			{ date: "Aug 20, 2026", description: "Gift with renewal", amount: 25 },
		],
		cards: lopezCards,
		favouriteExhibit: "kelp-forest",
	},
	{
		key: "family-secondary",
		label: "Family member, secondary cardholder",
		firstName: "James",
		lastName: "Lopez",
		email: "james.lopez@example.com",
		phone: "(831) 555-0188",
		address: ["1450 Ocean View Blvd", "Pacific Grove, CA 93950"],
		greeting: "Thanks for sharing the ocean with your family, James.",
		membership: { ...lopezMembership, role: "secondary" },
		visits: lopezVisits,
		reservations: [{ eventId: "feb-night", tickets: 2 }],
		attended: ["halloween-2026", "holiday-2026"],
		donations: [],
		cards: [],
		favouriteExhibit: "jellies",
	},
	{
		key: "ocean-advocate",
		label: "Ocean Advocate member",
		firstName: "Priya",
		lastName: "Shah",
		email: "priya.shah@example.com",
		phone: "(650) 555-0123",
		address: ["9 Scenic Rd", "Carmel-by-the-Sea, CA 93923"],
		greeting:
			"Thank you for championing the ocean, Priya. Ocean Advocates make our conservation work possible.",
		membership: {
			tier: "ocean-advocate",
			status: "active",
			memberNumber: "M-1187-2290",
			memberSince: "2016",
			validUntil: "Apr 30, 2027",
			autoRenew: true,
			role: "primary",
			household: [
				{ name: "Priya Shah", role: "Primary cardholder" },
				{ name: "Dev Shah", role: "Secondary cardholder" },
				{ name: "Anika Shah", role: "Child", detail: "Age 15" },
			],
			codes: [
				{
					code: "A-GN5WCFGV25",
					label: "Transferable guest card: 1 general admission",
					status: "available",
					expires: "Apr 30, 2027",
				},
				{
					code: "A-BTS8820KQ",
					label: "Behind-the-scenes tour pass",
					status: "available",
					expires: "Apr 30, 2027",
				},
				{
					code: "A-BTS8821KQ",
					label: "Behind-the-scenes tour pass",
					status: "available",
					expires: "Apr 30, 2027",
				},
				{
					code: "A-K7P2QX81",
					label: "Transferable guest card: 1 general admission",
					status: "redeemed",
					expires: "Apr 30, 2027",
					redeemedOn: "Aug 14, 2026",
				},
				{
					code: "A-QZ09LM44",
					label: "Special exhibit preview pass",
					status: "expired",
					expires: "Jun 1, 2026",
				},
			],
			history: [
				{
					date: "Apr 22, 2026",
					description: "Ocean Advocate renewal",
					amount: 500,
				},
				{
					date: "Apr 19, 2025",
					description: "Upgrade from Family to Ocean Advocate",
					amount: 205,
				},
			],
			eventTicketsUsed: 0,
		},
		visits: [
			{
				orderNumber: "2HH-8UV-640",
				date: "Sat, Jan 16, 2027",
				time: "10 a.m. - 5 p.m.",
				purchasedOn: "Dec 12, 2026",
				past: false,
				lines: [
					{ label: "Member admission (adult)", qty: 2, price: 0 },
					{ label: "Guest card admission", qty: 1, price: 0 },
				],
				paidWith: "No payment",
			},
		],
		reservations: [],
		attended: ["holiday-2026"],
		donations: [
			{
				date: "Apr 22, 2026",
				description: "Ocean Advocate membership (tax-deductible portion)",
				amount: 390,
			},
			{ date: "Dec 15, 2025", description: "Year-end gift", amount: 250 },
		],
		cards: [
			{ brand: "Visa", last4: "7719", expires: "02/28", isDefault: true },
		],
		favouriteExhibit: "into-the-deep",
	},
	{
		key: "lapsed",
		label: "Lapsed member",
		firstName: "Tom",
		lastName: "Becker",
		email: "tom.becker@example.com",
		phone: "(831) 555-0107",
		address: ["77 Cannery Row", "Monterey, CA 93940"],
		greeting: "We miss you, Tom. Renew to pick up where you left off.",
		membership: {
			tier: "individual",
			status: "lapsed",
			memberNumber: "M-2876-5521",
			memberSince: "2021",
			validUntil: "Oct 31, 2026",
			autoRenew: false,
			role: "primary",
			household: [{ name: "Tom Becker", role: "Primary cardholder" }],
			codes: [],
			history: [
				{
					date: "Oct 31, 2025",
					description: "Individual membership renewal",
					amount: 125,
				},
			],
			eventTicketsUsed: 0,
		},
		visits: [],
		reservations: [],
		attended: ["aug-night-2026"],
		donations: [],
		cards: [{ brand: "Visa", last4: "6620", expires: "09/26", expired: true }],
		favouriteExhibit: "kelp-forest",
	},
	{
		key: "donor",
		label: "Donor, non-member",
		firstName: "Eleanor",
		lastName: "Park",
		email: "eleanor.park@example.com",
		phone: "(415) 555-0160",
		address: ["300 Pacific Ave", "San Francisco, CA 94111"],
		greeting: "Thank you, Eleanor. Your generosity powers our mission.",
		affiliation: "donor",
		donorLevel: "Leadership Council",
		donorContact: {
			name: "Jordan Ellis, Donor Relations",
			email: "jellis@mbayaq.org",
			phone: "(831) 555-0100",
		},
		compCodes: [
			{
				code: "D-CMP44821",
				label: "Complimentary one-day admission",
				status: "available",
				expires: "Jun 30, 2027",
			},
			{
				code: "D-CMP44822",
				label: "Complimentary one-day admission",
				status: "available",
				expires: "Jun 30, 2027",
			},
			{
				code: "D-CMP44820",
				label: "Complimentary one-day admission",
				status: "redeemed",
				expires: "Jun 30, 2027",
				redeemedOn: "Sep 19, 2026",
			},
		],
		visits: [],
		reservations: [{ eventId: "packards-evening", tickets: 2 }],
		attended: ["sep-morning-2026"],
		donations: [
			{ date: "Dec 1, 2026", description: "Monthly gift", amount: 100 },
			{ date: "Nov 1, 2026", description: "Monthly gift", amount: 100 },
			{
				date: "Jun 2, 2026",
				description: "Leadership Council annual gift",
				amount: 5000,
			},
			{ date: "Dec 18, 2025", description: "Year-end gift", amount: 1000 },
		],
		recurringGift: { amount: 100, frequency: "Monthly", next: "Jan 1, 2027" },
		cards: [
			{ brand: "Visa", last4: "0057", expires: "05/29", isDefault: true },
		],
		favouriteExhibit: "into-the-deep",
	},
	{
		key: "board",
		label: "Board member",
		firstName: "Richard",
		lastName: "Okafor",
		email: "richard.okafor@example.com",
		phone: "(650) 555-0191",
		address: ["22 Cypress Way", "Pebble Beach, CA 93953"],
		greeting:
			"Thank you for your leadership, Richard. Your guidance helps the Aquarium inspire ocean conservation.",
		affiliation: "board",
		donorLevel: "Board of Trustees",
		donorContact: {
			name: "Morgan Reyes, Board Relations",
			email: "mreyes@mbayaq.org",
			phone: "(831) 555-0102",
		},
		compAllowance: 36,
		compResets: "Jan 1, 2027",
		compCodes: compTickets("B-TKT", 36, 9, "Dec 31, 2026"),
		visits: [],
		reservations: [{ eventId: "packards-evening", tickets: 2 }],
		attended: ["holiday-2026"],
		donations: [
			{ date: "Oct 1, 2026", description: "Board annual gift", amount: 10000 },
		],
		cards: [
			{ brand: "Amex", last4: "1009", expires: "08/28", isDefault: true },
		],
		favouriteExhibit: "jellies",
	},
	{
		key: "volunteer",
		label: "Volunteer",
		firstName: "Grace",
		lastName: "Nguyen",
		email: "grace.nguyen@example.com",
		phone: "(831) 555-0158",
		address: ["310 Lighthouse Ave", "Monterey, CA 93940"],
		greeting:
			"Thanks for all you do, Grace. Your time and energy bring the ocean to life for our visitors.",
		affiliation: "volunteer",
		donorLevel: "Exhibit guide",
		volunteerSince: "2022",
		donorContact: {
			name: "Sam Patel, Volunteer Engagement",
			email: "spatel@mbayaq.org",
			phone: "(831) 555-0110",
		},
		compAllowance: 6,
		compResets: "Jan 1, 2027",
		volunteerType: "VAP",
		compCodes: [
			{
				code: "V-TKT55023",
				label: "Complimentary ticket: 1 general admission",
				status: "available",
				expires: "Dec 31, 2026",
			},
			{
				code: "V-TKT55022",
				label: "Complimentary ticket: 1 general admission",
				status: "available",
				expires: "Dec 31, 2026",
			},
			{
				code: "V-TKT55021",
				label: "Complimentary ticket: 1 general admission",
				status: "available",
				expires: "Dec 31, 2026",
			},
			{
				code: "V-TKT55020",
				label: "Complimentary ticket: 1 general admission",
				status: "available",
				expires: "Dec 31, 2026",
			},
			{
				code: "V-TKT55019",
				label: "Complimentary ticket: 1 general admission",
				status: "redeemed",
				expires: "Dec 31, 2026",
				redeemedOn: "Oct 3, 2026",
			},
			{
				code: "V-TKT55018",
				label: "Complimentary ticket: 1 general admission",
				status: "redeemed",
				expires: "Dec 31, 2026",
				redeemedOn: "Jul 18, 2026",
			},
		],
		visits: [],
		reservations: [],
		attended: [],
		donations: [],
		cards: [],
		favouriteExhibit: "sea-otters",
	},
];

/** Generate a year's complimentary tickets, the first `used` redeemed. */
function compTickets(
	prefix: string,
	total: number,
	used: number,
	expires: string,
): RedemptionCode[] {
	const dates = ["Nov 14, 2026", "Sep 5, 2026", "Jun 20, 2026", "Mar 8, 2026"];
	return Array.from({ length: total }, (_, i) => ({
		code: `${prefix}${String(30100 + i)}`,
		label: "Complimentary ticket: 1 general admission",
		status: i < used ? ("redeemed" as const) : ("available" as const),
		expires,
		...(i < used
			? { redeemedOn: dates[Math.floor(i / 3) % dates.length] }
			: {}),
	}));
}

export const defaultPersona: PersonaKey = "family-primary";

export function getPersona(key: string | null): Persona {
	return (
		personas.find((p) => p.key === key) ??
		(personas.find((p) => p.key === defaultPersona) as Persona)
	);
}

export function money(n: number): string {
	return `$${n.toLocaleString("en-US", {
		minimumFractionDigits: n % 1 === 0 ? 0 : 2,
		maximumFractionDigits: 2,
	})}`;
}

/** What a non-member has spent on admission in the last 12 months. */
export function admissionSpend(p: Persona): number {
	return p.visits.reduce(
		(sum, v) => sum + v.lines.reduce((s, l) => s + l.qty * l.price, 0),
		0,
	);
}

export function isMember(p: Persona): boolean {
	return !!p.membership && p.membership.status !== "lapsed";
}

export type EventAccess = "reserved" | "eligible" | "upgrade" | "join";

/** What a persona can do with an event, based on membership or donor level. */
export function eventAccess(p: Persona, e: AquariumEvent): EventAccess {
	if (p.reservations.some((r) => r.eventId === e.id)) return "reserved";
	const member = isMember(p);
	const donorOrBoard = p.affiliation === "donor" || p.affiliation === "board";
	if (e.kind === "donor") {
		if (donorOrBoard) return "eligible";
		if (
			p.membership?.tier === "ocean-advocate" &&
			member &&
			e.id !== "packards-evening"
		)
			return "eligible";
		return "upgrade";
	}
	if (member || donorOrBoard) return "eligible";
	return "join";
}
