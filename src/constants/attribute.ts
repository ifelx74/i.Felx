export type Attribute = Array<{
  name: string;
  links: Array<
    | {
        type: "showcase";
        label: string;
        url: string;
        description: string;
      }
    | {
        type: "inspiration";
        label: string;
        url: string;
        description?: string;
      }
  >;
}>;

export const attributes: Attribute = [
  {
    name: "Inspiration & Open Source",
    links: [
      {
        type: "inspiration",
        label: "hexaa.sh",
        url: "https://hexaa.sh/",
        description:
          "Thanks to hexaa for open-sourcing his work. This portfolio follows the layout and design of hexaa.sh closely.",
      },
      {
        type: "inspiration",
        label: "kamranahmed.info",
        url: "https://kamranahmed.info/",
        description:
          "Kamran's personal website inspired how I present my work experience.",
      },
    ],
  },
  {
    name: "Stacks & Technologies",
    links: [
      {
        type: "showcase",
        label: "next.js",
        url: "https://nextjs.org/",
        description:
          "I do not usually like Next.js, but I gave it a try for this site.",
      },
      {
        type: "showcase",
        label: "fumadocs",
        url: "https://fumadocs.dev",
        description:
          "The main reason I chose Next.js is that Fumadocs looks great.",
      },
      {
        type: "showcase",
        label: "tailwindcss",
        url: "https://tailwindcss.com/",
        description:
          "I have used Tailwind CSS for a long time and do not plan to switch to another CSS framework soon. Even so, you still need vanilla CSS.",
      },
    ],
  },
  {
    name: "Design & UI Libraries",
    links: [
      {
        type: "showcase",
        label: "shadcn-ui",
        url: "https://shadcn.com/",
        description:
          "If you dislike it, give it a try anyway. It is the easiest and most flexible UI library I have used.",
      },
    ],
  },
];
