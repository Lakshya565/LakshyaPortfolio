import type { SiteProfile, SocialLink } from "@/types/content";

export const siteProfile = {
  name: "Lakshya Agarwal",
  headline: "I make computers do useful things in the real world.",
  shortIntro:
    "Studying Computer Engineering at UIUC, building software, hardware, and AI systems that survive contact with real people and real constraints. Previously interned at Cisco as a Software Engineer on the Industrial IoT team.",
  location: "University of Illinois Urbana-Champaign",
} as const satisfies SiteProfile;

export const socialLinks = [
  {
    kind: "github",
    label: "GitHub",
    status: "published",
    href: "https://github.com/Lakshya565",
  },
  {
    kind: "linkedin",
    label: "LinkedIn",
    status: "published",
    href: "https://www.linkedin.com/in/lakshya-agarwal-b43515317/",
  },
  {
    kind: "email",
    label: "Email",
    status: "published",
    href: "mailto:lakshya6@illinois.edu",
  },
] as const satisfies readonly SocialLink[];
