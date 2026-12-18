import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { AtSign } from "lucide-react";
import { LinkedInIcon } from "@/icons/LinkedinIcon";

export const socials = [
  {
    name: "Email",
    href: "mailto:felxnguyen03@proton.me",
    icon: AtSign,
  },
  {
    name: "GitHub",
    href: "https://github.com/ifelx74",
    icon: SiGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/quangnguyenduy03/",
    icon: LinkedInIcon,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/ifelx74",
    icon: SiX,
  },
];

export const pages = {
  personal: [
    { name: "blog", href: "/blog" },
    { name: "about me", href: "/about" },
    { name: "projects", href: "/projects" },
  ],
  explore: [
    { name: "home", href: "/" },
    { name: "work", href: "/work" },
  ],
  meta: [{ name: "sitemap", href: "/sitemap.xml" }],
};
