export type WorkHistoryType = {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  location: string;
  description: Array<string>;
  contributions: Array<string>;
  tags: string[];
};

export const workHistory: Array<WorkHistoryType> = [
  {
    company: "VTI Group",
    role: "Software Engineer",
    startDate: "October, 2024",
    location: "Ha Noi, Vietnam",
    description: [
      "VTI is a technology company operating in Vietnam, Japan, South Korea, and Southeast Asia. It builds software and AI systems for enterprise clients.",
      "I joined VTI as a Software Engineer intern and became a full-time engineer. I build and maintain internal tools and client-facing products with cross-functional teams.",
    ],
    contributions: [
      "Developed and maintained an internal social media platform used by over <b>1,800 employees</b>. Replacing third-party communication tools saved the company about <b>$10,000</b> per month.",
      "Built internal AI <b>copilot</b> tools that help engineers plan, code, test, and deploy software.",
      "Built an AI monitoring dashboard tracking model performance and over 300M monthly tokens across more than <b>30 teams</b> for local and commercial LLMs.",
      "Reviewed code and mentored other developers.",
    ],
    tags: [
      "Node.js",
      "React",
      "TypeScript",
      "Cloud",
      "PostgreSQL",
      "AI",
      "Astro",
      "NestJS",
      "ElasticSearch",
      "Redis",
      "Docker",
      "Couchbase",
      "CI-CD",
    ],
  },
  {
    role: "IELTS Tutor",
    company: "Kim IELTS",
    startDate: "July, 2024",
    location: "Ha Noi, Vietnam",
    description: [
      "Kim IELTS is an English language center focused on IELTS preparation, with a silver partnership with the <a href='https://www.britishcouncil.org/' target='_blank' class='hover:underline text-primary font-bold'>British Council</a>.",
      "Though this role had nothing to do with software engineering, it was my first job and I am proud of it. It improved my English and let me help students improve theirs.",
    ],
    contributions: [
      "Helped more than <b>50 students</b> reach their target IELTS scores through one-on-one tutoring and study plans.",
      "Wrote lesson materials and practice exercises for IELTS preparation.",
      "Taught classes and received positive student feedback on teaching methods.",
    ],
    tags: ["First Job", "IELTS", "Tutoring", "Education"],
  },
];
