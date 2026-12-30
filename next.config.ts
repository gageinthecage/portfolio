import { existsSync } from "node:fs";
import type { NextConfig } from "next";

// Work that isn't public yet sits in /held, which git ignores. It shows up while developing,
// or in a build made with SHOW_DRAFTS=1. Everywhere else the site is built without it.
const drafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: drafts && existsSync("held")
      ? { "@/content/held/rows": "./held/rows.ts", "@/content/held/pages": "./held/pages.tsx" }
      : {},
  },
};

export default nextConfig;
