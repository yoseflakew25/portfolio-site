import { SITE_INFO } from "@/config/site"
import { getBlogPosts, getComponentDocs } from "@/features/doc/data/documents"

const allComponents = getComponentDocs()
const allPosts = getBlogPosts()

const content = `# ${SITE_INFO.name}

> Full-stack engineer portfolio and shadcn registry — production systems, venture tools, and polished product UI.

- [About](${SITE_INFO.url}/about.md): A quick intro, stack, and how to connect.
- [Experience](${SITE_INFO.url}/experience.md): Career highlights and key roles.
- [Education](${SITE_INFO.url}/education.md): Studies and what was built along the way.
- [Projects](${SITE_INFO.url}/projects.md): Selected projects that show skills and impact.
- [Recognition](${SITE_INFO.url}/recognition.md): Awards and certifications.
- [Components](${SITE_INFO.url}/components.md): Registry components with install instructions.
- [Blocks](${SITE_INFO.url}/blocks.md): Registry blocks by category.
- [Craft](${SITE_INFO.url}/craft.md): Interface and interaction demos.
- [Blog](${SITE_INFO.url}/blog.md): Blog posts, newest first.
- [Bookmarks](${SITE_INFO.url}/bookmarks.md): Recommended articles, courses, and tools.

## Components

${allComponents.map((item) => `- [${item.metadata.title}](${SITE_INFO.url}/components/${item.slug}.md): ${item.metadata.description}`).join("\n")}

## Blog

${allPosts.map((item) => `- [${item.metadata.title}](${SITE_INFO.url}/blog/${item.slug}.md): ${item.metadata.description}`).join("\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  })
}
