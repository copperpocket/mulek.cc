import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export const prerender = true;

export async function GET(context) {
  const projects = (await getCollection("projects")).map((project) => ({
    title: project.data.title,
    description: project.data.description,
    pubDate: project.data.pubDate,
    categories: [project.data.category, ...project.data.tags],
    link: `/projects/${project.slug}`,
  }));

  return rss({
    title: "mulek.cc",
    description: "Project write-ups on homelab infrastructure, self-hosting, and development by Michael Mulek.",
    site: context.site,
    trailingSlash: false,
    items: projects.sort(
      (a, b) =>
        b.pubDate.valueOf() - a.pubDate.valueOf() ||
        b.link.localeCompare(a.link, undefined, { numeric: true }),
    ),
  });
}
