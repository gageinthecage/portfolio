"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  ["/experience", "Experience"],
  ["/projects", "Projects"],
  ["/research", "Research"],
  ["/about", "About"],
] as const;

export default function Nav({ name, resume }: { name: string; resume: string }) {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      <Link className="me" href="/" aria-current={path === "/" ? "page" : undefined}>{name}</Link>
      {tabs.map(([href, label]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined}>
          {label}
        </Link>
      ))}
      <a href={resume}>Résumé</a>
    </nav>
  );
}
