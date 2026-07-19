import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, OWNER } from "@/lib/constants";

export function JsonLdWebsite() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon`,
        description: SITE_DESCRIPTION,
        founder: {
          "@type": "Person",
          name: OWNER.name,
          url: OWNER.githubUrl,
          sameAs: [OWNER.githubUrl, OWNER.linkedinUrl, OWNER.repoUrl],
        },
        sameAs: [OWNER.repoUrl, OWNER.githubUrl, OWNER.linkedinUrl],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: OWNER.name,
        url: OWNER.githubUrl,
        sameAs: [OWNER.githubUrl, OWNER.linkedinUrl],
        jobTitle: "Software Engineer",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        author: { "@id": `${SITE_URL}/#person` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/jobs?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function JsonLdBreadcrumb({
  items,
}: {
  items: Array<{ name: string; url: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
