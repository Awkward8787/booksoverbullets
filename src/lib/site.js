export const siteName = "Books Over Bullets";

export const nav = [
  { href: "/about/", label: "About" },
  { href: "/programs/", label: "Programs" },
  { href: "/projects/", label: "Projects" },
  { href: "/notes/", label: "Notes" },
  { href: "/get-involved/", label: "Get involved" },
  { href: "/contact/", label: "Contact" },
  { href: "/shop/", label: "Shop" },
  { href: "/donate/", label: "Donate", emphasis: true },
];

export function isCurrent(href, path) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(href);
}
