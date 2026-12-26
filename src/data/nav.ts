// The menu. It changes only when a page is added or removed, so it lives in code.
// A `children` list nests related pages under their parent (the consortium is part of the project).
export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const nav: NavItem[] = [
  { href: "/project/", label: "Project", children: [{ href: "/consortium/", label: "Consortium" }] },
  { href: "/use-cases/", label: "Use cases" },
  { href: "/ecosystem/", label: "Ecosystem" },
  { href: "/news/", label: "News" },
  { href: "/resources/", label: "Resources", children: [
    { href: "/resources/platform/", label: "AI platform" },
    { href: "/resources/results/", label: "Results" },
    { href: "/resources/deliverables/", label: "Deliverables" },
    { href: "/resources/kit/", label: "Press kit" },
  ] },
  { href: "/contact/", label: "Contact" },
];

// The flat list for the footer, which splits it into columns
export const navFlat = nav.flatMap((l) => (l.children ? [{ href: l.href, label: l.label }, ...l.children] : [{ href: l.href, label: l.label }]));
