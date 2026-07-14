export type Category =
  | "Wellness"
  | "Beauty"
  | "Home"
  | "Footwear"
  | "Beverage"
  | "Travel"
  | "Food"
  | "Process";

// Muted, desaturated per-category accents — categorical color-coding kept
// tasteful for a near-black system rather than the neon-saturated version
// this pattern usually takes (e.g. Leonardo.ai's tag palette).
export const categoryColors: Record<Category, string> = {
  Wellness: "#8FAF8A",
  Beauty: "#C98FA0",
  Home: "#C9A26B",
  Footwear: "#7FA9AD",
  Beverage: "#C97B63",
  Travel: "#A398C9",
  Food: "#C9A94A",
  Process: "#8A8A8A",
};

export type WorkVideo = {
  slug: string;
  brand: string;
  category: Category;
  src: string;
  poster: string;
};

export const workVideos: WorkVideo[] = [
  { slug: "ag1", brand: "AG1", category: "Wellness", src: "/videos/ag1.mp4", poster: "/posters/ag1.jpg" },
  { slug: "liquidiv", brand: "Liquid I.V.", category: "Wellness", src: "/videos/liquidiv.mp4", poster: "/posters/liquidiv.jpg" },
  { slug: "hatch-restore", brand: "Hatch Restore", category: "Wellness", src: "/videos/hatch-restore.mp4", poster: "/posters/hatch-restore.jpg" },
  { slug: "cerave", brand: "CeraVe", category: "Beauty", src: "/videos/cerave.mp4", poster: "/posters/cerave.jpg" },
  { slug: "olaplex-no3", brand: "Olaplex No.3", category: "Beauty", src: "/videos/olaplex-no3.mp4", poster: "/posters/olaplex-no3.jpg" },
  { slug: "ysl-jason", brand: "Yves Saint Laurent", category: "Beauty", src: "/videos/ysl-jason.mp4", poster: "/posters/ysl-jason.jpg" },
  { slug: "ysl-y", brand: "YSL Y", category: "Beauty", src: "/videos/ysl-y.mp4", poster: "/posters/ysl-y.jpg" },
  { slug: "dyson-airwrap", brand: "Dyson Airwrap", category: "Beauty", src: "/videos/dyson-airwrap.mp4", poster: "/posters/dyson-airwrap.jpg" },
  { slug: "hexclad", brand: "HexClad", category: "Home", src: "/videos/hexclad.mp4", poster: "/posters/hexclad.jpg" },
  { slug: "method", brand: "Method", category: "Home", src: "/videos/method.mp4", poster: "/posters/method.jpg" },
  { slug: "barkbright", brand: "Bark Bright", category: "Home", src: "/videos/barkbright.mp4", poster: "/posters/barkbright.jpg" },
  { slug: "newbalance-990", brand: "New Balance 990", category: "Footwear", src: "/videos/newbalance-990.mp4", poster: "/posters/newbalance-990.jpg" },
  { slug: "olipop", brand: "Olipop", category: "Beverage", src: "/videos/olipop.mp4", poster: "/posters/olipop.jpg" },
  { slug: "airbnb", brand: "Airbnb", category: "Travel", src: "/videos/airbnb.mp4", poster: "/posters/airbnb.jpg" },
  { slug: "doordash", brand: "DoorDash", category: "Food", src: "/videos/doordash.mp4", poster: "/posters/doordash.jpg" },
  { slug: "workflow-experiments", brand: "Pipeline experiment", category: "Process", src: "/videos/workflow-experiments.mp4", poster: "/posters/workflow-experiments.jpg" },
];

export const categories: Category[] = [
  "Wellness",
  "Beauty",
  "Home",
  "Footwear",
  "Beverage",
  "Travel",
  "Food",
  "Process",
];

export const portfolioDisclaimer =
  "All videos above are speculative demo work created to showcase the production pipeline — not affiliated with, sponsored by, or endorsed by the brands shown.";

export type Project = {
  index: string;
  title: string;
  description: string;
  tags: string[];
  stats: string[];
};

export const projects: Project[] = [
  {
    index: "01",
    title: "AI UGC hook testing system",
    description:
      "A repeatable creative pipeline for generating, editing, and testing native-feeling AI UGC ads across Meta campaigns.",
    tags: ["Arcads", "CapCut", "Meta"],
    stats: ["4–6 hook variants per script", "Same-day turnaround per batch"],
  },
  {
    index: "02",
    title: "Meta creative production pipeline",
    description:
      "Fast batches of authentic-feeling scripts, AI talent, edits, and variants designed to learn quickly without creator logistics.",
    tags: ["Hooks", "Variants", "Paid social"],
    stats: ["9+ product categories tested", "Zero creator shipping/scheduling"],
  },
  {
    index: "03",
    title: "Shopify landing page optimisation",
    description:
      "Conversion-focused landing pages for the traffic your ads create, aligning message, offer, load speed, and checkout intent.",
    tags: ["Shopify", "Funnel", "CRO"],
    stats: ["Built for sub-2s target load", "Message-to-offer audit included"],
  },
];

export type CaseStudy = {
  client: string;
  result: string;
  detail: string;
};

// Empty until a first real client result exists — see Results section empty state.
export const caseStudies: CaseStudy[] = [];

export const pricing = {
  startingAt: "$XXX/mo",
  note: "Final pricing depends on video volume and hook-variant count — exact figures confirmed on a call.",
};

export const calendarUrl = "https://cal.com/matthewdao";

export type WritingPost = {
  title: string;
  tag: string;
  minutes: number;
};

export const writingPosts: WritingPost[] = [
  { title: "What makes AI UGC feel native instead of synthetic", tag: "Creative", minutes: 4 },
  { title: "A practical hook testing cadence for Meta ads", tag: "Testing", minutes: 6 },
  { title: "Where ad creative and landing pages should meet", tag: "Funnel", minutes: 5 },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Results", href: "#results" },
  { label: "Bio", href: "#bio" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];
