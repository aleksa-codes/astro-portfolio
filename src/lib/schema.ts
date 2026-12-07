import type { CollectionEntry } from "astro:content"
import type { BlogPosting, Graph, Person, Thing, WebSite } from "schema-dts"

export const SITE_NAME = "aleksa.codes"
export const SITE_DESCRIPTION =
  "CS graduate and web developer specializing in performance optimization, clean UI design, and scalable architecture. Explore my work and get in touch."

export function getSiteUrl(site: URL | undefined, fallback: URL) {
  return new URL("/", site ?? fallback).toString()
}

export function getPageUrl(siteUrl: string, pathname: string) {
  const path = pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`
  return new URL(path, siteUrl).toString()
}

export function getSchemaIds(siteUrl: string) {
  return {
    personId: new URL("/#person", siteUrl).toString(),
    websiteId: new URL("/#website", siteUrl).toString(),
  }
}

export function buildSiteGraph({
  siteUrl,
  personImage,
  pageNodes = [],
}: {
  siteUrl: string
  personImage: string
  pageNodes?: Thing[]
}): Graph {
  const { personId, websiteId } = getSchemaIds(siteUrl)

  const person: Person = {
    "@type": "Person",
    "@id": personId,
    name: "Aleksa",
    url: siteUrl,
    image: personImage,
    jobTitle: "Full-Stack Web Developer",
    description:
      "Full-stack web developer focused on performance, accessibility, and clean UI.",
    email: "hello@aleksa.codes",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Belgrade",
      addressCountry: "RS",
    },
    sameAs: [
      "https://github.com/aleksa-codes",
      "https://discordapp.com/users/1078249969775038514",
    ],
    knowsAbout: [
      "Web development",
      "TypeScript",
      "React",
      "Astro",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "AI integrations",
      "Performance optimization",
      "Accessibility",
    ],
  }

  const website: WebSite = {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Person",
      "@id": personId,
    },
    inLanguage: "en",
  }

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, ...pageNodes],
  }
}

export function buildBlogPostingSchema({
  post,
  postUrl,
  siteUrl,
  imageUrl,
}: {
  post: CollectionEntry<"blog">
  postUrl: string
  siteUrl: string
  imageUrl?: string
}): BlogPosting {
  const { personId, websiteId } = getSchemaIds(siteUrl)

  return {
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    headline: post.data.title,
    description: post.data.description,
    url: postUrl,
    datePublished: post.data.date.toISOString(),
    author: {
      "@type": "Person",
      "@id": personId,
      name: post.data.author,
    },
    publisher: {
      "@type": "Person",
      "@id": personId,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": websiteId,
    },
    inLanguage: "en",
    ...(imageUrl
      ? { image: imageUrl }
      : post.data.thumbnail
        ? { image: new URL(post.data.thumbnail.src, siteUrl).toString() }
        : {}),
    ...(post.data.tags.length > 0
      ? { keywords: post.data.tags.join(", ") }
      : {}),
  }
}
