import { siteConfig } from "@/config/site";

export interface JsonLdFaqItem {
  question: string;
  answer: string;
}

interface JsonLdProps {
  type?: "website" | "service" | "breadcrumbs" | "faq" | "about";
  breadcrumbs?: Array<{ name: string; item: string }>;
  serviceName?: string;
  serviceDescription?: string;
  servicePath?: string;
  faqs?: JsonLdFaqItem[];
}

export function JsonLd({
  type = "website",
  breadcrumbs,
  serviceName,
  serviceDescription,
  servicePath = "/personal-training",
  faqs,
}: JsonLdProps) {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");
  const orgId = `${baseUrl}/#organization`;
  const coachId = `${baseUrl}/#coach`;
  const websiteId = `${baseUrl}/#website`;
  const sameAs = [siteConfig.social.instagramUrl, siteConfig.social.facebookUrl].filter(
    (url): url is string => Boolean(url && url.trim())
  );

  if (type === "service" && serviceName) {
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${baseUrl}${servicePath}#service`,
      name: serviceName,
      description: serviceDescription ?? siteConfig.description,
      url: `${baseUrl}${servicePath}`,
      provider: { "@id": orgId },
      areaServed: {
        "@type": "City",
        name: "Doha",
        containedInPlace: { "@type": "Country", name: "Qatar" },
      },
      serviceType: "In-Home Personal Fitness & Strength Training",
      audience: {
        "@type": "PeopleAudience",
        suggestedGender: "female",
      },
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    );
  }

  if (type === "breadcrumbs" && breadcrumbs && breadcrumbs.length > 0) {
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: crumb.item === "/" ? baseUrl : `${baseUrl}${crumb.item}`,
      })),
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    );
  }

  if (type === "faq" && faqs && faqs.length > 0) {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    );
  }

  if (type === "about") {
    const aboutSchema = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": `${baseUrl}/about#webpage`,
      url: `${baseUrl}/about`,
      name: `About ${siteConfig.coachName} | ${siteConfig.businessName}`,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": coachId },
      about: { "@id": orgId },
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
    );
  }

  // Root @graph linking LocalBusiness/SportsActivityLocation, Person (Coach), and WebSite
  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SportsActivityLocation",
        "@id": orgId,
        name: siteConfig.businessName,
        alternateName: `${siteConfig.coachName} Coaching`,
        description: siteConfig.description,
        url: baseUrl,
        email: siteConfig.contactEmail,
        telephone: siteConfig.phoneNumber,
        ...(sameAs.length > 0 ? { sameAs } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Doha",
          addressCountry: "QA",
        },
        areaServed: {
          "@type": "City",
          name: "Doha",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "06:00",
            closes: "19:30",
          },
        ],
        founder: { "@id": coachId },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "In-Home Women's Personal Training Offerings",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "One-to-One In-Home Personal Training",
                description:
                  "Private personal strength training and body recomposition delivered directly to your home in Doha.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "IFBB Elite Pro Posing & Technique",
                description:
                  "Stage posing routines, posture alignment, and core stabilization coached privately in-home.",
              },
            },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": coachId,
        name: siteConfig.coachName,
        jobTitle: "Founder & Head Coach (IFBB Elite Pro Athlete)",
        worksFor: { "@id": orgId },
        ...(sameAs.length > 0 ? { sameAs } : {}),
        knowsAbout: [
          "One-to-One In-Home Personal Training",
          "Women's Strength Coaching",
          "Progressive Resistance Training",
          "Body Recomposition",
          "IFBB Elite Pro Posing",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.businessName,
        url: baseUrl,
        inLanguage: "en",
        description: siteConfig.description,
        publisher: { "@id": orgId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
    />
  );
}
