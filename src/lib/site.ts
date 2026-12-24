/**
 * Site-wide facts. A `null` link is a placeholder: add the real URL here and
 * every button that uses it starts working.
 */
export const site = {
  name: "EL-J Diaz",
  email: "elmaliajanediaz@gmail.com",
  status: "Open to full-stack roles and freelance design",
  links: {
    linkedin: null as string | null,
    github: null as string | null,
    behance: null as string | null,
  },
  /** e.g. "/resume.pdf" once the file is in public/ */
  resumeUrl: null as string | null,
};

export const defaultMail = {
  subject: "Let's build something",
  body: "Hi El-J,\n\nWe have a role / project we'd like to talk about...",
};

export function mailtoHref(subject = defaultMail.subject, body = defaultMail.body) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
