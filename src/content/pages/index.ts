import type { ComponentType } from "react";
import held from "@/content/held/pages";
import civilflow from "./civilflow";
import radar from "./radar";

// The full page for each piece in work.ts, by slug.
export const pages: Record<string, ComponentType> = { civilflow, radar, ...held };
