import { about, contact, site, skills } from "@/content";
import { type Language, pathFor } from "@/translations/languages";

/** Tells search engines who the site is about. Everything in it is also written on the page. */
export function StructuredData({ language, description }: { language: Language; description: string }) {
  const person = `${site.url}/#person`;
  const website = `${site.url}/#website`;
  const page = site.url + pathFor(language);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": person,
        name: site.name,
        url: `${site.url}/`,
        image: `${site.url}/images/kabeer-chaturvedi.jpg`,
        jobTitle: site.jobTitle,
        worksFor: { "@type": "Organization", name: about.company },
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        knowsAbout: skills.flatMap((group) => group.items),
        sameAs: contact.links.map((link) => link.href).filter((href) => href.startsWith("https://")),
      },
      { "@type": "WebSite", "@id": website, name: site.name, url: `${site.url}/`, publisher: { "@id": person } },
      {
        "@type": "WebPage",
        "@id": `${page}#page`,
        url: page,
        description,
        inLanguage: language,
        isPartOf: { "@id": website },
        about: { "@id": person },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
