import { LanguagesTools } from "@/components/LanguageTools";
import * as icon from "@icons-pack/react-simple-icons";
import { CustomIcons } from "@/components/icons";

export interface ToolItem {
  name: string;
  Icon: React.ComponentType<{ className?: string; size?: number | string }>;
  hex: string;
  classNames?: {
    icon?: string;
    container?: string;
  };
}

export const frontendTools: ToolItem[] = [
  { name: "TypeScript", Icon: icon.SiTypescript, hex: icon.SiTypescriptHex },
  { name: "React", Icon: icon.SiReact, hex: icon.SiReactHex },
  {
    name: "Astro",
    Icon: icon.SiAstro,
    hex: icon.SiAstroHex,
    classNames: {
      icon: "group-hover:invert dark:group-hover:invert-0",
    },
  },
  { name: "Redux", Icon: icon.SiRedux, hex: icon.SiReduxHex },
  {
    name: "Tailwind CSS",
    Icon: icon.SiTailwindcss,
    hex: icon.SiTailwindcssHex,
  },
];

export const backendTools: ToolItem[] = [
  {
    name: "CouchDB",
    Icon: icon.SiCouchbase,
    hex: icon.SiCouchbaseHex,
    classNames: {
      icon: "group-hover:invert dark:group-hover:invert-0",
    },
  },
  { name: "Node.js", Icon: icon.SiNodedotjs, hex: icon.SiNodedotjsHex },
  { name: "TypeScript", Icon: icon.SiTypescript, hex: icon.SiTypescriptHex },
  { name: "NestJS", Icon: icon.SiNestjs, hex: icon.SiNestjsHex },
  { name: "PostgreSQL", Icon: icon.SiPostgresql, hex: icon.SiPostgresqlHex },
  {
    name: "Drizzle ORM",
    Icon: icon.SiDrizzle,
    hex: icon.SiDrizzleHex,
    classNames: {
      icon: "dark:group-hover:invert",
    },
  },
];

export const cloudTools: ToolItem[] = [
  { name: "Docker", Icon: icon.SiDocker, hex: icon.SiDockerHex },
  // { name: "AWS", Icon: CustomIcons.aws, hex: "#FF9900" },
  {
    name: "Google Cloud",
    Icon: icon.SiGooglecloud,
    hex: icon.SiGooglecloudHex,
  },
  { name: "Git", Icon: icon.SiGit, hex: icon.SiGitHex },
  {
    name: "GitHub Actions",
    Icon: icon.SiGithubactions,
    hex: icon.SiGithubactionsHex,
  },
  {
    name: "Nginx",
    Icon: icon.SiNginx,
    hex: icon.SiNginxHex,
  }
];

export const mobileTools: ToolItem[] = [
  { name: "React Native", Icon: icon.SiReact, hex: icon.SiReactHex },
  {
    name: "Expo",
    Icon: CustomIcons.expo,
    hex: "#000020",
    classNames: {
      icon: "group-hover:invert-0 dark:group-hover:invert",
    },
  },
];

export const skillsContent: Record<
  string,
  {
    title: string;
    element: React.ReactNode;
  }
> = {
  frontend: {
    title: "Frontend Development",
    element: (
      <div className="flex flex-col gap-6">
        <p className="text-muted-foreground">
          I build responsive user interfaces using the React ecosystem and
          component-driven architecture.
        </p>
        <LanguagesTools
          items={frontendTools}
          variant="default"
          className="justify-center"
        />
      </div>
    ),
  },
  backend: {
    title: "Backend Development",
    element: (
      <div className="flex flex-col gap-6">
        <p className="text-muted-foreground">
          I build server-side applications and APIs with Node.js, working with
          both SQL and NoSQL databases.
        </p>
        <LanguagesTools items={backendTools} className="justify-center" />
      </div>
    ),
  },
  cloud: {
    title: "Cloud & DevOps",
    element: (
      <div className="flex flex-col gap-6">
        <p className="text-muted-foreground">
          I deploy and manage applications in the cloud using Docker containers,
          Google Cloud, and CI/CD pipelines.
        </p>
        <LanguagesTools
          items={cloudTools}
          variant="default"
          className="justify-center"
        />
      </div>
    ),
  },
  mobile: {
    title: "Mobile Development",
    element: (
      <div className="flex flex-col gap-6">
        <p className="text-muted-foreground">
          I build cross-platform mobile applications for iOS and Android using
          React Native and Expo.
        </p>
        <LanguagesTools
          items={mobileTools}
          variant="default"
          className="justify-center"
        />
      </div>
    ),
  },
};
