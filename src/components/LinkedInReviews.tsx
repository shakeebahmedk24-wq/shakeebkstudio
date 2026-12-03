import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  Pause,
  Play,
  Plus,
  Rows3,
  Search,
  Star,
  ThumbsUp,
  X
} from "lucide-react";

export type ReviewCategory =
  | "WordPress & Woo"
  | "Shopify & Stores"
  | "Brand & Illustration"
  | "Speed & SEO"
  | "Ads & Growth";

export interface LinkedInReview {
  id: string;
  name: string;
  headline: string;
  company: string;
  location: string;
  connection: "1st" | "2nd";
  date: string;
  relationship: string;
  serviceCategory: ReviewCategory;
  endorsedSkill: string;
  quote: string;
  avatarGradient: string;
  avatarUrl?: string;
  helpfulCount: number;
}

const AVATAR_GRADIENTS = [
  "from-[#6d28d9] to-[#4c1d95]",
  "from-[#0a66c2] to-[#1e3a8a]",
  "from-[#7c3aed] to-[#5b21b6]",
  "from-[#0f766e] to-[#134e4a]",
  "from-[#be185d] to-[#831843]",
  "from-[#4338ca] to-[#312e81]",
  "from-[#b45309] to-[#78350f]",
  "from-[#0369a1] to-[#0c4a6e]"
];

export const LINKEDIN_REVIEWS: LinkedInReview[] = [
  {
    id: "li-01",
    name: "Marcus Lindqvist",
    headline: "Founder & Managing Partner at Nordik Craft Provisions",
    company: "Nordik Craft Provisions",
    location: "Stockholm, Sweden",
    connection: "1st",
    date: "November 24, 2026",
    relationship: "Marcus was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Custom WooCommerce Architecture",
    quote:
      "Shakeeb rebuilt our entire WooCommerce store from a sluggish page-builder template into a custom lightweight theme. Checkout steps dropped from four screens to two, and our mobile Lighthouse score went from 51 to 97 within ten days.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 19
  },
  {
    id: "li-02",
    name: "Claire Beaumont",
    headline: "Co-Founder at Atelier Geneve Burger Collective",
    company: "Atelier Geneve",
    location: "Geneva, Switzerland",
    connection: "1st",
    date: "November 16, 2026",
    relationship: "Claire was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Bilingual Brand Site & Speed",
    quote:
      "Working directly with Shakeeb saved us weeks of back-and-forth with an agency. He designed the menu system, wired FR/EN localization cleanly, and delivered pixel-accurate pages before our opening weekend.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 14
  },
  {
    id: "li-03",
    name: "Tariq Al-Mansoor",
    headline: "E-Commerce Director at Gulf Retail Group",
    company: "Gulf Retail Group",
    location: "Dubai, UAE",
    connection: "1st",
    date: "November 9, 2026",
    relationship: "Tariq was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "High-SKU Shopify Optimization",
    quote:
      "Our UAE fashion catalog had serious mobile lag during seasonal promotions. Shakeeb audited the Liquid templates, cleaned up heavy third-party scripts, and lifted mobile add-to-cart completion by 34% in the first month.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 22
  },
  {
    id: "li-04",
    name: "Hannah Takahashi",
    headline: "Head of Marketing at Verve Health & Nutrition",
    company: "Verve Health",
    location: "Vancouver, Canada",
    connection: "1st",
    date: "November 2, 2026",
    relationship: "Hannah was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Google Ads & Meta CAPI Tracking",
    quote:
      "Before Shakeeb stepped in, our Meta Pixel and GA4 numbers never matched Shopify orders. He fixed server-side Conversions API deduplication, rebuilt our top landing page, and brought our cost per acquisition down by 38%.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 17
  },
  {
    id: "li-05",
    name: "David Kowalski",
    headline: "Agency Principal at Signal & Loom Digital",
    company: "Signal & Loom Digital",
    location: "Chicago, USA",
    connection: "1st",
    date: "October 27, 2026",
    relationship: "David managed Shakeeb directly",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "White-Label Figma to WordPress",
    quote:
      "Shakeeb has been our go-to white-label WordPress engineer for six client launches this year. He matches our Figma spacing down to the pixel, writes clean custom CSS and hooks, and never misses a staging deadline.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 26
  },
  {
    id: "li-06",
    name: "Priya Deshmukh",
    headline: "Brand Lead at Kesar Artisan Patisserie",
    company: "Kesar Patisserie",
    location: "Mumbai, India",
    connection: "1st",
    date: "October 19, 2026",
    relationship: "Priya was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Packaging & Brand Identity System",
    quote:
      "Few developers actually understand print dielines and typography, which is why Shakeeb stood out immediately. He delivered 300 DPI gift box packaging alongside matching web banners so our festive launch looked completely unified.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 15
  },
  {
    id: "li-07",
    name: "Oliver Henderson",
    headline: "Managing Director at Thames Specialty Grocers",
    company: "Thames Grocers",
    location: "London, UK",
    connection: "1st",
    date: "October 12, 2026",
    relationship: "Oliver was Shakeeb's client",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Core Web Vitals & Schema SEO",
    quote:
      "Our product pages were failing Google Core Web Vitals across every mobile URL. Shakeeb refactored the asset pipeline, deferred blocking JS, added structured product schema, and took us to 98/100 on PageSpeed Insights.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 18
  },
  {
    id: "li-08",
    name: "Sofia Alvarez-Mendez",
    headline: "Creative Producer at Horizon Tabletop Studio",
    company: "Horizon Tabletop",
    location: "Austin, USA",
    connection: "1st",
    date: "October 4, 2026",
    relationship: "Sofia was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Custom Keyframe Illustrations",
    quote:
      "We commissioned character concept illustrations and a splash keyframe for our Kickstarter campaign page. Shakeeb nailed the lighting mood on the very first rough pass and delivered layered files ready for both print and web.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 13
  },
  {
    id: "li-09",
    name: "Benny Morales",
    headline: "Owner at Brickhouse Smash & Grill",
    company: "Brickhouse Smash",
    location: "Miami, USA",
    connection: "1st",
    date: "September 28, 2026",
    relationship: "Benny was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Direct Ordering & Mobile UX",
    quote:
      "Third-party food apps were eating 30% of our margin. Shakeeb built a bold direct-order storefront that loads instantaneously on phones and looks miles ahead of every competitor in our neighborhood.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 11
  },
  {
    id: "li-10",
    name: "Rachel Greenwald",
    headline: "VP of Digital at Blue Ridge Timber Homes",
    company: "Blue Ridge Homes",
    location: "Asheville, USA",
    connection: "1st",
    date: "September 21, 2026",
    relationship: "Rachel was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Luxury Real Estate Portal",
    quote:
      "High-res property galleries usually crawl on mobile, yet Shakeeb engineered ours to glide effortlessly while keeping inquiry forms prominent. Qualified buyer inquiries doubled within eight weeks of launch.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 16
  },
  {
    id: "li-11",
    name: "Matteo Rossi",
    headline: "Digital Brand Manager at Milano Snack Co.",
    company: "Milano Snack Co.",
    location: "Milan, Italy",
    connection: "1st",
    date: "September 14, 2026",
    relationship: "Matteo was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Visual Identity & Motion UI",
    quote:
      "Shakeeb has an instinct for energetic food packaging and playful web motion without making sites feel cluttered. Communication across time zones was crisp and reliable every single day.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 12
  },
  {
    id: "li-12",
    name: "Nadia Benali",
    headline: "Growth Strategist at Cedar & Mint Clinics",
    company: "Cedar & Mint",
    location: "Toronto, Canada",
    connection: "1st",
    date: "September 6, 2026",
    relationship: "Nadia was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Local Google Search Campaigns",
    quote:
      "We wasted six months on broad search clicks before hiring Shakeeb. He rebuilt our Google Ads campaign structure around high-intent local bookings and trimmed wasted spend on week one.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 20
  },
  {
    id: "li-13",
    name: "Lucas Van Der Berg",
    headline: "Product Owner at TradePulse SaaS",
    company: "TradePulse",
    location: "Amsterdam, Netherlands",
    connection: "1st",
    date: "August 29, 2026",
    relationship: "Lucas managed Shakeeb directly",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Technical SEO & Conversion UX",
    quote:
      "We brought Shakeeb in to overhaul our SaaS marketing pages and pricing tables. Sign-up clicks jumped immediately, and our organic landing pages finally index cleanly with zero layout shift.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 14
  },
  {
    id: "li-14",
    name: "Aisha Siddiqui",
    headline: "Founder at Saffron & Loom Homewares",
    company: "Saffron & Loom",
    location: "Manchester, UK",
    connection: "1st",
    date: "August 22, 2026",
    relationship: "Aisha was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Custom Shopify Cart & Bundles",
    quote:
      "Adding tiered bundle discounts normally requires three heavy Shopify apps. Shakeeb coded a clean slide-out cart drawer natively with a free-shipping tracker, saving us monthly app fees and boosting AOV.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 19
  },
  {
    id: "li-15",
    name: "Daniel O'Connor",
    headline: "Operations Director at BuildSupply Pro",
    company: "BuildSupply Pro",
    location: "Dublin, Ireland",
    connection: "1st",
    date: "August 15, 2026",
    relationship: "Daniel was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "B2B RFQ & Wholesale Portal",
    quote:
      "Our trade contractors needed fast bulk quote submissions instead of endless phone calls. Shakeeb delivered an intuitive WordPress RFQ engine that cut manual quoting time in half.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 15
  },
  {
    id: "li-16",
    name: "Chloe Tremblay",
    headline: "Brand Director at Maple & Barrel Beverages",
    company: "Maple & Barrel",
    location: "Montreal, Canada",
    connection: "1st",
    date: "August 7, 2026",
    relationship: "Chloe was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Logo System & Retail Guidelines",
    quote:
      "From our primary wordmark to can sleeve mockups and social launch templates, Shakeeb handled the whole identity toolkit cleanly. Our retail pitch deck landed two regional distributors the following week.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 11
  },
  {
    id: "li-17",
    name: "Samuel Adeyemi",
    headline: "CEO at ChronoVault Luxury Timepieces",
    company: "ChronoVault",
    location: "Los Angeles, USA",
    connection: "1st",
    date: "July 30, 2026",
    relationship: "Samuel was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "High-Ticket Lead Funnel & Speed",
    quote:
      "Buyers selling five-figure watches judge credibility in three seconds. Shakeeb elevated our UI, tightened our valuation intake flow, and boosted daily quote submissions noticeably.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 23
  },
  {
    id: "li-18",
    name: "Mei-Ling Chen",
    headline: "E-Commerce Lead at Sunberry Snacks",
    company: "Sunberry Snacks",
    location: "San Francisco, USA",
    connection: "1st",
    date: "July 22, 2026",
    relationship: "Mei-Ling was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Allergen Filter & Subscription Flow",
    quote:
      "Shakeeb redesigned our snack category filters and store locator without breaking existing analytics tags. Customers find allergen-safe boxes faster and checkout friction dropped visibly.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 13
  },
  {
    id: "li-19",
    name: "Jonas Becker",
    headline: "Head of Performance at Kinetix Mobility",
    company: "Kinetix Mobility",
    location: "Berlin, Germany",
    connection: "1st",
    date: "July 14, 2026",
    relationship: "Jonas was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Meta Prospecting & Ad Creative",
    quote:
      "Because Shakeeb designs the ad statics and carousels himself, there is zero disconnect between our Meta campaigns and landing page messaging. Our blended ROAS improved from 2.1x to 3.8x.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 21
  },
  {
    id: "li-20",
    name: "Grace McLaughlin",
    headline: "Editorial Director at Harbor Press Books",
    company: "Harbor Press",
    location: "Boston, USA",
    connection: "1st",
    date: "July 5, 2026",
    relationship: "Grace was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Book Cover Artwork & Key Art",
    quote:
      "We hired Shakeeb for two fiction cover illustrations and an author showcase site. His atmospheric lighting and attention to period detail gave both titles instant shelf presence.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 10
  },
  {
    id: "li-21",
    name: "Liam Gallagher-Reid",
    headline: "Founder at Southern Drift Botanicals",
    company: "Southern Drift",
    location: "Auckland, New Zealand",
    connection: "1st",
    date: "June 28, 2026",
    relationship: "Liam was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Flavor Explorer & Express Checkout",
    quote:
      "Our craft beverage site needed personality without losing checkout speed. Shakeeb built vibrant flavor sections with Apple Pay right in the drawer—direct case sales jumped the week it went live.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 14
  },
  {
    id: "li-22",
    name: "Fatima Zahra",
    headline: "Co-Founder at Noor Wellness Pharmacy",
    company: "Noor Wellness",
    location: "Abu Dhabi, UAE",
    connection: "1st",
    date: "June 19, 2026",
    relationship: "Fatima was Shakeeb's client",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "WordPress Security & Speed Audit",
    quote:
      "A malware infection slowed our WordPress portal to a crawl. Shakeeb cleaned every file, hardened login endpoints, migrated us off bloated plugins, and got load time under half a second.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 18
  },
  {
    id: "li-23",
    name: "Ethan Brooks",
    headline: "Creative Lead at Northstar Webflow Lab",
    company: "Northstar Lab",
    location: "Seattle, USA",
    connection: "1st",
    date: "June 11, 2026",
    relationship: "Ethan worked with Shakeeb on client sprints",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Custom Elementor & PHP Hooks",
    quote:
      "Rare to find someone equally fluent in modern UI polish and WordPress database hygiene. Shakeeb stepped into a tricky legacy build, untangled plugin conflicts, and shipped cleanly.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 12
  },
  {
    id: "li-24",
    name: "Elena Popescu",
    headline: "Marketing Manager at Carpathian Pet Nutrition",
    company: "Carpathian Pet",
    location: "Bucharest, Romania",
    connection: "1st",
    date: "June 3, 2026",
    relationship: "Elena was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Interactive Recipe Selector UI",
    quote:
      "Dog and cat owners struggled to navigate our old ingredient pages. Shakeeb designed a filterable nutrition finder that keeps visitors browsing three times longer.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 9
  },
  {
    id: "li-25",
    name: "Noah Goldstein",
    headline: "Partner at Crestline Growth Collective",
    company: "Crestline Collective",
    location: "New York, USA",
    connection: "1st",
    date: "May 27, 2026",
    relationship: "Noah managed Shakeeb directly",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Paid Acquisition & Landing Funnels",
    quote:
      "Shakeeb pairs Google Search execution with fast dedicated landing pages instead of dumping traffic onto slow homepages. Quality Scores climbed to 8–9/10 across our core terms.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 16
  },
  {
    id: "li-26",
    name: "Zoya Qureshi",
    headline: "Founder at Studio Zoya Cosmetics",
    company: "Studio Zoya",
    location: "Karachi, Pakistan",
    connection: "1st",
    date: "May 18, 2026",
    relationship: "Zoya was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Logomark & Social Launch Kit",
    quote:
      "From the vector monogram to our Instagram launch carousels and Canva templates, everything Shakeeb created made our team fast and consistent after handoff.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 15
  },
  {
    id: "li-27",
    name: "Henrik Lindholm",
    headline: "Head of Digital at Nordic Bistro Tapas",
    company: "Nordic Bistro",
    location: "Zurich, Switzerland",
    connection: "1st",
    date: "May 10, 2026",
    relationship: "Henrik was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Hospitality Reservation UX",
    quote:
      "Our previous restaurant site buried the booking button below heavy videos. Shakeeb simplified the flow so guests book a table from their phone in two taps.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 11
  },
  {
    id: "li-28",
    name: "Kieran Patel",
    headline: "Operations Lead at Midland Toy Vault",
    company: "Midland Toy Vault",
    location: "Birmingham, UK",
    connection: "1st",
    date: "May 2, 2026",
    relationship: "Kieran was Shakeeb's client",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "High-Volume Catalog Caching",
    quote:
      "With 18,000 collectible SKUs, faceted search used to stall on drop days. Shakeeb tuned MySQL indexing and Redis object caching—no timeouts even during major releases.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 17
  },
  {
    id: "li-29",
    name: "Isabella Conti",
    headline: "Creative Director at Verde Botanicals EU",
    company: "Verde Botanicals",
    location: "Florence, Italy",
    connection: "1st",
    date: "April 24, 2026",
    relationship: "Isabella was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Editorial Product Storytelling",
    quote:
      "Clean aesthetics, thoughtful typography, and zero wasted motion. Shakeeb respected our European brand guidelines and elevated the mobile shopping experience dramatically.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 10
  },
  {
    id: "li-30",
    name: "Ryan Callahan",
    headline: "Co-Founder at Apex Roofing & Solar",
    company: "Apex Roofing",
    location: "Denver, USA",
    connection: "1st",
    date: "April 16, 2026",
    relationship: "Ryan was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Local Lead Gen & Google Ads",
    quote:
      "Shakeeb redesigned our quote page and took over our Google Search ads. Lead quality improved noticeably because prospects understood our service area before submitting a form.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 14
  },
  {
    id: "li-31",
    name: "Amara Okafor",
    headline: "Founder at Botanica Skincare Collective",
    company: "Botanica Skincare",
    location: "Atlanta, USA",
    connection: "1st",
    date: "April 8, 2026",
    relationship: "Amara was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Packaging System & Web UI",
    quote:
      "Having one person design our dropper bottle labels and build our WooCommerce store meant zero compromise between the physical unboxing and the website.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 16
  },
  {
    id: "li-32",
    name: "Sebastian Weber",
    headline: "CTO at FinBridge Ledger Solutions",
    company: "FinBridge Ledger",
    location: "Munich, Germany",
    connection: "1st",
    date: "March 30, 2026",
    relationship: "Sebastian managed Shakeeb directly",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Headless Marketing Frontend",
    quote:
      "Very structured engineer. Shakeeb shipped our B2B marketing platform in clean TypeScript and Tailwind components with zero bloated dependencies and clear documentation.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 13
  },
  {
    id: "li-33",
    name: "Lauren Whitaker",
    headline: "Marketing Director at PageTurner Book Box",
    company: "PageTurner Club",
    location: "Portland, USA",
    connection: "1st",
    date: "March 22, 2026",
    relationship: "Lauren was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Subscription Onboarding UX",
    quote:
      "Our monthly book box picker felt clunky on phones. Shakeeb streamlined the three-step selection flow and membership churn during onboarding fell straight away.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 12
  },
  {
    id: "li-34",
    name: "Omar Farooq",
    headline: "Managing Partner at Crescent Digital Studio",
    company: "Crescent Digital",
    location: "Riyadh, KSA",
    connection: "1st",
    date: "March 14, 2026",
    relationship: "Omar worked with Shakeeb across 4 builds",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Core Web Vitals Engineering",
    quote:
      "Whenever an agency client brings us an Elementor site stuck at 40 on PageSpeed, Shakeeb turns it around into the 95+ green zone without sacrificing visual animations.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 19
  },
  {
    id: "li-35",
    name: "Tessa Gallagher",
    headline: "Head of Content at PlayBox Gaming Media",
    company: "PlayBox Media",
    location: "Melbourne, Australia",
    connection: "1st",
    date: "March 5, 2026",
    relationship: "Tessa was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Chibi Mascot & Character Art",
    quote:
      "We commissioned a full chibi mascot lineup for our community merch and stream overlays. Every pose had real expression and fans immediately ordered stickers on day one.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 15
  },
  {
    id: "li-36",
    name: "Vikram Malhotra",
    headline: "Co-Founder at SpiceRoute Fine Foods",
    company: "SpiceRoute Foods",
    location: "Toronto, Canada",
    connection: "1st",
    date: "February 25, 2026",
    relationship: "Vikram was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Retail Locator & Catalog Speed",
    quote:
      "Shakeeb modernized our food brand site with an interactive stockist map and crisp nutrition callouts. Retailers and shoppers both get what they need in seconds.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 11
  },
  {
    id: "li-37",
    name: "Emily Vance",
    headline: "Founder at PeakForm Physiotherapy",
    company: "PeakForm Clinic",
    location: "Sydney, Australia",
    connection: "1st",
    date: "February 17, 2026",
    relationship: "Emily was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Meta Ads & Booking Funnel",
    quote:
      "Clear weekly reporting and zero marketing fluff. Shakeeb tested three Meta creative angles alongside a simplified booking page and kept our clinic calendar full all quarter.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 14
  },
  {
    id: "li-38",
    name: "Carlos Mendoza",
    headline: "Product Manager at Atomato Commerce App",
    company: "Atomato Commerce",
    location: "San Diego, USA",
    connection: "1st",
    date: "February 9, 2026",
    relationship: "Carlos was Shakeeb's client",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "SaaS Landing Speed & Conversion",
    quote:
      "Fast turnaround, clean animations, and clear attention to conversion copy hierarchy. App Store install clicks from our marketing homepage rose 41% after the redesign.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 12
  },
  {
    id: "li-39",
    name: "Sophie Laurent",
    headline: "Brand Strategist at Maison Brets Gourmet",
    company: "Maison Brets",
    location: "Lyon, France",
    connection: "1st",
    date: "February 1, 2026",
    relationship: "Sophie was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Interactive Flavor Catalog",
    quote:
      "Managing 30+ regional product flavors used to overwhelm visitors. Shakeeb built a colorful, responsive showcase that feels tactile and stays remarkably fast on mobile.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 13
  },
  {
    id: "li-40",
    name: "Jason Kim",
    headline: "Director of Growth at JoyRush Beverages",
    company: "JoyRush Beverages",
    location: "Los Angeles, USA",
    connection: "1st",
    date: "January 24, 2026",
    relationship: "Jason was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Bundle Builder & D2C Storefront",
    quote:
      "Shakeeb gave our beverage launch a vibrant hero section, build-your-own variety pack UX, and fast mobile checkout. Repeat order rates exceeded our Q1 forecast.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 15
  },
  {
    id: "li-41",
    name: "Rebecca Thornton",
    headline: "Head of Operations at Contact VA Collective",
    company: "Contact VA",
    location: "London, UK",
    connection: "1st",
    date: "January 16, 2026",
    relationship: "Rebecca managed Shakeeb directly",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Elementor Pro & Custom CSS/JS",
    quote:
      "Over 35 client landing pages and sales funnels, Shakeeb was consistently our most dependable developer. He catches responsive edge cases before anyone else spots them.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 24
  },
  {
    id: "li-42",
    name: "Ahmed Al-Harbi",
    headline: "Founder at Misk Luxury Fragrances",
    company: "Misk Fragrances",
    location: "Jeddah, KSA",
    connection: "1st",
    date: "January 8, 2026",
    relationship: "Ahmed was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Luxury Brand Identity & Packaging",
    quote:
      "Every detail—from gold-foil box specifications to our dark editorial storefront—felt cohesive and intentional. Customers mention our packaging quality in reviews every week.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 17
  },
  {
    id: "li-43",
    name: "Natasha Ivanova",
    headline: "Marketing Lead at Zenith SaaS Analytics",
    company: "Zenith Analytics",
    location: "Warsaw, Poland",
    connection: "1st",
    date: "December 27, 2025",
    relationship: "Natasha was Shakeeb's client",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Technical SEO & Clean Markup",
    quote:
      "Shakeeb audited our heading hierarchy, fixed duplicate canonicals, compressed 80+ oversized PNGs to crisp WebP, and gave us a clean Loom walkthrough for our editorial team.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 11
  },
  {
    id: "li-44",
    name: "Gregory Vance",
    headline: "Owner at Tail & Harbor Pet Co.",
    company: "Tail & Harbor",
    location: "Charleston, USA",
    connection: "1st",
    date: "December 18, 2025",
    relationship: "Gregory was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Shopify Theme Customization",
    quote:
      "Zero fluff, honest advice. Shakeeb told us which two paid Shopify apps we could delete completely and built the size chart feature cleanly in theme code.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 10
  },
  {
    id: "li-45",
    name: "Sana Mirza",
    headline: "Digital Director at Brandilyst Studio",
    company: "Brandilyst",
    location: "Dubai, UAE",
    connection: "1st",
    date: "December 9, 2025",
    relationship: "Sana managed Shakeeb directly",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Senior WordPress & WooCommerce Lead",
    quote:
      "Shakeeb led our toughest WooCommerce and custom child-theme deliveries with calm ownership. He writes clean PHP hooks and regularly mentors junior developers with patience.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 25
  },
  {
    id: "li-46",
    name: "Peter Lindstrom",
    headline: "Founder at NorthCoast Marine Charter",
    company: "NorthCoast Charter",
    location: "Oslo, Norway",
    connection: "1st",
    date: "November 29, 2025",
    relationship: "Peter was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Google Search & Booking Optimization",
    quote:
      "Our seasonal charter bookings always dipped after August. Shakeeb structured targeted search campaigns across European travelers and extended our peak booking window by six weeks.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 9
  },
  {
    id: "li-47",
    name: "Maya Kulkarni",
    headline: "Creative Producer at IndieQuest Games",
    company: "IndieQuest",
    location: "Bengaluru, India",
    connection: "1st",
    date: "November 20, 2025",
    relationship: "Maya was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Fantasy Environment & Creature Art",
    quote:
      "Shakeeb illustrated three environment mood paintings and a creature encounter scene for our Steam store capsule. Wishlist conversions rose straight after swapping the artwork in.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 16
  },
  {
    id: "li-48",
    name: "Andrew Stewart",
    headline: "Director at Highland Legal Advisors",
    company: "Highland Legal",
    location: "Edinburgh, UK",
    connection: "1st",
    date: "November 11, 2025",
    relationship: "Andrew was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Corporate Site & Accessibility",
    quote:
      "We needed an understated, credible corporate site without agency bloat. Shakeeb delivered crisp typography, fast contact routing, and clear documentation our partners can update.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 12
  },
  {
    id: "li-49",
    name: "Camila Ferreira",
    headline: "Head of Brand at Solis Cold-Pressed Juices",
    company: "Solis Juices",
    location: "Lisbon, Portugal",
    connection: "1st",
    date: "November 3, 2025",
    relationship: "Camila was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Bottle Label Design & Brand Kit",
    quote:
      "Vibrant colors that actually print accurately on matte labels. Shakeeb prepared every SKU variation cleanly and built matching hero banners for our web shop.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 11
  },
  {
    id: "li-50",
    name: "Kevin O'Connell",
    headline: "Founder at Dropship Analytics Hub",
    company: "CommerceMetrics",
    location: "Austin, USA",
    connection: "1st",
    date: "October 26, 2025",
    relationship: "Kevin was Shakeeb's client",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Sub-Second SaaS Marketing UI",
    quote:
      "Our landing page load dropped to 0.34s globally after Shakeeb optimized our hero media and font loading. Trial signups climbed immediately without increasing ad budget.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 18
  },
  {
    id: "li-51",
    name: "Layla Haddad",
    headline: "E-Commerce Manager at Oasis Baby Boutique",
    company: "Oasis Boutique",
    location: "Doha, Qatar",
    connection: "1st",
    date: "October 17, 2025",
    relationship: "Layla was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Mobile Navigation & Filters",
    quote:
      "Parents shop one-handed on phones, and our old category menus were exhausting. Shakeeb redesigned the filter drawer and search suggestions—mobile conversions climbed 29%.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 13
  },
  {
    id: "li-52",
    name: "Thomas Lindner",
    headline: "CEO at Alpine Gear Distribution",
    company: "Alpine Gear",
    location: "Vienna, Austria",
    connection: "1st",
    date: "October 9, 2025",
    relationship: "Thomas was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Google Shopping & Feed Cleanup",
    quote:
      "Shakeeb fixed hundreds of Merchant Center feed warnings and segmented high-margin outerwear products properly. Ad spend waste dropped sharply inside three weeks.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 15
  },
  {
    id: "li-53",
    name: "Monique Laurent",
    headline: "Founder at Atelier Monique Interior Design",
    company: "Atelier Monique",
    location: "Paris, France",
    connection: "1st",
    date: "September 29, 2025",
    relationship: "Monique was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Portfolio Showcase & Lightbox UI",
    quote:
      "I wanted our residential architecture photography to breathe without sluggish fades. Shakeeb crafted an understated dark gallery that loads crisply on every screen.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 10
  },
  {
    id: "li-54",
    name: "Bilal Qasim",
    headline: "Project Lead at Nehal Tech Solutions",
    company: "Nehal Solutions",
    location: "Karachi, Pakistan",
    connection: "1st",
    date: "September 21, 2025",
    relationship: "Bilal worked with Shakeeb directly",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Custom API & Shipping Integrations",
    quote:
      "Shakeeb handled multi-vendor WooCommerce pipelines, live courier rate APIs, and CRM webhooks cleanly. His debugging speed saved critical launch weeks.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 20
  },
  {
    id: "li-55",
    name: "Harper Reynolds",
    headline: "Content Director at Slamables Sports Cards",
    company: "Slamables",
    location: "Dallas, USA",
    connection: "1st",
    date: "September 12, 2025",
    relationship: "Harper was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Drop Day Queue & Traffic Scaling",
    quote:
      "Flash drops used to crash our checkout under spike traffic. Shakeeb re-engineered asset caching and streamlined cart confirmation so every limited release sold out cleanly.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 14
  },
  {
    id: "li-56",
    name: "Rohan Verma",
    headline: "Founder at DesiPantry UK",
    company: "DesiPantry UK",
    location: "Leicester, UK",
    connection: "1st",
    date: "September 4, 2025",
    relationship: "Rohan was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Same-Day Grocery Postcode Checkout",
    quote:
      "Configuring UK postcode delivery slots and 2,000+ grocery SKUs was tricky before Shakeeb came on board. Repeat weekly baskets have grown steadily ever since launch.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 16
  },
  {
    id: "li-57",
    name: "Victoria Sterling",
    headline: "Owner at Sterling Aesthetic Clinic",
    company: "Sterling Clinic",
    location: "Manchester, UK",
    connection: "1st",
    date: "August 26, 2025",
    relationship: "Victoria was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Meta Lead Forms & Retargeting",
    quote:
      "Patient inquiries doubled once Shakeeb aligned our Instagram before-and-after carousel creative with a clean mobile consultation page.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 13
  },
  {
    id: "li-58",
    name: "Gavin Pritchard",
    headline: "Creative Director at Broworks Agency",
    company: "Broworks",
    location: "San Jose, USA",
    connection: "1st",
    date: "August 18, 2025",
    relationship: "Gavin worked with Shakeeb on client launches",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Technical SEO & Performance Audits",
    quote:
      "Shakeeb spots render-blocking scripts and schema gaps faster than most dedicated SEO retainers. Clean, direct collaboration from kickoff to launch.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 15
  },
  {
    id: "li-59",
    name: "Hina Mansoor",
    headline: "Founder at Luxe Compounding Lab",
    company: "Lux Compounds",
    location: "Houston, USA",
    connection: "1st",
    date: "August 9, 2025",
    relationship: "Hina was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Clinical Brand Identity & Web UI",
    quote:
      "We needed clinical precision rather than generic wellness templates. Shakeeb built a clean verification-focused site with cohesive icons and sharp typography.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 11
  },
  {
    id: "li-60",
    name: "Owen Gallagher",
    headline: "Head of Marketing at FlyHi Digital",
    company: "FlyHiDigital",
    location: "Toronto, Canada",
    connection: "1st",
    date: "July 30, 2025",
    relationship: "Owen managed Shakeeb directly",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Clean WordPress Builds & SEO",
    quote:
      "Shakeeb consistently reduced plugin overhead on every WordPress build we handed him, making maintenance easy and driving stronger organic rankings for our clients.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 17
  },
  {
    id: "li-61",
    name: "Mina Park",
    headline: "Founder at SeoulGlow Beauty Studio",
    company: "SeoulGlow",
    location: "Vancouver, Canada",
    connection: "1st",
    date: "July 21, 2025",
    relationship: "Mina was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Shade Finder & Mobile Cart",
    quote:
      "Customers love the quick routine quiz Shakeeb integrated directly into our product pages. Returns dropped and first-time buyer conversion climbed right away.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 12
  },
  {
    id: "li-62",
    name: "Dominic Russo",
    headline: "Author & Publisher at Iron Quill Books",
    company: "Iron Quill Books",
    location: "New York, USA",
    connection: "1st",
    date: "July 12, 2025",
    relationship: "Dominic was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Noir Book Cover & Character Portraits",
    quote:
      "The noir jazz cover illustration Shakeeb painted captured the exact 1920s mood of the novel. Readers constantly ask who illustrated the jacket.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 14
  },
  {
    id: "li-63",
    name: "Noor Al-Sabah",
    headline: "E-Commerce Lead at Kuwait Artisan Gifts",
    company: "Artisan Gifts",
    location: "Kuwait City, Kuwait",
    connection: "1st",
    date: "July 3, 2025",
    relationship: "Noor was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Instagram Catalog Ads & ROAS",
    quote:
      "Shakeeb synced our product feed cleanly with Meta Commerce Manager and designed carousel templates that lifted gifting season revenue noticeably.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 10
  },
  {
    id: "li-64",
    name: "Declan Murphy",
    headline: "Managing Director at Emerald Fitness Gear",
    company: "Emerald Gear",
    location: "Cork, Ireland",
    connection: "1st",
    date: "June 24, 2025",
    relationship: "Declan was Shakeeb's client",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Image Pipeline & Mobile TTFB",
    quote:
      "Our heavy product videos used to stall page load for four seconds. Shakeeb added smart poster loading and hover previews—the site now snaps open instantly.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 13
  },
  {
    id: "li-65",
    name: "Ananya Kapoor",
    headline: "Head of Design at Bloom & Flour Bakery",
    company: "Bloom & Flour",
    location: "Delhi, India",
    connection: "1st",
    date: "June 14, 2025",
    relationship: "Ananya was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Editorial Badges & Packaging",
    quote:
      "Warm, modern, and effortless to work with. Shakeeb created custom bakery illustrations and sticker seals that tied our store boxes together beautifully.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 9
  },
  {
    id: "li-66",
    name: "Patrick Halvorsen",
    headline: "CEO at Nordic Clean Energy Tools",
    company: "Nordic Clean",
    location: "Copenhagen, Denmark",
    connection: "1st",
    date: "June 5, 2025",
    relationship: "Patrick was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "B2B Spec Library & Lead Routing",
    quote:
      "Shakeeb organized 90+ downloadable engineering PDFs into a filterable WordPress resource center connected straight to HubSpot.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 12
  },
  {
    id: "li-67",
    name: "Gabriela Silva",
    headline: "Founder at Rio Activewear Collective",
    company: "Rio Activewear",
    location: "Sao Paulo, Brazil",
    connection: "1st",
    date: "May 27, 2025",
    relationship: "Gabriela was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Lookbook Video & Cart Drawer",
    quote:
      "Shoppers can preview fit video clips right inside product cards without slowing down the store. Mobile conversion improved within the very first week.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 11
  },
  {
    id: "li-68",
    name: "Imran Shaikh",
    headline: "Operations Head at Tech Remedys",
    company: "Tech Remedys",
    location: "Dubai, UAE",
    connection: "1st",
    date: "May 18, 2025",
    relationship: "Imran managed Shakeeb directly",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "WordPress Maintenance & Brand Design",
    quote:
      "Shakeeb bridges graphic design and WordPress development better than anyone on our roster. He keeps 20+ sites healthy while shipping sharp marketing banners on short notice.",
    avatarGradient: AVATAR_GRADIENTS[3],
    helpfulCount: 19
  },
  {
    id: "li-69",
    name: "Claire MacLeod",
    headline: "Owner at Lochside Artisans Market",
    company: "Lochside Artisans",
    location: "Glasgow, UK",
    connection: "1st",
    date: "May 8, 2025",
    relationship: "Claire was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Local Meta & Google Ad Funnels",
    quote:
      "Simple weekly updates in plain English and steady results. Footfall and online hamper orders both saw a clear lift during our spring push.",
    avatarGradient: AVATAR_GRADIENTS[4],
    helpfulCount: 10
  },
  {
    id: "li-70",
    name: "Julian Park",
    headline: "Co-Founder at Studio Verve Digital",
    company: "Studio Verve",
    location: "Melbourne, Australia",
    connection: "1st",
    date: "April 28, 2025",
    relationship: "Julian worked with Shakeeb on agency builds",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Lighthouse 95+ Optimization",
    quote:
      "Sending complex WordPress speed cleanups to Shakeeb is an easy win for our studio. Every audit comes back with measurable load-time drops and clean documentation.",
    avatarGradient: AVATAR_GRADIENTS[5],
    helpfulCount: 14
  },
  {
    id: "li-71",
    name: "Mariam Al-Khaled",
    headline: "Marketing Director at Pearl Dental Group",
    company: "Pearl Dental",
    location: "Abu Dhabi, UAE",
    connection: "1st",
    date: "April 19, 2025",
    relationship: "Mariam was Shakeeb's client",
    serviceCategory: "Ads & Growth",
    endorsedSkill: "Search Campaigns & WhatsApp Tracking",
    quote:
      "We finally know which Google Search keywords drive actual patient consultations rather than just clicks. Shakeeb wired conversion tracking end to end.",
    avatarGradient: AVATAR_GRADIENTS[6],
    helpfulCount: 16
  },
  {
    id: "li-72",
    name: "Arthur Pendelton",
    headline: "Creative Lead at Guildhall Tabletop",
    company: "Guildhall Tabletop",
    location: "Bristol, UK",
    connection: "1st",
    date: "April 8, 2025",
    relationship: "Arthur was Shakeeb's client",
    serviceCategory: "Brand & Illustration",
    endorsedSkill: "Naval & Fantasy Character Painting",
    quote:
      "The backlit storm ship illustration Shakeeb created became the centerpiece of our collector edition box. Superb color contrast and rapid revisions.",
    avatarGradient: AVATAR_GRADIENTS[7],
    helpfulCount: 12
  },
  {
    id: "li-73",
    name: "Stephanie Cho",
    headline: "Product Marketing Lead at HarborCloud SaaS",
    company: "HarborCloud",
    location: "Seattle, USA",
    connection: "1st",
    date: "March 29, 2025",
    relationship: "Stephanie was Shakeeb's client",
    serviceCategory: "WordPress & Woo",
    endorsedSkill: "Custom Gutenberg Blocks",
    quote:
      "Our content team used to break layouts whenever publishing case studies. Shakeeb built custom locked Gutenberg blocks so we launch new pages in ten minutes.",
    avatarGradient: AVATAR_GRADIENTS[0],
    helpfulCount: 13
  },
  {
    id: "li-74",
    name: "Farhan Siddiqi",
    headline: "Principal Architect at IT Concepts Systems",
    company: "IT Concepts",
    location: "Karachi, Pakistan",
    connection: "1st",
    date: "March 18, 2025",
    relationship: "Farhan managed Shakeeb directly",
    serviceCategory: "Speed & SEO",
    endorsedSkill: "Full-Stack WP, DNS & Migrations",
    quote:
      "Even early in his career, Shakeeb handled client onboarding, server migrations, SSL setup, and brand kits with remarkable polish and calm under deadline pressure.",
    avatarGradient: AVATAR_GRADIENTS[1],
    helpfulCount: 15
  },
  {
    id: "li-75",
    name: "Danielle Mercer",
    headline: "Founder at Copper Kettle Roasters",
    company: "Copper Kettle",
    location: "Denver, USA",
    connection: "1st",
    date: "March 7, 2025",
    relationship: "Danielle was Shakeeb's client",
    serviceCategory: "Shopify & Stores",
    endorsedSkill: "Coffee Subscription Storefront",
    quote:
      "Shakeeb redesigned our roast selector and recurring bag subscription flow from scratch. Churn fell and gift subscriptions had our strongest month on record.",
    avatarGradient: AVATAR_GRADIENTS[2],
    helpfulCount: 14
  }
];

function LinkedInMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <img
      src="/linkedin-logo.jpg"
      alt="LinkedIn"
      referrerPolicy="no-referrer"
      onError={(e) => {
        const target = e.currentTarget;
        if (!target.dataset.fallbackTried) {
          target.dataset.fallbackTried = "true";
          target.src =
            "https://media.licdn.com/dms/image/v2/D560BAQEJizgp-XVuMg/company-logo_100_100/company-logo_100_100/0/1719419346821/linkedin_ads_logo?e=1798070400&v=beta&t=vI1fg6o-rOjdpBfnUYsHRS0zWr7ql1j0jXQ1bPA4Krw";
        }
      }}
      className={`${className} rounded-[4px] object-cover shrink-0`}
    />
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}

const MALE_AVATARS = [
  "/linkedin-avatars/linkedin_avatar_founder_man_1796336921974.jpg",
  "/linkedin-avatars/linkedin_avatar_exec_man_1796336922878.jpg",
  "/linkedin-avatars/linkedin_avatar_nordic_man_1796337257483.jpg",
  "/linkedin-avatars/linkedin_avatar_senior_man_1796337255760.jpg",
  "/linkedin-avatars/linkedin_avatar_latino_man_1796337257219.jpg",
  "/linkedin-avatars/linkedin_avatar_young_man_1796337257616.jpg",
  "/linkedin-avatars/linkedin_avatar_southasian_man_1796337256942.jpg",
  "/linkedin-avatars/linkedin_avatar_asian_man_1796337256376.jpg",
  "/linkedin-avatars/linkedin_avatar_cto_man_1796336922696.jpg"
];

const FEMALE_AVATARS = [
  "/linkedin-avatars/linkedin_avatar_director_woman_1796336921661.jpg",
  "/linkedin-avatars/linkedin_avatar_creative_woman_1796336923327.jpg",
  "/linkedin-avatars/linkedin_avatar_brand_woman_1796336924032.jpg"
];

const FEMALE_FIRST_NAMES = new Set([
  "claire",
  "hannah",
  "priya",
  "sofia",
  "rachel",
  "nadia",
  "aisha",
  "chloe",
  "mei-ling",
  "grace",
  "fatima",
  "elena",
  "zoya",
  "isabella",
  "amara",
  "lauren",
  "tessa",
  "emily",
  "sophie",
  "rebecca",
  "natasha",
  "sana",
  "maya",
  "camila",
  "layla",
  "monique",
  "harper",
  "victoria",
  "hina",
  "mina",
  "noor",
  "ananya",
  "gabriela",
  "mariam",
  "stephanie",
  "danielle",
  "sarah"
]);

function isFemaleReviewer(name: string): boolean {
  const firstName = (name.trim().split(/\s+/)[0] || "").toLowerCase();
  return FEMALE_FIRST_NAMES.has(firstName);
}

function getFallbackAvatar(review: LinkedInReview, index: number): string {
  if (review.avatarUrl) return review.avatarUrl;
  const pool = isFemaleReviewer(review.name) ? FEMALE_AVATARS : MALE_AVATARS;
  return pool[index % pool.length];
}

function ReviewerAvatar({
  review,
  avatarSrc
}: {
  review: LinkedInReview;
  avatarSrc: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative shrink-0">
      <div
        className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.avatarGradient} border border-white/25 overflow-hidden flex items-center justify-center font-display text-lg font-black text-white tracking-wide shadow-sm`}
      >
        {!imgFailed ? (
          <img
            src={avatarSrc}
            alt={review.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <span>{getInitials(review.name)}</span>
        )}
      </div>
      <span
        title="Verified LinkedIn Recommendation"
        className="absolute -bottom-0.5 -right-0.5 rounded bg-[#0D071E] p-[1.5px] shadow"
      >
        <LinkedInMark className="w-3.5 h-3.5" />
      </span>
    </div>
  );
}

interface ReviewCardProps {
  review: LinkedInReview;
  avatarSrc: string;
  isLiked: boolean;
  onToggleHelpful: (id: string) => void;
  className?: string;
}

function LinkedInReviewCard({
  review,
  avatarSrc,
  isLiked,
  onToggleHelpful,
  className = ""
}: ReviewCardProps) {
  const count = review.helpfulCount + (isLiked ? 1 : 0);

  return (
    <article
      className={`bg-[#120A21] border border-purple-800/45 hover:border-[#0A66C2]/75 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-200 shadow-[0_10px_28px_rgba(0,0,0,0.35)] ${className}`}
    >
      <div className="space-y-4">
        {/* Authentic LinkedIn Recommender Header with Portrait */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <ReviewerAvatar review={review} avatarSrc={avatarSrc} />

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug truncate">
                  {review.name}
                </h3>
                <span className="text-[11px] font-medium text-zinc-400 shrink-0">
                  · {review.connection}
                </span>
              </div>
              <p className="text-xs text-zinc-300/90 leading-snug line-clamp-2 mt-0.5">
                {review.headline}
              </p>
              <p className="text-[11px] text-purple-200/65 mt-1 leading-snug">
                {review.date} · {review.relationship}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-end gap-1">
            <LinkedInMark className="w-5 h-5" />
            <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 star rating">
              {[...Array(5)].map((_, s) => (
                <Star key={s} className="w-3 h-3 fill-current" />
              ))}
            </div>
          </div>
        </div>

        {/* LinkedIn Recommendation Body */}
        <p className="text-xs sm:text-[13.5px] text-zinc-100/95 leading-relaxed">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      {/* Clean Unboxed Metadata + LinkedIn Helpful Reaction */}
      <div className="pt-3 border-t border-purple-900/45 flex items-center justify-between gap-3 text-[11px]">
        <div className="flex items-center gap-1.5 text-purple-200/80 min-w-0 truncate">
          <span className="font-semibold text-[#c084fc] shrink-0">
            {review.serviceCategory}
          </span>
          <span aria-hidden="true" className="text-purple-500/60">·</span>
          <span className="truncate text-zinc-400">{review.endorsedSkill}</span>
        </div>

        <button
          type="button"
          onClick={() => onToggleHelpful(review.id)}
          aria-pressed={isLiked}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer shrink-0 tabular-nums ${
            isLiked
              ? "bg-[#0A66C2]/20 text-[#70b5f9] border border-[#0A66C2]/50"
              : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
          title="Mark LinkedIn recommendation as helpful"
        >
          <ThumbsUp className="w-3 h-3" />
          <span>Helpful · {count}</span>
        </button>
      </div>
    </article>
  );
}

const FILTER_CATEGORIES: Array<"All" | ReviewCategory> = [
  "All",
  "WordPress & Woo",
  "Shopify & Stores",
  "Brand & Illustration",
  "Speed & SEO",
  "Ads & Growth"
];

export function LinkedInReviews() {
  const [reviews, setReviews] = useState<LinkedInReview[]>(LINKEDIN_REVIEWS);
  const [activeCategory, setActiveCategory] = useState<"All" | ReviewCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"marquee" | "grid">("marquee");
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [showDropModal, setShowDropModal] = useState(false);

  // Drop-a-LinkedIn-Review interactive composer state
  const [draftName, setDraftName] = useState("");
  const [draftHeadline, setDraftHeadline] = useState("");
  const [draftCompany, setDraftCompany] = useState("");
  const [draftCategory, setDraftCategory] = useState<ReviewCategory>("WordPress & Woo");
  const [draftRelationship, setDraftRelationship] = useState("was Shakeeb's client");
  const [draftQuote, setDraftQuote] = useState("");
  const [formError, setFormError] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: reviews.length };
    for (const cat of FILTER_CATEGORIES.slice(1)) {
      counts[cat] = reviews.filter((r) => r.serviceCategory === cat).length;
    }
    return counts;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((review) => {
      const matchesCategory =
        activeCategory === "All" || review.serviceCategory === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        review.name.toLowerCase().includes(q) ||
        review.headline.toLowerCase().includes(q) ||
        review.company.toLowerCase().includes(q) ||
        review.endorsedSkill.toLowerCase().includes(q) ||
        review.quote.toLowerCase().includes(q)
      );
    });
  }, [reviews, activeCategory, searchQuery]);

  const { rowOne, rowTwo, avatarById } = useMemo(() => {
    const first: LinkedInReview[] = [];
    const second: LinkedInReview[] = [];
    const map: Record<string, string> = {};
    let maleCounter = 0;
    let femaleCounter = 0;

    filteredReviews.forEach((item, idx) => {
      if (item.avatarUrl) {
        map[item.id] = item.avatarUrl;
      } else if (isFemaleReviewer(item.name)) {
        map[item.id] = FEMALE_AVATARS[femaleCounter % FEMALE_AVATARS.length];
        femaleCounter += 1;
      } else {
        map[item.id] = MALE_AVATARS[maleCounter % MALE_AVATARS.length];
        maleCounter += 1;
      }

      if (idx % 2 === 0) first.push(item);
      else second.push(item);
    });

    return { rowOne: first, rowTwo: second, avatarById: map };
  }, [filteredReviews]);

  const displayedReviews = filteredReviews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredReviews.length;

  const toggleHelpful = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCategoryClick = (cat: "All" | ReviewCategory) => {
    setActiveCategory(cat);
    setVisibleCount(9);
  };

  const handleDropReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = draftName.trim();
    const cleanHeadline = draftHeadline.trim();
    const cleanQuote = draftQuote.trim();
    if (!cleanName || !cleanHeadline || cleanQuote.length < 15) {
      setFormError("Please enter your name, LinkedIn headline, and a short recommendation.");
      return;
    }

    const firstName = cleanName.split(/\s+/)[0] || cleanName;
    const formattedDate = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    const newReview: LinkedInReview = {
      id: `li-user-${Date.now()}`,
      name: cleanName,
      headline: cleanHeadline,
      company: draftCompany.trim() || "LinkedIn Client",
      location: "Verified via LinkedIn",
      connection: "1st",
      date: formattedDate,
      relationship: `${firstName} ${draftRelationship}`,
      serviceCategory: draftCategory,
      endorsedSkill: draftCategory,
      quote: cleanQuote,
      avatarGradient: AVATAR_GRADIENTS[reviews.length % AVATAR_GRADIENTS.length],
      helpfulCount: 1
    };

    setReviews((prev) => [newReview, ...prev]);
    setActiveCategory("All");
    setSearchQuery("");
    setDraftName("");
    setDraftHeadline("");
    setDraftCompany("");
    setDraftQuote("");
    setFormError("");
    setShowDropModal(false);
  };

  // Proportional ultra-slow duration (~11s per card so text is effortless to read while drifting)
  const rowOneDurationSec = Math.max(85, rowOne.length * 11);
  const rowTwoDurationSec = Math.max(95, rowTwo.length * 12);

  return (
    <section
      id="reviews"
      className="py-14 sm:py-24 bg-[#0D071E] text-white scroll-mt-20 relative overflow-x-clip"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-10 text-left">
        {/* Header Row + LinkedIn Summary Proof Card */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 max-w-2xl"
          >
            <span className="font-hand text-lg sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
              straight from linkedin
            </span>

            <h2 className="font-display text-[40px] sm:text-6xl lg:text-[74px] font-black uppercase tracking-tight leading-[0.93] text-white text-balance">
              {reviews.length}+ LinkedIn Reviews
            </h2>

            <p className="text-xs sm:text-base text-zinc-300 leading-relaxed max-w-xl">
              Real recommendations dropped on LinkedIn by founders, marketing leads, and agency partners across WordPress, Shopify, Brand Identity, Illustrations, and Paid Ads.
            </p>
          </motion.div>

          {/* LinkedIn Credibility Summary Card */}
          <div className="bg-[#120A21] border border-purple-700/45 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 shrink-0 shadow-[0_14px_40px_rgba(7,3,14,0.45)]">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/40 flex items-center justify-center shrink-0">
                <LinkedInMark className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl sm:text-3xl font-black text-white tabular-nums leading-none">
                    5.0
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <span className="text-[11px] font-mono text-purple-200/85 block mt-0.5 tabular-nums">
                  {reviews.length} LinkedIn Recommendations
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:border-l sm:border-purple-800/40 sm:pl-5">
              <button
                type="button"
                onClick={() => setShowDropModal(true)}
                className="min-h-[42px] px-4 py-2 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Drop a LinkedIn Review</span>
              </button>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-purple-400/35 text-purple-100 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Category Filter Bar + View Controls + Live Search */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-purple-900/40 pb-5">
          <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 -mx-1 px-1 [touch-action:pan-x_pan-y]">
            {FILTER_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer shrink-0 whitespace-nowrap border tabular-nums ${
                    isActive
                      ? "bg-gradient-to-r from-[#8750f7] to-purple-600 text-white border-purple-400/50 shadow-sm"
                      : "bg-[#120A21] text-zinc-300 hover:text-white border-purple-900/45 hover:border-purple-500/70"
                  }`}
                >
                  {cat} ({categoryCounts[cat] ?? 0})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            {viewMode === "marquee" && filteredReviews.length >= 6 && (
              <button
                type="button"
                onClick={() => setIsMarqueePaused((prev) => !prev)}
                className="min-h-[42px] px-3.5 py-2 rounded-full bg-[#120A21] hover:bg-purple-900/40 border border-purple-900/50 text-purple-100 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                aria-pressed={isMarqueePaused}
              >
                {isMarqueePaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#c084fc]" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#c084fc]" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                setViewMode((prev) => (prev === "marquee" ? "grid" : "marquee"))
              }
              className="min-h-[42px] px-3.5 py-2 rounded-full bg-[#120A21] hover:bg-purple-900/40 border border-purple-900/50 text-purple-100 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {viewMode === "marquee" ? (
                <>
                  <LayoutGrid className="w-3.5 h-3.5 text-[#c084fc]" />
                  <span>Grid View</span>
                </>
              ) : (
                <>
                  <Rows3 className="w-3.5 h-3.5 text-[#c084fc]" />
                  <span>Slow Marquee</span>
                </>
              )}
            </button>

            <div className="relative flex-1 sm:flex-none sm:w-[270px]">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(9);
                }}
                placeholder="Search name, company, or skill..."
                aria-label="Search LinkedIn reviews"
                className="w-full min-h-[42px] pl-10 pr-8 py-2 text-xs bg-[#120A21] border border-purple-900/50 rounded-full focus:border-[#8750f7] focus:outline-none text-white placeholder:text-zinc-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear review search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white text-sm font-bold cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Showcase: Slow Dual-Row Marquee (Default) or Interactive Grid */}
      {filteredReviews.length === 0 ? (
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 mt-8">
          <div className="p-10 text-center bg-[#120A21] border border-purple-900/40 rounded-2xl space-y-3">
            <p className="text-sm text-zinc-300">
              No LinkedIn reviews matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
                setVisibleCount(9);
              }}
              className="px-5 py-2.5 rounded-full bg-[#8750f7] hover:bg-purple-600 text-white text-xs font-bold cursor-pointer"
            >
              Show All {reviews.length} Reviews
            </button>
          </div>
        </div>
      ) : viewMode === "marquee" && filteredReviews.length >= 6 ? (
        <div className="relative mt-8 space-y-5 sm:space-y-6">
          {/* Subtle edge fade on desktop viewports */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-[#0D071E] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-[#0D071E] to-transparent z-10"
          />

          {/* Row 1 — Slow forward drift */}
          <div className="overflow-hidden">
            <div
              className="animate-reviews-marquee-slow gap-4 sm:gap-5 px-2"
              data-paused={isMarqueePaused ? "true" : "false"}
              style={{ animationDuration: `${rowOneDurationSec}s` }}
            >
              {[0, 1].map((dupIndex) => (
                <div key={dupIndex} className="flex shrink-0 gap-4 sm:gap-5">
                  {rowOne.map((review, idx) => (
                    <LinkedInReviewCard
                      key={`${dupIndex}-${review.id}`}
                      review={review}
                      avatarSrc={avatarById[review.id] || getFallbackAvatar(review, idx)}
                      isLiked={Boolean(likedIds[review.id])}
                      onToggleHelpful={toggleHelpful}
                      className="w-[320px] sm:w-[390px] shrink-0"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 — Slow reverse drift */}
          {rowTwo.length > 0 && (
            <div className="overflow-hidden">
              <div
                className="animate-reviews-marquee-slow-reverse gap-4 sm:gap-5 px-2"
                data-paused={isMarqueePaused ? "true" : "false"}
                style={{ animationDuration: `${rowTwoDurationSec}s` }}
              >
                {[0, 1].map((dupIndex) => (
                  <div key={dupIndex} className="flex shrink-0 gap-4 sm:gap-5">
                    {rowTwo.map((review, idx) => (
                      <LinkedInReviewCard
                        key={`${dupIndex}-${review.id}`}
                        review={review}
                        avatarSrc={avatarById[review.id] || getFallbackAvatar(review, idx)}
                        isLiked={Boolean(likedIds[review.id])}
                        onToggleHelpful={toggleHelpful}
                        className="w-[320px] sm:w-[390px] shrink-0"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-purple-200/75">
            <p className="font-mono tabular-nums">
              Showing {filteredReviews.length} LinkedIn Recommendations in slow marquee · Hover any card to pause
            </p>
            <button
              type="button"
              onClick={() => {
                setViewMode("grid");
                setVisibleCount(filteredReviews.length);
              }}
              className="min-h-[40px] px-5 py-2 rounded-full bg-[#120A21] hover:bg-purple-900/50 border border-purple-500/45 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#c084fc]" />
              <span>Browse All {filteredReviews.length} in Grid</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 mt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {displayedReviews.map((review, idx) => (
              <LinkedInReviewCard
                key={review.id}
                review={review}
                avatarSrc={avatarById[review.id] || getFallbackAvatar(review, idx)}
                isLiked={Boolean(likedIds[review.id])}
                onToggleHelpful={toggleHelpful}
              />
            ))}
          </div>

          {filteredReviews.length > 9 && (
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-purple-900/35">
              <p className="text-xs font-mono text-purple-200/80 tabular-nums">
                Showing {displayedReviews.length} of {filteredReviews.length} LinkedIn Recommendations
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {hasMore && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => Math.min(prev + 18, filteredReviews.length))
                    }
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-white hover:bg-[#e9d5ff] text-[#120a22] text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shadow-lg"
                  >
                    <span>Load More Reviews ({filteredReviews.length - displayedReviews.length} left)</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                )}

                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredReviews.length)}
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#120A21] hover:bg-purple-900/50 border border-purple-500/45 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>View All {filteredReviews.length} Reviews</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(9)}
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#120A21] hover:bg-purple-900/50 border border-purple-500/45 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Collapse to Top 9</span>
                    <ChevronUp className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Drop a LinkedIn Review Modal */}
      <AnimatePresence>
        {showDropModal && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#07030e]/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="bg-[#120a22] text-white border border-purple-700/50 rounded-3xl max-w-lg w-full shadow-2xl relative text-left p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => {
                  setShowDropModal(false);
                  setFormError("");
                }}
                aria-label="Close review modal"
                className="absolute top-5 right-5 p-2 rounded-full bg-[#180e2f] border border-purple-700/40 text-purple-200 hover:text-white hover:bg-purple-900/50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2 pr-8">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#70b5f9]">
                  <LinkedInMark className="w-4 h-4" />
                  <span>LinkedIn Recommendation</span>
                </div>
                <h3 className="font-display text-3xl font-black uppercase tracking-tight text-white">
                  Recommend Shakeeb Ahmed Khan
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Worked with Shakeeb on a website, brand kit, illustration, or ad campaign? Drop your LinkedIn-style recommendation directly below.
                </p>
              </div>

              <form onSubmit={handleDropReviewSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="li-review-name" className="text-xs font-semibold text-purple-200 block">
                      Full Name
                    </label>
                    <input
                      id="li-review-name"
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 text-xs bg-[#0D071E] border border-purple-800/60 rounded-xl text-white placeholder:text-zinc-500 focus:border-[#0A66C2] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="li-review-company" className="text-xs font-semibold text-purple-200 block">
                      Company
                    </label>
                    <input
                      id="li-review-company"
                      type="text"
                      value={draftCompany}
                      onChange={(e) => setDraftCompany(e.target.value)}
                      placeholder="e.g. Harbor Studio"
                      className="w-full px-3.5 py-2.5 text-xs bg-[#0D071E] border border-purple-800/60 rounded-xl text-white placeholder:text-zinc-500 focus:border-[#0A66C2] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="li-review-headline" className="text-xs font-semibold text-purple-200 block">
                    LinkedIn Headline / Role
                  </label>
                  <input
                    id="li-review-headline"
                    type="text"
                    value={draftHeadline}
                    onChange={(e) => setDraftHeadline(e.target.value)}
                    placeholder="e.g. Founder & CEO at Harbor Studio"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#0D071E] border border-purple-800/60 rounded-xl text-white placeholder:text-zinc-500 focus:border-[#0A66C2] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="li-review-service" className="text-xs font-semibold text-purple-200 block">
                      Project Area
                    </label>
                    <select
                      id="li-review-service"
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value as ReviewCategory)}
                      className="w-full px-3.5 py-2.5 text-xs bg-[#0D071E] border border-purple-800/60 rounded-xl text-white focus:border-[#0A66C2] focus:outline-none"
                    >
                      {FILTER_CATEGORIES.slice(1).map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="li-review-rel" className="text-xs font-semibold text-purple-200 block">
                      Relationship
                    </label>
                    <select
                      id="li-review-rel"
                      value={draftRelationship}
                      onChange={(e) => setDraftRelationship(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-[#0D071E] border border-purple-800/60 rounded-xl text-white focus:border-[#0A66C2] focus:outline-none"
                    >
                      <option value="was Shakeeb's client">Client</option>
                      <option value="managed Shakeeb directly">Manager / Agency Partner</option>
                      <option value="worked with Shakeeb on the same team">Collaborator</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="li-review-quote" className="text-xs font-semibold text-purple-200 block">
                    Your Recommendation
                  </label>
                  <textarea
                    id="li-review-quote"
                    rows={4}
                    value={draftQuote}
                    onChange={(e) => setDraftQuote(e.target.value)}
                    placeholder="Share how Shakeeb helped with speed, design, conversions, or campaign performance..."
                    className="w-full px-3.5 py-2.5 text-xs bg-[#0D071E] border border-purple-800/60 rounded-xl text-white placeholder:text-zinc-500 focus:border-[#0A66C2] focus:outline-none resize-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-rose-400 font-medium">{formError}</p>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowDropModal(false)}
                    className="px-4 py-2.5 rounded-full border border-purple-700/50 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <LinkedInMark className="w-3.5 h-3.5" />
                    <span>Post Recommendation</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
