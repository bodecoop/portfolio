export const links = {
  about: "/about",
  linkedin: "https://www.linkedin.com/in/bode-cooper/",
  email: "mailto:cooperbode05@gmail.com",
  resume: "/resume.pdf",
} as const;

/**
 * Attributes for a link that isn't an in-app page (web, mailto, or a file in public/).
 * Those must be a plain <a>: next/link would try to prefetch and client-route them.
 * Returns null for in-app pages.
 */
export function externalLinkProps(href: string) {
  if (href.startsWith("mailto:")) return {};
  if (/^https?:\/\//.test(href) || /\.[a-z0-9]+$/i.test(href)) {
    return { target: "_blank", rel: "noopener noreferrer" } as const;
  }
  return null;
}
