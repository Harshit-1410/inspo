export const SITE = {
  name: "CloudBrick Studio",
  shortName: "CloudBrick",
  city: "Vadodara",
  region: "Gujarat",
  country: "India",
  locationLabel: "Vadodara, Gujarat, India",
  email: "cloudbrickstudio@gmail.com",
  tagline: "Digital solutions agency based in Vadodara, Gujarat.",
  year: "2026",
  metaTitle: "CloudBrick Studio — Web Development, Software, CRM & Automation in Vadodara",
  metaDescription:
    "CloudBrick Studio is a digital solutions agency based in Vadodara, Gujarat, helping businesses grow through website development, custom software, CRM solutions and business automation.",
} as const;

export const PILLARS = [
  {
    id: "pillar-web",
    title: "Website Builds",
    description:
      "Fast, responsive websites crafted with clean architecture, sharp typography and clear paths from first visit to real inquiry.",
    micro: "Engineered as a system,\nnot a template",
    image: "/images/pillar-web.jpg",
    alt: "Minimalist laptop on a warm travertine studio desk in morning daylight",
  },
  {
    id: "pillar-software",
    title: "Built to Scale",
    description:
      "Tailored web applications and internal tools shaped around how your team actually works, built to stay maintainable as you grow.",
    micro: "Engineered as a system,\nnot a template",
    image: "/images/pillar-software.jpg",
    alt: "Warm walnut studio desk with matte monitor and architectural notebooks",
  },
  {
    id: "pillar-crm",
    title: "Smart Systems",
    description:
      "Structured lead pipelines, connected tools and reliable workflow automation that cut manual follow-up across sales and operations.",
    micro: "Engineered as a system,\nnot a template",
    image: "/images/pillar-crm.jpg",
    alt: "Minimalist walnut conference room with cream chairs and soft window light",
  },
] as const;

export const JOURNEY_STOPS = [
  { label: "01 Discovery", detail: "Goals & Audit" },
  { label: "02 Architecture", detail: "Scope & UX" },
  { label: "03 Build", detail: "Web & Apps" },
  { label: "04 Automation", detail: "CRM & Flows" },
  { label: "05 Launch", detail: "Handover" },
] as const;

export const SERVICES = [
  {
    id: "websites",
    title: "Websites & Stores",
    focusLabel: "Focus",
    focusValue: "Web",
    builtLabel: "Built for",
    builtValue: "Speed — SEO",
    description:
      "Marketing sites, service portals and storefronts engineered with clean code and responsive craft.",
    cta: "Explore Websites",
    image: "/images/service-web.jpg",
    alt: "Tall minimalist studio desk beside sheer linen curtain and arched plaster wall",
  },
  {
    id: "software",
    title: "Custom Software",
    focusLabel: "Focus",
    focusValue: "Apps",
    builtLabel: "Built for",
    builtValue: "Teams — Ops",
    description:
      "Internal dashboards, client portals and tailored software aligned directly to your daily workflows.",
    cta: "Explore Software",
    image: "/images/service-software.jpg",
    alt: "Minimalist travertine and walnut studio shelving with desktop display silhouette",
  },
  {
    id: "crm",
    title: "CRM & Automation",
    focusLabel: "Focus",
    focusValue: "Systems",
    builtLabel: "Built for",
    builtValue: "Leads — Scale",
    description:
      "CRM pipelines, integrations and automated follow-ups that keep every inquiry moving without friction.",
    cta: "Explore CRM",
    image: "/images/pillar-crm.jpg",
    alt: "Calm agency consultation lounge with cream linen armchairs and travertine table",
  },
] as const;

export const CAPABILITIES = [
  {
    id: "cap-web",
    tab: "Web Development",
    heading:
      "Responsive websites and landing pages engineered for fast load times, clear hierarchy and steady conversions across every screen.",
    image: "/images/cap-websites.jpg",
    alt: "Dusk wide view of minimalist architectural studio with glowing bronze-framed windows",
  },
  {
    id: "cap-software",
    tab: "Custom Software",
    heading:
      "Purpose-built web apps and operational tools designed around your exact business logic without bloated extras.",
    image: "/images/pillar-software.jpg",
    alt: "Mood-lit walnut and stone engineering studio at evening",
  },
  {
    id: "cap-crm",
    tab: "CRM Solutions",
    heading:
      "Structured customer databases, deal pipelines and lead routing tailored to how your sales team actually closes.",
    image: "/images/pillar-crm.jpg",
    alt: "Evening executive strategy room with monolithic warm limestone conference table",
  },
  {
    id: "cap-automation",
    tab: "Workflow Automation",
    heading:
      "Automated alerts, invoicing syncs, lead capture and routine tasks that remove hours of repetitive manual work.",
    image: "/images/quote-studio.jpg",
    alt: "Minimalist travertine studio colonnade with warm recessed evening lighting",
  },
  {
    id: "cap-integrations",
    tab: "API Integrations",
    heading:
      "Connecting websites, payment gateways, WhatsApp, email and internal tools into one reliable flow of data.",
    image: "/images/cap-integrations.jpg",
    alt: "Minimalist architectural studio courtyard glowing softly at twilight",
  },
] as const;

export const CRAFT_SLIDES = [
  {
    id: "craft-1",
    image: "/images/craft-slider-2.jpg",
    alt: "Wide sunlit studio design table with oak chairs and arched plaster wall",
  },
  {
    id: "craft-2",
    image: "/images/quote-studio.jpg",
    alt: "Architectural travertine studio courtyard with warm afternoon light",
  },
] as const;

export const STUDIO_FACTS = [
  {
    heading: "Practice",
    value: "CloudBrick Studio",
    detail: null,
  },
  {
    heading: "Location",
    value: "Vadodara, Gujarat, India",
    detail: null,
  },
  {
    heading: "Direct Contact",
    value: "cloudbrickstudio@gmail.com",
    detail:
      "Every project starts with a straightforward scope conversation covering goals, timeline, integrations and handover. No unnecessary layers between your team and the people building the work.",
  },
  {
    heading: "2026",
    value: null,
    detail:
      "Currently accepting new builds across website development, custom software, CRM implementation and business workflow automation for growing teams.",
  },
] as const;
