import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";

export interface ProjectItem {
  title: string;
  description: string;
  imageId: string;
  badge: ReactElement[];
  link?: string;
  // blogLink?: string;
  repo?: string;
  unmaintained?: boolean;
}

export const productionProjectMetaData = {
  title: "Production projects",
  description:
    "Production projects are systems I built and maintain that are running for real users.",
};

export const productionProjects: ProjectItem[] = [
  {
    title: "VTI Workplace",
    description:
      "An enterprise social media platform with chat, video, and groups for internal company communication.",
    imageId: "/images/workplace.jpg",
    badge: [
      <Badge key="Workplace">Workplace</Badge>,
      <Badge key="social-media">Social Media</Badge>,
      <Badge key="enterprise">Enterprise</Badge>,
    ],
  },
  {
    title: "VCopilot",
    description:
      "An AI coding assistant that suggests code, plans tasks, and automates development workflows. It reads your codebase and edits across multiple files and tools.",
    imageId: "/images/copilot.png",
    badge: [
      <Badge key="ai">AI</Badge>,
      <Badge key="copilot">Copilot</Badge>,
      <Badge key="tool">Tool</Badge>,
    ],
  },
  {
    title: "Vlearning",
    description:
      "An internal learning platform used at VTI for employee training. It includes guides, sample projects, and learning roadmaps.",
    imageId: "/images/e-learning.jpg",
    badge: [
      <Badge key="learning">Learning</Badge>,
      <Badge key="internal">Internal</Badge>,
      <Badge key="tool">Tool</Badge>,
    ],
  },
];

export const sideProjectMetaData = {
  title: "Side projects",
  description:
    "Side projects are small tools and experiments I build to learn new technologies and test ideas outside production work.",
};

export const sideProjects: ProjectItem[] = [
  {
    title: "Nanoboard",
    description:
      "An open-source, local-first task manager with Kanban boards, an infinite whiteboard, calendar, and sticky notes. All data stays in your browser via IndexedDB.",
    imageId: "/images/nanoboard.jpg",
    badge: [
      <Badge key="local-first">Local-First</Badge>,
      <Badge key="productivity">Productivity</Badge>,
      <Badge key="open-source">Open Source</Badge>,
    ],
    repo: "https://github.com/ifelx74/nanoboard",
    link: "https://nanoboard.fyi",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "My personal portfolio website built with Next.js to list my projects, skills, and blog posts.",
    imageId: "/images/portfolio.png",
    badge: [
      <Badge key="portfolio">Portfolio</Badge>,
      <Badge key="personal">Personal</Badge>,
    ],
    repo: "https://github.com/ifelx74/i.Felx",
    link: "https://ifelx.pages.dev",
  },
  {
    title: "Ebook Reader App",
    description:
      "An Android eBook reader app built with Java and Firebase where users can read and manage their eBook collection. This school project got me into mobile development.",
    imageId: "/images/ebook-app.webp",
    badge: [
      <Badge key="ebook">eBook</Badge>,
      <Badge key="android">Android</Badge>,
      <Badge key="firebase">Firebase</Badge>,
    ],
    repo: "https://github.com/ifelx74/EbookReaderApp",
    unmaintained: true,
  },
];
