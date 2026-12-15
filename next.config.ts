import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// Pin Turbopack workspace root to this project — silences the
	// "multiple lockfiles detected" warning when this repo lives next
	// to other lockfiles (e.g. parent monorepo or sibling projects).
	turbopack: {
		root: path.join(__dirname),
	},
	// Old links to the renamed My Account landing page keep working.
	async redirects() {
		return [
			{
				source: "/account-home",
				destination: "/account-overview",
				permanent: false,
			},
		];
	},
};

export default nextConfig;
