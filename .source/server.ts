// @ts-nocheck
import { frontmatter as __fd_glob_2 } from "../src/content/blogs/nextjs-cloudflare-pages-guide.mdx?collection=blog&only=frontmatter"
import { frontmatter as __fd_glob_1 } from "../src/content/blogs/claude-certified-architect-foundations.mdx?collection=blog&only=frontmatter"
import { frontmatter as __fd_glob_0 } from "../src/content/blogs/blog-guide.mdx?collection=blog&only=frontmatter"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const blog = await create.docLazy("blog", "src/content/blogs", {"blog-guide.mdx": __fd_glob_0, "claude-certified-architect-foundations.mdx": __fd_glob_1, "nextjs-cloudflare-pages-guide.mdx": __fd_glob_2, }, {"blog-guide.mdx": () => import("../src/content/blogs/blog-guide.mdx?collection=blog"), "claude-certified-architect-foundations.mdx": () => import("../src/content/blogs/claude-certified-architect-foundations.mdx?collection=blog"), "nextjs-cloudflare-pages-guide.mdx": () => import("../src/content/blogs/nextjs-cloudflare-pages-guide.mdx?collection=blog"), });