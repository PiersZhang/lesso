import { descriptions, topics } from "./details.js";

export const url = (slug) => `/${slug}.html`;
export const photo = (name) => `/images/${name}.webp`;

export const applications = [
  ["municipal", "Municipal Engineering", "city"],
  ["residential", "Building & Residential", "home"],
  ["agricultural", "Rural & Agricultural", "field"],
  ["industry", "Industry & Commerce", "pipes"],
  ["firefighting", "Firefighting Engineering", "towers"],
  ["gas", "Gas", "street"],
].map(([key, title, image]) => ({
  title,
  image,
  parent: "product/piping",
  slug: `product/${key}-pipes`,
  summary: descriptions[`${key}-pipes`],
}));

export const industries = [
  [
    "piping",
    "Pipe Industry",
    "pipes",
    "Browse LESSO pipes and fittings by application, from municipal water networks to building services, agriculture, industry, firefighting and gas.",
  ],
  [
    "building",
    "Building Materials & Home Improvement",
    "home",
    "LESSO’s building and home ranges include sanitary ware, kitchen cabinets, doors and windows, waterproofing materials and sealants.",
  ],
  [
    "environment",
    "Environmental Protection Industry",
    "water",
    "LESSO’s environmental services cover wastewater treatment, air pollution control, solid waste management, soil remediation and environmental testing.",
  ],
  [
    "energy",
    "New Energy Industry",
    "solar",
    "LESSO Solar provides photovoltaic modules, energy storage equipment and solar engineering services for residential and commercial applications.",
  ],
  [
    "others",
    "Others",
    "studio",
    "LESSO’s trading services support home furnishing showrooms and consumer malls, with a focus on Southeast Asia.",
  ],
].map(([key, title, image, summary]) => ({
  slug: `product/${key}`,
  parent: "product",
  title,
  image,
  summary,
  children: key === "piping" ? applications : undefined,
}));

export const groups = [
  [
    "about",
    "About LESSO",
    "campus",
    [
      ["introduction", "Group Profile", "campus"],
      ["strengths", "Group Strengths", "research"],
      ["brand-history", "History", "workshop"],
      ["brand", "Brand", "facade"],
      ["video", "Industry Slideshow", "skyline"],
      ["brand-honor", "Honours", "design"],
    ],
  ],
  ["product", "Industries", "pipes", []],
  [
    "service",
    "Services",
    "earth",
    [
      ["network", "Service Network", "earth"],
      ["contact", "Contact LESSO", "office"],
    ],
  ],
  [
    "information-centre",
    "Newsroom",
    "city",
    [["dynamic", "Group News", "city"]],
  ],
  [
    "investor-relations",
    "Investors",
    "towers",
    [
      ["affiche", "Announcements", "city"],
      ["report", "Financial Reports", "facade"],
      ["corporate-regulation", "Governance", "office"],
      ["stock", "Share Information", "street"],
      ["performance", "Financial Results", "london"],
      ["investor-consulting", "Investor Enquiries", "studio"],
    ],
  ],
  [
    "sustainability",
    "Sustainability",
    "valley",
    [
      ["overview-report", "Sustainability Reports", "wind"],
      ["esg-management", "ESG Management", "hills"],
      ["actions", "Our Actions", "forest"],
    ],
  ],
  [
    "join",
    "Careers",
    "team",
    [
      ["talent-recruitment", "Job Opportunities", "studio"],
      ["college", "LESSO College", "research"],
    ],
  ],
].map(([slug, title, image, links]) => ({
  slug,
  title,
  image,
  summary: descriptions[slug],
  children:
    slug === "product"
      ? industries
      : links.map(([key, title, image]) => ({
          slug: `${slug}/${key}`,
          parent: slug,
          summary: descriptions[key],
          title,
          image,
        })),
}));

export const resources = groups;
export const pages = [
  ...groups.flatMap(group => [group, ...group.children]),
  ...applications,
  {
    slug: "website-map",
    title: "Site Map",
    image: "facade",
    summary: "Explore the local product catalogue, company information and reports.",
  },
  {
    slug: "cookie-policy",
    title: "Privacy & Cookies",
    image: "water",
    summary:
      "Search runs locally in your browser. This directory sets no advertising or analytics cookies.",
  },
];
for (const page of pages) {
  if (!page.summary) throw new Error(`Missing summary for ${page.slug}`);
  const entries = topics[page.slug];
  if (!entries) continue;
  page.children = entries.map(([key, title, summary, image]) => ({
    parent: page.slug,
    slug: `${page.slug}/${key}`,
    title, summary, image: image || page.image,
  }));
  pages.push(...page.children);
}
export const directory = pages;
