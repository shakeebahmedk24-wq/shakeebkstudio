import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Palette,
  Sparkles,
  Layers,
  Copy,
  Check,
  Eye,
  X,
  Maximize2,
  Grid,
  Type,
  Sliders,
  Download,
  Share2,
  Bookmark,
  Smartphone,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Play,
  Pause
} from "lucide-react";

export interface GraphicItem {
  id: string;
  title: string;
  client: string;
  category: "Illustrations" | "Logos & Marks" | "Brand Identity" | "Social Media Kits" | "Mobile App" | "Packaging & Print" | "Marketing Banners" | string;
  description: string;
  aspectRatio: "1:1" | "16:9" | "4:5" | "9:16";
  dimensions: string;
  palette: string[];
  fonts: {
    heading: string;
    body: string;
  };
  tools: string[];
  imageUrl?: string;
  fallbackUrl?: string;
  featuredImgBg: string;
  tagline: string;
  specifications: {
    colorSpace: string;
    resolution: string;
    vectorDpi: string;
    fileFormats: string[];
  };
  designNotes: string;
}

export const GRAPHIC_PROJECTS: GraphicItem[] = [
  {
    id: "behance-showcase-terracotta-01",
    title: "Mono Blanco",
    client: "Mono Blanco — Climbing & Expedition Center",
    category: "Brand Identity",
    tagline: "Visual Identity Refresh for Climbing & Expedition Center",
    description: "Mono Blanco is a climbing and expedition center in Arequipa. In 2024, it aimed to refresh and professionalize its visual identity, creating a unique and authentic brand that conveys the energy, adrenaline, and movement of the extreme sports it promotes.",
    aspectRatio: "16:9",
    dimensions: "1400 x 720 px",
    palette: ["#F6ECDF", "#B6682B", "#D79359", "#483E37"],
    fonts: {
      heading: "Jost (Bold 800)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Photoshop", "Figma"],
    imageUrl: "/graphics-fast/behance-showcase-terracotta-01.webp",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-zinc-900 to-orange-950",
    specifications: {
      colorSpace: "CMYK & sRGB Pantone Match",
      resolution: "Ultra-HD Vector Master",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Master", "PDF Brand Deck", "SVG", "PNG High-Res"]
    },
    designNotes: "Visual identity refresh created for extreme sports and climbing center. Features custom angular mountain-block logomark, high-contrast terracotta and orange palette, apparel, reusable flasks, and social media feed guidelines."
  },
  {
    id: "behance-showcase-royal-indigo-02",
    title: "Sebas Baldeon",
    client: "Sebas Baldeon — Graphic Designer",
    category: "Brand Identity",
    tagline: "Personal Brand Rebranding & Star Geometry Identity System",
    description: "Sebas Baldeon is the rebranding of personal brand, reflecting the evolution of talent and style as a graphic designer. Features a clean, modern visual identity centered on stars—embodying dreams, inspiration, and infinite possibilities.",
    aspectRatio: "16:9",
    dimensions: "1400 x 720 px",
    palette: ["#F3E9DE", "#626BE4", "#A5A6D6", "#4F538D"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Figma", "Photoshop"],
    imageUrl: "/graphics-fast/behance-showcase-royal-indigo-02.webp",
    featuredImgBg: "bg-gradient-to-br from-indigo-950 via-zinc-900 to-violet-950",
    specifications: {
      colorSpace: "sRGB Digital & Pantone Spot Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Master", "SVG", "PDF Brand Kit", "Canva Master Kit"]
    },
    designNotes: "Personal brand rebrand featuring 3D acrylic-style SB monogram, star-pattern wallpaper grid, corporate stationery suite (lanyards, enamel pins, notebooks), and smartphone wallpapers."
  },
  {
    id: "behance-showcase-luxury-brass-03",
    title: "Nueva Face",
    client: "Nueva Face — Universidad Católica de Santa María",
    category: "Brand Identity",
    tagline: "Bold Visual Identity & Mascot Branding for Student Opinion Group",
    description: "Nueva Face, the oldest student opinion group at the Universidad Católica de Santa María, renewed its image in 2023 with a bold visual identity, high-contrast yellow & black posters, direct messaging, and the iconic Face Owl mascot.",
    aspectRatio: "16:9",
    dimensions: "1400 x 720 px",
    palette: ["#F6ECDE", "#F2C015", "#1C1C1E", "#3A3A3C"],
    fonts: {
      heading: "Jost (Bold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "InDesign", "Photoshop"],
    imageUrl: "/graphics-fast/behance-showcase-luxury-brass-03.webp",
    featuredImgBg: "bg-gradient-to-br from-stone-950 via-zinc-900 to-amber-950",
    specifications: {
      colorSpace: "CMYK & sRGB High-Contrast Profile",
      resolution: "Ultra-HD Vector Master",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Vector", "PDF Campaign Deck", "EPS", "PNG Transparent"]
    },
    designNotes: "Electoral campaign and student advocacy brand identity featuring bold yellow street banners, the geometric Face Owl emblem, speaker announcement posters ('Piensa Diferente'), and social challenge graphics."
  },
  {
    id: "behance-showcase-cyan-navy-04",
    title: "Festilec",
    client: "Festilec — Reading Festival in Arequipa",
    category: "Brand Identity",
    tagline: "Visual Identity & Amazonian Cultural Pattern System",
    description: "Festilec, the Reading Festival in Arequipa, is a platform that promotes literature and the arts. Created for its 2023 edition, integrating Amazonian identity and blending Tarapoto culture with the White City through botanical patterns and visual storytelling.",
    aspectRatio: "16:9",
    dimensions: "1400 x 720 px",
    palette: ["#F1E9DE", "#48B5B1", "#5D6593", "#363F49"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Figma", "Photoshop"],
    imageUrl: "/graphics-fast/behance-showcase-cyan-navy-04.webp",
    featuredImgBg: "bg-gradient-to-br from-cyan-950 via-zinc-900 to-slate-950",
    specifications: {
      colorSpace: "sRGB Digital & CMYK Coated Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Master", "SVG", "PDF Brand Deck", "PNG 24-bit"]
    },
    designNotes: "Cultural festival identity combining hand-drawn Amazonian floral motifs, architectural billboard displays, patterned gift wrapping, and mobile festival schedule apps."
  },
  {
    id: "brand-style-guide-master-01",
    title: "FiZZ — Electro Citrus Soft Drink",
    client: "FiZZ Beverages",
    category: "Brand Identity",
    tagline: "Full Citrus Soda Brand Identity, Can & Bottle Packaging System",
    description: "Complete visual brand identity and packaging architecture for FiZZ Electro Citrus Orange soft drink. Features vibrant citrus typography, aluminum can and glass bottle graphics, cardboard carrier packaging, and mobile order UI.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#f97316", "#22c55e", "#f8fafc"],
    fonts: {
      heading: "Jost (Bold 800)",
      body: "Inter"
    },
    tools: ["Canva Pro Studio", "Adobe Illustrator", "Vector AI"],
    imageUrl: "/graphics-fast/brand-style-guide-master-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/446160098/original/809d9ec1a07fdbc7284cc2cc8ec3677b614b5222/design-logo-brand-style-guide-or-brand-identity-guidelines-with-branding-kit.png",
    featuredImgBg: "bg-gradient-to-br from-slate-950 via-zinc-900 to-sky-950",
    specifications: {
      colorSpace: "CMYK & sRGB Dual Profile",
      resolution: "Ultra-HD Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["PDF Brand Book", "SVG", "AI Vector", "Canva Master Kit"]
    },
    designNotes: "Full visual identity specification deck designed to maintain complete visual consistency across print, web, and physical merchandise."
  },
  {
    id: "brand-style-guide-master-03",
    title: "foodlare™ — Fresh Grocery & Packaged Goods",
    client: "foodlare™ Supermarkets",
    category: "Social Media Kits",
    tagline: "Complete Supermarket Brand Guidelines, Packaging & Delivery Fleet Suite",
    description: "End-to-end corporate brand identity for foodlare™ frozen foods, grains, and packaged items. Features custom Raleway typography, eco-friendly tote bags, freezer pouch packaging, delivery van livery, and employee uniform branding.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#009136", "#fe8101", "#211f1f", "#ffffff"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Canva Pro Studio", "Adobe Illustrator", "Photoshop"],
    imageUrl: "/graphics-fast/brand-style-guide-master-03.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs3/446160098/original/c18805727018147c7bbc7921c5c9eba3ed680a0b/design-logo-brand-style-guide-or-brand-identity-guidelines-with-branding-kit.png",
    featuredImgBg: "bg-gradient-to-br from-stone-950 via-zinc-900 to-amber-950",
    specifications: {
      colorSpace: "sRGB & Pantone Dual Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "PDF Brand Book", "EPS", "Canva Brand Kit"]
    },
    designNotes: "Designed for seamless scalability across mobile apps, desktop dashboards, and high-impact print collateral."
  },
  {
    id: "pro-business-logo-01",
    title: "STRONG - Fitness & Apparel Brand System",
    client: "STRONG Athletics",
    category: "Logos & Marks",
    tagline: "High-Impact Athletic Monogram & Minimalist Brand System",
    description: "High-impact athletic logo and minimalist brand system designed for STRONG. Features gold-ratio geometric grid precision, apparel mockups, and bold fitness typography.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#84cc16", "#38bdf8", "#f8fafc"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Vector AI"],
    imageUrl: "/graphics-fast/pro-business-logo-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/468288690/original/2440b4994b7891a5e195fe136acf3f1f413add13/do-professional-business-logo-design-modern-minimalist-or-custom-design.png",
    featuredImgBg: "bg-gradient-to-br from-slate-950 via-zinc-900 to-lime-950",
    specifications: {
      colorSpace: "sRGB & Pantone Dual Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "AI Master", "PDF Brand Kit", "PNG 24-bit"]
    },
    designNotes: "Architected with negative-space optical balance and bold athletic styling."
  },
  {
    id: "modern-minimalist-logo-kit-01",
    title: "QANTRA - Modern Tech Logo & Branding Kit",
    client: "QANTRA Tech Systems",
    category: "Logos & Marks",
    tagline: "Custom Q-Monogram, Geometry Grid & Minimalist Brand Mark",
    description: "High-impact tech logo design and branding kit for QANTRA built with geometric grid precision. Features purple gradient Q-monograms, vector files, and brand assets.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#09090b", "#a855f7", "#e2e8f0", "#ffffff"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Vector AI"],
    imageUrl: "/graphics-fast/modern-minimalist-logo-kit-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/452286045/original/9a17ccb056f29c8603d6e10555987b0323372e03/do-modern-minimalist-logo-design-and-branding-kit.png",
    featuredImgBg: "bg-gradient-to-br from-slate-950 via-zinc-900 to-purple-950",
    specifications: {
      colorSpace: "sRGB & Pantone Dual Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "AI Master", "PDF Vector", "PNG 24-bit"]
    },
    designNotes: "Engineered with golden ratio circles, optical kerning adjustments, and versatile lockups."
  },
  {
    id: "modern-minimalist-logo-kit-02",
    title: "HELIXA - Executive Monogram & Brand Identity Kit",
    client: "HELIXA Corporate",
    category: "Logos & Marks",
    tagline: "Sleek Corporate X-Logomark, Sub-marks & Collateral Kit",
    description: "Sleek executive logo mark and minimal brand architecture kit for HELIXA. Includes primary X-logomarks, favicon variants, typography rules, and stationery dielines.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#f97316", "#334155", "#f8fafc"],
    fonts: {
      heading: "Syne / Jost",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/modern-minimalist-logo-kit-02.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs2/452286045/original/9904dbae6f367cd8c40cd49cd171414cb363b2aa/do-modern-minimalist-logo-design-and-branding-kit.jpg",
    featuredImgBg: "bg-gradient-to-br from-stone-950 via-zinc-900 to-orange-950",
    specifications: {
      colorSpace: "CMYK & RGB Dual Profile",
      resolution: "4K High Resolution",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI", "PDF", "SVG", "Canva Brand Kit"]
    },
    designNotes: "High-contrast visual hierarchy and precision logo grid for corporate ventures."
  },
  {
    id: "company-logo-design-01",
    title: "AQUATAP - Sustainable Water Brand & Logomark",
    client: "AQUATAP Water Co.",
    category: "Logos & Marks",
    tagline: "Eco-Friendly Emblem, Reusable Bottle Graphics & Brand Guide",
    description: "Custom sustainable water brand logo and identity suite created for AQUATAP. Features refillable tote bag dielines, clear space guidelines, and vibrant yellow-blue graphics.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#18181b", "#eab308", "#0284c7", "#fafafa"],
    fonts: {
      heading: "Jost / Syne",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Vector AI"],
    imageUrl: "/graphics-fast/company-logo-design-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/29744020/original/30583781c2143f33092256d056e924c889d017d3/a-disenar-el-logo-de-tu-empresa.jpg",
    featuredImgBg: "bg-gradient-to-br from-zinc-950 via-sky-950 to-amber-950",
    specifications: {
      colorSpace: "sRGB & Pantone Soft Profile",
      resolution: "4K Retina Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "AI Master", "PDF Vector", "PNG 24-bit"]
    },
    designNotes: "Designed for multi-device legibility, stamp foil printing, and digital applications."
  },
  {
    id: "custom-brand-logo-93",
    title: "NINETY THREE - Modern 93 Monogram & Vector Logomark",
    client: "93 NINETY THREE Streetwear",
    category: "Logos & Marks",
    tagline: "Precision Geometry 93 Monogram & Streetwear Identity System",
    description: "Ultra-sleek modern '93' monogram and custom vector logomark for NINETY THREE. Features optical negative-space balance, custom icon marks, and streetwear apparel branding.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#09090b", "#ec4899", "#3b82f6", "#ffffff"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/custom-brand-logo-93.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/8705034c51b1f57b868a477066cde537-1733173101306/93.jpg",
    featuredImgBg: "bg-gradient-to-br from-pink-950 via-zinc-950 to-blue-950",
    specifications: {
      colorSpace: "sRGB & CMYK Dual Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "PDF Vector", "AI", "PNG"]
    },
    designNotes: "Engineered for high scalability across mobile app icons, desktop headers, and signage."
  },
  {
    id: "business-logo-branding-kit-01",
    title: "Storlex - Cloud Data Logo & Social Media Kit",
    client: "Storlex Systems",
    category: "Social Media Kits",
    tagline: "Modern SaaS Business Logomark & Social Media Guidelines Kit",
    description: "Comprehensive business logo design, social media assets, and brand identity package for Storlex cloud platform. Includes custom green S-logomarks, color palette matrix, typography hierarchy, and social post templates.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#10b981", "#64748b", "#f8fafc"],
    fonts: {
      heading: "Syne / Jost",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Vector AI"],
    imageUrl: "/graphics-fast/business-logo-branding-kit-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/459458490/original/93671f01b7db9dc4b1ebbc1b505774c816bcbc15/do-business-logo-design-and-branding-kit-or-brand-identity-guidelines.jpg",
    featuredImgBg: "bg-gradient-to-br from-slate-950 via-emerald-950 to-zinc-900",
    specifications: {
      colorSpace: "CMYK & RGB Dual Profile",
      resolution: "Ultra-HD Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI", "PDF Brand Guide", "SVG", "Canva Kit"]
    },
    designNotes: "Features crisp geometric balance and modern corporate aesthetic."
  },
  {
    id: "business-logo-branding-kit-02",
    title: "MINTOPIA - Corporate Brand Book & Social Media Kit",
    client: "MINTOPIA Systems",
    category: "Social Media Kits",
    tagline: "Executive Social Brand Kit, Logo Lockups & Templates",
    description: "Sleek corporate brand book, social media promotional templates, and identity guidelines board created for MINTOPIA. Features primary logomark variations, social layouts, typography scales, and business card templates.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#18181b", "#0284c7", "#38bdf8", "#ffffff"],
    fonts: {
      heading: "Jost (Bold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/business-logo-branding-kit-02.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs2/459458490/original/57db30f9697d4ca85ec7c2936123eb6b9fdc0683/do-business-logo-design-and-branding-kit-or-brand-identity-guidelines.jpg",
    featuredImgBg: "bg-gradient-to-br from-sky-950 via-zinc-950 to-slate-900",
    specifications: {
      colorSpace: "sRGB & Pantone Profile",
      resolution: "4K High Resolution",
      vectorDpi: "300 DPI Vector",
      fileFormats: ["SVG", "PDF Master", "AI", "Canva Template"]
    },
    designNotes: "Tailored for executive leadership, corporate ventures, and high-impact print collateral."
  },
  {
    id: "ai-tech-app-icon-logo-01",
    title: "KRYPTON - AI Tech Startup Logo & App Icon Suite",
    client: "KRYPTON AI Systems",
    category: "Mobile App",
    tagline: "Modern Minimalist AI Tech Logo, App Icon & Mobile UI Kit",
    description: "Cutting-edge KRYPTON AI tech startup logo and app icon design kit. Features futuristic geometric shapes, dark mode gradient swatches, app store icon sets, and vector brand marks.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#09090b", "#f97316", "#06b6d4", "#ffffff"],
    fonts: {
      heading: "Syne / Jost",
      body: "JetBrains Mono"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Figma"],
    imageUrl: "/graphics-fast/ai-tech-app-icon-logo-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/467882940/original/e09839842f0eefbac8b7c5d94ed05756bf9a84a3/design-modern-minimal-ai-tech-startup-app-icon-logo-branding-kit-or-brand-book.jpg",
    featuredImgBg: "bg-gradient-to-br from-orange-950 via-cyan-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB & P3 Display Profile",
      resolution: "Retina 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "AI Master", "App Icon PNGs", "PDF Guide"]
    },
    designNotes: "Optimized for iOS/Android app store icons, dark mode SaaS UI, and AI startup pitch decks."
  },
  {
    id: "ai-tech-app-icon-logo-02",
    title: "Orvixal - Futuristic AI App Icon & Monogram System",
    client: "Orvixal Technologies",
    category: "Mobile App",
    tagline: "Minimal Tech Monogram, App Icon Matrix & Mobile UI Guidelines",
    description: "Futuristic Orvixal tech monogram and app icon matrix. Designed with neon purple accent highlights, sleek vector curves, and dark-theme brand collateral templates.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#ec4899", "#8b5cf6", "#f8fafc"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Figma"],
    imageUrl: "/graphics-fast/ai-tech-app-icon-logo-02.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs3/467882940/original/d102db3f5dd708aae3c6122a9356284da6de5704/design-modern-minimal-ai-tech-startup-app-icon-logo-branding-kit-or-brand-book.jpg",
    featuredImgBg: "bg-gradient-to-br from-purple-950 via-pink-950 to-slate-950",
    specifications: {
      colorSpace: "sRGB Digital & Vector",
      resolution: "4K High Resolution",
      vectorDpi: "300 DPI Vector Scale",
      fileFormats: ["SVG", "PDF Guide", "EPS", "Canva Kit"]
    },
    designNotes: "High-tech branding engineered for SaaS products, AI platforms, and mobile apps."
  },
  {
    id: "pagrow-brand-identity",
    title: "Wealth & Growth - Green Tech & AgTech Brand Identity",
    client: "Wealth & Growth Tech",
    category: "Logos & Marks",
    tagline: "Modern Sustainable Branding, Growth Icon & Identity System",
    description: "Modern Green Tech brand identity and leaf-growth logomark created for Wealth & Growth. Includes sustainable color palette standards, corporate presentation deck, and vector lockups.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#052e16", "#22c55e", "#a3e635", "#ffffff"],
    fonts: {
      heading: "Syne / Jost",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/pagrow-brand-identity.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/3ea21f5df67f941ab564e94f03b14e01-1767345245711/pagrow.jpg",
    featuredImgBg: "bg-gradient-to-br from-emerald-950 via-green-950 to-stone-900",
    specifications: {
      colorSpace: "CMYK & sRGB Eco Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "AI Master", "PDF Vector", "Canva Kit"]
    },
    designNotes: "Synthesizes natural organic growth forms with modern corporate technology precision."
  },
  {
    id: "pro-business-logo-02",
    title: "Fynkit - Outdoor & Apparel Brand Identity Kit",
    client: "Fynkit Outdoor Gear",
    category: "Logos & Marks",
    tagline: "Custom Business Monogram & Brand Architecture",
    description: "Sleek Fynkit corporate logomark and outdoor apparel brand identity kit featuring dark-canvas aesthetics, high-contrast swatches, and clean typographical lockups.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#18181b", "#10b981", "#64748b", "#fafafa"],
    fonts: {
      heading: "Syne / Jost",
      body: "Inter (Medium 500)"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/pro-business-logo-02.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs2/468288690/original/261a94d00d71c29c46b6e63aa7df96ce3ffb288c/do-professional-business-logo-design-modern-minimalist-or-custom-design.png",
    featuredImgBg: "bg-gradient-to-br from-zinc-950 via-emerald-950 to-slate-900",
    specifications: {
      colorSpace: "CMYK & RGB Dual Profile",
      resolution: "4K High Resolution",
      vectorDpi: "300 DPI Vector Scale",
      fileFormats: ["SVG", "PDF Vector", "EPS", "Canva Brand Kit"]
    },
    designNotes: "Features extreme visual legibility even at tiny favicon scales."
  },
  {
    id: "pro-business-logo-03",
    title: "ZENIFLIX - Global Logistics & Shipping Brand Identity",
    client: "ZENIFLIX Global",
    category: "Logos & Marks",
    tagline: "Luxury Emblem Design & Executive Logomark Board",
    description: "Bespoke ZENIFLIX yellow logistics mark and custom vector emblem. Includes full clear space specifications, primary/secondary lockup rules, and dark-theme presentation.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#09090b", "#fbbf24", "#3f3f46", "#f4f4f5"],
    fonts: {
      heading: "Jost (Black 900)",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Vector AI"],
    imageUrl: "/graphics-fast/pro-business-logo-03.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs3/468288690/original/5355ca8ccab7a9980358bd4b33e0b4397388ef7e/do-professional-business-logo-design-modern-minimalist-or-custom-design.png",
    featuredImgBg: "bg-gradient-to-br from-stone-950 via-amber-950 to-zinc-950",
    specifications: {
      colorSpace: "Pantone Metallic & sRGB",
      resolution: "Retina 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI", "PDF Master", "SVG", "PNG"]
    },
    designNotes: "Designed for luxury corporate identity, foil print stamping, and digital apps."
  },
  {
    id: "icecream-brand-packaging",
    title: "Chroma Cone - Artisan Gelato Brand Identity & Packaging",
    client: "Chroma Cone Gelato",
    category: "Logos & Marks",
    tagline: "Playful Food & Beverage Branding, Tub Packaging & Labels",
    description: "Vibrant visual identity and tub packaging dielines for Chroma Cone organic artisan gelato. Includes custom illustrations, retro-modern typography, and product label mockups.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#fef08a", "#f43f5e", "#0284c7", "#ffffff"],
    fonts: {
      heading: "Syne (ExtraBold)",
      body: "Jost"
    },
    tools: ["Adobe Illustrator Dielines", "Canva Pro Studio", "Photoshop 3D"],
    imageUrl: "/graphics-fast/icecream-brand-packaging.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/f7d826d77ef94f9bc81191050d82971f-1774348683558/icecream%20brand.png",
    featuredImgBg: "bg-gradient-to-br from-rose-950 via-zinc-900 to-amber-950",
    specifications: {
      colorSpace: "CMYK Packaging Profile",
      resolution: "Ultra-HD Packaging Dieline",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Dielines", "PDF Print Ready", "3D Mockup PSD", "SVG"]
    },
    designNotes: "Crafted with 1:1 scale container dieline vectors, bleed margins, and spot UV coating layers."
  },
  {
    id: "skincare-brand-identity",
    title: "GLOWVIA - Botanical Skincare Identity & Label Kit",
    client: "GLOWVIA Botanicals",
    category: "Logos & Marks",
    tagline: "Minimalist Cosmetic Branding, Dropper Bottle Labels & Boxes",
    description: "Organic cosmetic brand identity and packaging suite for GLOWVIA. Features minimalist typography, soothing muted earth swatches, dropper bottle label vectors, and unboxing carton design.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#1c1917", "#a7f3d0", "#78716c", "#fafaf9"],
    fonts: {
      heading: "Jost / Serif",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/skincare-brand-identity.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/511a095b5d16b50c107cbe4905221a3f-1774348848576/SkinCare%20(03).png",
    featuredImgBg: "bg-gradient-to-br from-emerald-950 via-stone-900 to-zinc-950",
    specifications: {
      colorSpace: "CMYK & sRGB Dual Profile",
      resolution: "Precision Vector Dieline",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["PDF Print", "AI Packaging", "Canva Brand Template", "PNG"]
    },
    designNotes: "Emphasizes eco-luxury aesthetics, clean ingredient typography, and subtle foil stamp accents."
  },
  {
    id: "softdrink-brand-packaging",
    title: "Chillza - Soda Beverage Packaging & Brand Identity",
    client: "Chillza Beverage Co.",
    category: "Logos & Marks",
    tagline: "High-Energy Beverage Branding & Aluminum Can Packaging",
    description: "Bold beverage branding and aluminum can wrapper packaging dielines for Chillza soda. Includes vibrant color combinations, fruit icons, flavor indicators, and retail pack display visuals.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#38bdf8", "#fb923c", "#ffffff"],
    fonts: {
      heading: "Jost (Black)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "3D Can Renderer"],
    imageUrl: "/graphics-fast/softdrink-brand-packaging.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/b4244f8412360f58cfe82b085ec9dfa4-1774348959826/Softdrink%20(2).png",
    featuredImgBg: "bg-gradient-to-br from-sky-950 via-slate-900 to-orange-950",
    specifications: {
      colorSpace: "CMYK Spot Color Profile",
      resolution: "High-Res 3D Packaging",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Can Wrapper", "PDF Print", "3D Can Mockup", "Canva Kit"]
    },
    designNotes: "Designed for high shelf visibility, metallic substrate inks, and dynamic brand presence."
  },
  {
    id: "modern-minimalist-identity-01",
    title: "Nexelink - Modern Tech Logo & Business System",
    client: "Nexelink Technologies",
    category: "Logos & Marks",
    tagline: "Corporate Minimalist Monogram & Style Guidelines Deck",
    description: "Clean contemporary logomark and master brand style guidelines kit for Nexelink. Built around clean sans-serif typography, geometric sub-marks, and multi-channel asset exports.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#09090b", "#a855f7", "#3f3f46", "#ffffff"],
    fonts: {
      heading: "Syne / Sans-Serif Bold",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/modern-minimalist-identity-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/470071074/original/f144660d94700ce4297400f792be8a4e4017292f/design-modern-minimalist-business-logo-with-brand-identity.jpg",
    featuredImgBg: "bg-gradient-to-br from-purple-950 via-zinc-900 to-slate-950",
    specifications: {
      colorSpace: "sRGB & Pantone Dual Profile",
      resolution: "Ultra-HD 4K Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "PDF Brand Guide", "AI Vector", "Canva Kit"]
    },
    designNotes: "Architected for creative agencies, media studios, and digital content creators."
  },
  {
    id: "3d-logo-card-suite-01",
    title: "FLUX - Athletic Training & Fitness Monogram System",
    client: "FLUX Athletics",
    category: "Logos & Marks",
    tagline: "3D Metallic Logomark & Premium Business Card Mockups",
    description: "Luxury FLUX monogram logo design and athletic studio collateral kit. Features embossed metallic accents, dark gym cardstock texture, and sleek typography.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#18181b", "#d97706", "#52525b", "#ffffff"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop 3D"],
    imageUrl: "/graphics-fast/3d-logo-card-suite-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/314390653/original/474fcfe779093c6d214d3ff482c3aae9ad33b967/minimalist-or-3d-logo-design-and-cards-for-your-business.jpeg",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-zinc-950 to-slate-900",
    specifications: {
      colorSpace: "CMYK Metallic Foil Profile",
      resolution: "3D High-Res Render",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Card Dielines", "PDF Print", "3D PSD", "Canva Template"]
    },
    designNotes: "Includes foil stamp masks, spot UV varnish vectors, and heavy cardstock specifications."
  },
  {
    id: "3d-logo-card-suite-02",
    title: "ntry - Modern Tech Monogram & Product Branding",
    client: "NTRY Tech Systems",
    category: "Logos & Marks",
    tagline: "3D Business Logomark, Corporate Letterhead & Cards",
    description: "Modern ntry corporate logo mark and full smartwatch/digital product branding kit. Includes purple logo lockups, corporate letterhead templates, and executive card dielines.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#0284c7", "#475569", "#f8fafc"],
    fonts: {
      heading: "Syne / Jost",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Vector AI"],
    imageUrl: "/graphics-fast/3d-logo-card-suite-02.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs3/314390653/original/61d3dc6e4e9696816a6000ac6c3146b401e5e8d2/minimalist-or-3d-logo-design-and-cards-for-your-business.jpeg",
    featuredImgBg: "bg-gradient-to-br from-sky-950 via-slate-950 to-zinc-900",
    specifications: {
      colorSpace: "CMYK & sRGB Dual Profile",
      resolution: "Ultra-HD Vector 4K",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "PDF Stationery", "AI Vector", "Canva Kit"]
    },
    designNotes: "Engineered for corporate holdings, financial firms, and executive leadership teams."
  },
  {
    id: "houso-brand-identity",
    title: "Houso Real Estate & Living",
    client: "Houso Brand Studio",
    category: "Marketing Banners",
    tagline: "Modern Unique Real Estate Logomark & Digital Marketing Suite",
    description: "Precision-engineered modern corporate logomark, digital display banners, and promotional ad creative suite created for Houso Real Estate & Living. Features custom geometric typography lockup and advertising templates.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0f172a", "#f59e0b", "#334155", "#ffffff"],
    fonts: {
      heading: "Jost (Bold 800)",
      body: "Inter (Regular 400)"
    },
    tools: ["Canva Pro Studio", "Adobe Illustrator", "Vector AI"],
    imageUrl: "/graphics-fast/houso-brand-identity.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/399841914/original/275004320664c5703588c0058bb2830b2d4d01f7/do-modern-unique-business-logo-design-for-your-brand.jpg",
    featuredImgBg: "bg-gradient-to-br from-slate-950 via-zinc-900 to-amber-950",
    specifications: {
      colorSpace: "CMYK & sRGB Dual Profile",
      resolution: "Ultra-HD Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "PDF Vector", "PNG 24-bit", "Canva Brand Kit"]
    },
    designNotes: "Engineered with precision grid alignment for real estate & architectural branding, ensuring high legibility across digital media, print, and physical collateral."
  },
  {
    id: "scholara-brand-identity",
    title: "Scholara EdTech Platform",
    client: "Scholara Global",
    category: "Marketing Banners",
    tagline: "Geometric Monogram & Educational Digital Marketing Ads",
    description: "High-impact minimalist brand identity, promotional web banners, and digital display ad creatives crafted for Scholara. Includes grid system analysis, vector display scales, and marketing layouts.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#18181b", "#38bdf8", "#e4e4e7", "#09090b"],
    fonts: {
      heading: "Syne / Sans (Bold 700)",
      body: "Jost"
    },
    tools: ["Canva Pro Studio", "Adobe Illustrator", "Photoshop"],
    imageUrl: "/graphics-fast/scholara-brand-identity.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs2/399841914/original/3f07eb9f0b4952ae561bd962f0de877e00ac3461/do-modern-unique-business-logo-design-for-your-brand.jpg",
    featuredImgBg: "bg-gradient-to-br from-zinc-950 via-slate-900 to-sky-950",
    specifications: {
      colorSpace: "sRGB & Pantone Soft Tone",
      resolution: "High-Res 4K Digital",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI", "PDF Vector", "Canva Master Template", "PNG"]
    },
    designNotes: "Designed to reflect modern educational authority, clean lines, and high-end aesthetic appeal across digital learning channels."
  },
  {
    id: "notewell-presentation-kit",
    title: "Notewell Productivity App",
    client: "Notewell Systems",
    category: "Mobile App",
    tagline: "Productivity App UI & Executive Presentation Board",
    description: "Complete mobile app brand presentation board for Notewell featuring primary logo marks, sub-marks, mobile interface mockups, app icon assets, and digital brand application mockups.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#09090b", "#10b981", "#27272a", "#f4f4f5"],
    fonts: {
      heading: "Jost (Black 900)",
      body: "JetBrains Mono"
    },
    tools: ["Canva Pro Studio", "Adobe Illustrator", "Photoshop"],
    imageUrl: "/graphics-fast/notewell-presentation-kit.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/9c98c064e449c79508c79306e09e7265-1776456635900/presenation%20image.jpg",
    featuredImgBg: "bg-gradient-to-br from-neutral-950 via-zinc-900 to-emerald-950",
    specifications: {
      colorSpace: "Grayscale & Dual Color",
      resolution: "Ultra-HD Crisp Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["SVG", "PDF Vector", "EPS", "Canva Brand Template"]
    },
    designNotes: "Stripped-back minimalist design focusing on productivity tools, dark mode interfaces, and stark contrast."
  },
  {
    id: "modern-branding-kit-01",
    title: "trustio™ — Fintech & Lending Identity",
    client: "trustio™ Financial Systems",
    category: "Marketing Banners",
    tagline: "Fintech Brand Architecture, Social Display Ads & Marketing Collateral",
    description: "End-to-end promotional identity and marketing suite for trustio™ lending platform. Features custom interlocking petal logo mark, Poppins typography standards, corporate business cards, and high-conversion social ad templates.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#007469", "#f9c500", "#faf3d6", "#b7c9c9"],
    fonts: {
      heading: "Poppins (Bold)",
      body: "Poppins (Regular)"
    },
    tools: ["Canva Pro Studio", "Adobe Illustrator", "Photoshop"],
    imageUrl: "/graphics-fast/modern-branding-kit-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/366978407/original/06bff92bfd5471590c6ce1f896dc6a6423217c96/design-modern-logo-branding-kit-with-complete-brand-identity.jpg",
    featuredImgBg: "bg-gradient-to-br from-emerald-950 via-zinc-900 to-amber-950",
    specifications: {
      colorSpace: "sRGB & CMYK Dual Profile",
      resolution: "4K Retina Vector",
      vectorDpi: "300 DPI Vector Scale",
      fileFormats: ["SVG", "PDF Print", "Canva Brand Kit", "PNG 24-bit"]
    },
    designNotes: "Designed for fintech and digital lending ventures requiring trusted institutional feel, balanced teal-gold warmth, and responsive social media assets."
  },
  {
    id: "packaging-bonjoy-burger-box-01",
    title: "Bonjoy Fast Food & Burger Packaging System",
    client: "Bonjoy Burger House",
    category: "Packaging & Print",
    tagline: "Custom Burger Box Dielines, Craft Bags & Takeout Packaging",
    description: "Vibrant fast-food packaging system featuring custom burger box folding dielines, illustrated kraft paper bags, and brand takeout collateral.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#ea580c", "#18181b", "#0284c7", "#ffffff"],
    fonts: {
      heading: "Jost (Bold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Photoshop 3D", "Canva Pro Studio"],
    imageUrl: "/graphics-fast/packaging-bonjoy-burger-box-01.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs/189379364/original/fe5800440b664d2abb77d82fba39133b89658514/design-professional-business-logo-with-free-3d-mock-ups-68d6.jpg",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-zinc-950 to-slate-900",
    specifications: {
      colorSpace: "CMYK Food-Grade",
      resolution: "4K Render",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["AI Food Box Dieline", "PDF Vector", "3D PSD Mockup"]
    },
    designNotes: "Custom eco-friendly fast food box folding dielines with vibrant orange branding."
  },
  {
    id: "packaging-paws-bites-pet-food-02",
    title: "Paws Bites Gourmet Pet Food Bag & Pouch Suite",
    client: "Paws Bites Pet Nutrition",
    category: "Packaging & Print",
    tagline: "Custom Stand-Up Pouch Dielines & Pet Food Bag Artwork",
    description: "Premium pet food bag and pouch dieline packaging system featuring bold typography, matte foil pouch finishes, and custom nutrition layout.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#9a3412", "#18181b", "#d4d4d8", "#ffffff"],
    fonts: {
      heading: "Syne / Bold",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Photoshop 3D", "Canva Pro"],
    imageUrl: "/graphics-fast/packaging-paws-bites-pet-food-02.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs2/189379364/original/e9c493f4e1452af740a7ec5936232b2a6cf408b1/design-professional-business-logo-with-free-3d-mock-ups-68d6.jpg",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-zinc-900 to-stone-900",
    specifications: {
      colorSpace: "CMYK Pouch Ink",
      resolution: "Ultra-HD Print Vector",
      vectorDpi: "300 DPI Print Ready",
      fileFormats: ["PDF Pouch Dieline", "AI Vector", "PSD Mockup"]
    },
    designNotes: "High-barrier pet treat pouch artwork engineered for retail stand-up display."
  },
  {
    id: "packaging-tasty-catch-takeout-box-03",
    title: "Tasty Catch Restaurant Takeout Box & Packaging",
    client: "Tasty Catch Fast Food",
    category: "Packaging & Print",
    tagline: "Die-Cut Carryout Box Packaging & Mascot Print Suite",
    description: "Fun and functional fast food carryout box design featuring vibrant dual-tone cyan & orange die-cut boxes with custom mascot illustrations.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#ea580c", "#0284c7", "#18181b", "#ffffff"],
    fonts: {
      heading: "Syne / ExtraBold",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Photoshop 3D", "Vector AI"],
    imageUrl: "/graphics-fast/packaging-tasty-catch-takeout-box-03.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs3/189379364/original/b8256889ac14def9845fccc4a96f16d4df5d4fdd/design-professional-business-logo-with-free-3d-mock-ups-68d6.jpg",
    featuredImgBg: "bg-gradient-to-br from-sky-950 via-orange-950 to-zinc-900",
    specifications: {
      colorSpace: "CMYK Food-Safe Inks",
      resolution: "4K Render",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Box Dieline", "PDF Print", "3D PSD"]
    },
    designNotes: "Playful carryout meal box dielines with integrated handle cutouts."
  },
  {
    id: "packaging-lumina-floral-mailer-box-04",
    title: "Lumina Floral Product Mailer & Subscription Box",
    client: "Lumina Floral Studio",
    category: "Packaging & Print",
    tagline: "Illustrated Mailer Box Dielines & Unboxing Print Collateral",
    description: "End-to-end ecommerce mailer box packaging featuring custom botanical floral artwork, printed product sleeves, and cohesive unboxing materials.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#f59e0b", "#e11d48", "#16a34a", "#ffffff"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/packaging-lumina-floral-mailer-box-04.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/images/q_auto:best,f_auto/gigs2/241548872/original/c2f917cc926075c3f2592b68f5ba873f5c19f4d3/design-mailer-box-design-product-box-design-along-with-3d-mockup.png",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-stone-900 to-slate-950",
    specifications: {
      colorSpace: "sRGB & CMYK",
      resolution: "4K High-Res Vector",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Mailer Dieline", "PDF Vector", "Canva Kit"]
    },
    designNotes: "Vibrant botanical graphics crafted for luxury e-commerce unboxing experiences."
  },
  {
    id: "packaging-pawsome-cat-treat-pouch-05",
    title: "Pawsome Cat Food Stand-Up Pouch Packaging",
    client: "Pawsome Pet Care",
    category: "Packaging & Print",
    tagline: "Playful Pet Food Foil Pouch Dieline & Label Suite",
    description: "Charming stand-up pouch packaging design for cat treats featuring custom vector cat illustrations, pastel green colorways, and nutrition callouts.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#22c55e", "#f97316", "#38bdf8", "#ffffff"],
    fonts: {
      heading: "Jost",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Photoshop", "Packaging Dieline CAD"],
    imageUrl: "/graphics-fast/packaging-pawsome-cat-treat-pouch-05.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/92a742216ce861d490efed22fd2785f9-1770139371884/1.png",
    featuredImgBg: "bg-gradient-to-br from-emerald-950 via-purple-950 to-zinc-950",
    specifications: {
      colorSpace: "CMYK Foil Pouch",
      resolution: "4K Print Ready",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Pouch Dieline", "PDF Print", "PSD"]
    },
    designNotes: "Matte finish barrier pouch dieline tailored for pet food retail channels."
  },
  {
    id: "packaging-ben-sue-food-suite-06",
    title: "Ben & Sue Artisan Ice Cream & Food Packaging",
    client: "Ben & Sue Artisan Foods",
    category: "Packaging & Print",
    tagline: "Bold Dual-Tone Packaging Cups, Boxes & Branding",
    description: "Retro-modern red & blue packaging suite featuring branded ice cream tubs, paper carryout bags, and custom food box dielines.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#dc2626", "#2563eb", "#fef3c7", "#ffffff"],
    fonts: {
      heading: "Syne / ExtraBold",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Canva Pro Studio", "Photoshop"],
    imageUrl: "/graphics-fast/packaging-ben-sue-food-suite-06.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/bdde2a5f392297100767406bed8bfbce-1760112632863/3-3.png",
    featuredImgBg: "bg-gradient-to-br from-red-950 via-blue-950 to-zinc-900",
    specifications: {
      colorSpace: "CMYK Food-Grade",
      resolution: "Ultra-HD Vector",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Cup Dieline", "PDF Vector", "PNG"]
    },
    designNotes: "High-contrast dual color branding rendered for gourmet frozen food & takeout."
  },
  {
    id: "packaging-miaow-pet-treats-07",
    title: "Miaow Premium Pet Snack & Pouch Packaging",
    client: "Miaow Pet Nutrition",
    category: "Packaging & Print",
    tagline: "Specialty Cat Snack Foil Pouch & Retail Box Artwork",
    description: "Vibrant yellow and purple stand-up pouch packaging for specialty salmon and chicken cat treats with playful vector mascot graphics.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#eab308", "#7e22ce", "#1c1917", "#ffffff"],
    fonts: {
      heading: "Syne / Bold",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Photoshop", "Vector AI"],
    imageUrl: "/graphics-fast/packaging-miaow-pet-treats-07.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/d17786a56c2e7504ad581438b0d87982-1760112905456/1.png",
    featuredImgBg: "bg-gradient-to-br from-yellow-950 via-purple-950 to-zinc-900",
    specifications: {
      colorSpace: "CMYK Pouch Ink",
      resolution: "4K Print Ready",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Pouch Dieline", "PDF Print", "EPS"]
    },
    designNotes: "Eye-catching dual flavor pouch designs engineered for supermarket pet aisles."
  },
  {
    id: "packaging-udcare-cosmetic-jar-08",
    title: "Udcare Cosmetic Container & Product Jar Suite",
    client: "Udcare Skincare",
    category: "Packaging & Print",
    tagline: "Minimalist Cosmetic Jar Packaging & Cylinder Tub Dielines",
    description: "Modern cylindrical skincare container packaging system with clean typography, matte pastel finishes, and custom product labels.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#f472b6", "#18181b", "#e4e4e7", "#ffffff"],
    fonts: {
      heading: "Jost (ExtraBold)",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Packaging Dielines", "Photoshop"],
    imageUrl: "/graphics-fast/packaging-udcare-cosmetic-jar-08.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/ab772d0f00f55b5f8fd9f40a19562709-1763547770092/1.png",
    featuredImgBg: "bg-gradient-to-br from-pink-950 via-fuchsia-950 to-zinc-950",
    specifications: {
      colorSpace: "CMYK & Pantone",
      resolution: "4K Vector",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Label Dieline", "PDF Print"]
    },
    designNotes: "Contemporary cylindrical packaging layout designed for luxury beauty lines."
  },
  {
    id: "packaging-regalate-beauty-tub-09",
    title: "Regalate Vegan Cosmetic Tub & Bath Packaging",
    client: "Regalate Cosmetics & Bath",
    category: "Packaging & Print",
    tagline: "Pink & Black Skincare Tub Packaging with Die-Cut Stickers",
    description: "Bespoke tub packaging suite for vegan skincare and bath products featuring custom typography, die-cut seal stickers, and high-contrast black & pink branding.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#f472b6", "#18181b", "#fef3c7", "#ffffff"],
    fonts: {
      heading: "Syne / Bold",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Photoshop 3D", "Canva Pro"],
    imageUrl: "/graphics-fast/packaging-regalate-beauty-tub-09.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/9c4441b1ba9c8fcb92a74d44a0086fa3-1770136878195/1.png",
    featuredImgBg: "bg-gradient-to-br from-pink-950 via-zinc-950 to-neutral-900",
    specifications: {
      colorSpace: "CMYK & Spot Ink",
      resolution: "4K Print Ready",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Tub Dieline", "PDF Vector", "PSD"]
    },
    designNotes: "Trendy Gen-Z aesthetic skincare packaging built for viral social e-commerce."
  },
  {
    id: "packaging-voltra-tech-box-10",
    title: "Voltra Audio & Tech Retail Packaging",
    client: "Voltra Acoustics",
    category: "Packaging & Print",
    tagline: "High-End Electronics Box Packaging & Unboxing Kit",
    description: "Modern retail box packaging for Voltra premium headphones and audio gear. Includes custom tray inserts, magnetic closure box dieline, and user manual booklet.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#0284c7", "#38bdf8", "#0f172a", "#f8fafc"],
    fonts: {
      heading: "Syne / ExtraBold",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Photoshop 3D", "Vector CAD"],
    imageUrl: "/graphics-fast/packaging-voltra-tech-box-10.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/a9ffb221c4eee2b6f9c0b581db5462c5-1783925710905/Voltra%20Image.jpg",
    featuredImgBg: "bg-gradient-to-br from-sky-950 via-slate-950 to-zinc-900",
    specifications: {
      colorSpace: "CMYK & sRGB Dual Profile",
      resolution: "4K High-Res Vector",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Box Dieline", "PDF Print", "3D PSD"]
    },
    designNotes: "Designed for premium consumer hardware retail shelf presence."
  },
  {
    id: "packaging-kraft-eco-box-11",
    title: "Eco-Friendly Kraft Retail Box Packaging",
    client: "EarthPack Eco Goods",
    category: "Packaging & Print",
    tagline: "Sustainable Brown Cardboard Shipping Box & Mailer Dielines",
    description: "Eco-friendly recycled kraft paper mailer and retail packaging design for Amazon/e-commerce brands. Features soy ink vector graphics, eco stamps, and tuck-top box dielines.",
    aspectRatio: "16:9",
    dimensions: "3840 x 2160 px",
    palette: ["#78350f", "#d97706", "#27272a", "#fef3c7"],
    fonts: {
      heading: "Jost",
      body: "Inter"
    },
    tools: ["Adobe Illustrator", "Packaging DielineCAD", "Photoshop"],
    imageUrl: "/graphics-fast/packaging-kraft-eco-box-11.webp",
    fallbackUrl: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto:best/v1/attachments/project_item/attachment/4d2cf32eb981f74f8d5e751565375525-1746427626810/eco%20friendly%20kraft%20amazon%20retail%20box%20packaging%20design%20brown%20cardboard.jpg",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-stone-900 to-zinc-950",
    specifications: {
      colorSpace: "CMYK Eco Ink Profile",
      resolution: "4K Print Ready",
      vectorDpi: "300 DPI",
      fileFormats: ["AI Tuck Top Dieline", "PDF Vector", "PNG"]
    },
    designNotes: "Sustainable cardboard box artwork for e-commerce, Amazon FBA, and retail shipping."
  }
,
{
    "id": "mobile-app-book-reading-01",
    "title": "Lumina Reader - Digital Book Reading & Library App",
    "client": "Lumina Media",
    "category": "Mobile App",
    "tagline": "eBook Reader, Audiobooks & Personal Library UI Kit",
    "description": "Sleek dark-mode digital book reading application featuring minimalist typography, custom reading stats, interactive bookmarking, and audiobook player controls.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#6366f1",
      "#a5b4fc",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Jost"
    },
    "tools": [
      "Figma",
      "Adobe XD",
      "iOS Design System"
    ],
    "imageUrl": "/graphics-fast/mobile-app-book-reading-01.webp",
    "featuredImgBg": "bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB & P3 Display",
      "resolution": "4K Mobile Design",
      "vectorDpi": "300 DPI Retina",
      "fileFormats": [
        "Figma Source",
        "PNG UI Kit",
        "PDF Guide"
      ]
    },
    "designNotes": "Designed for immersive mobile reading, night mode comfort, and effortless book tracking."
  },
  {
    "id": "mobile-app-activity-tracker-02",
    "title": "PacePulse - Activity & Fitness Tracking Mobile UI",
    "client": "PacePulse Athletics",
    "category": "Mobile App",
    "tagline": "Real-Time GPS Running, Heart Rate & Workout Analytics",
    "description": "High-performance fitness tracking mobile interface featuring live route maps, calorie burning metrics, heart rate zones, and dark-theme workout summaries.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#18181b",
      "#22c55e",
      "#0ea5e9",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Syne / Bold",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "iOS UI Kit",
      "Photoshop"
    ],
    "imageUrl": "/graphics-fast/mobile-app-activity-tracker-02.webp",
    "featuredImgBg": "bg-gradient-to-br from-emerald-950 via-zinc-900 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Display P3",
      "resolution": "Retina Mobile UI",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma UI Kit",
        "SVG Vector Icons",
        "PNG"
      ]
    },
    "designNotes": "Engineered for active athletes, dark mode workouts, and seamless smartwatch sync."
  },
  {
    "id": "mobile-app-food-recipes-03",
    "title": "SavorCraft - Gourmet Recipes & Cooking Guide App",
    "client": "Savor Kitchens",
    "category": "Mobile App",
    "tagline": "Interactive Cooking Steps, Meal Planning & Ingredient Lists",
    "description": "Vibrant recipe discovery mobile application with step-by-step cooking timers, dietary filter tags, video tutorials, and automated grocery list sync.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#ea580c",
      "#f59e0b",
      "#18181b",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Android Material You",
      "Prototyping"
    ],
    "imageUrl": "/graphics-fast/mobile-app-food-recipes-03.webp",
    "featuredImgBg": "bg-gradient-to-br from-orange-950 via-amber-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Digital",
      "resolution": "4K Retina Display",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma Component Kit",
        "SVG Icons",
        "PNG"
      ]
    },
    "designNotes": "Tailored for food enthusiasts, home chefs, and meal preparation planners."
  },
  {
    "id": "mobile-app-saas-interface-04",
    "title": "Aetherial - Modern Mobile App Interface & Design System",
    "client": "Aetherial Tech",
    "category": "Mobile App",
    "tagline": "Neomorphic SaaS Controls, Mobile Analytics & Widget Matrix",
    "description": "Clean, modern mobile app design system featuring interactive dashboard widgets, smooth micro-interactions, and responsive layout guidelines for iOS & Android.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#38bdf8",
      "#818cf8",
      "#f8fafc"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Figma Tokens",
      "Principle"
    ],
    "imageUrl": "/graphics-fast/mobile-app-saas-interface-04.webp",
    "featuredImgBg": "bg-gradient-to-br from-sky-950 via-indigo-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Display",
      "resolution": "4K Mobile Resolution",
      "vectorDpi": "300 DPI Vector Scale",
      "fileFormats": [
        "Figma System",
        "Figma Tokens",
        "PNG Showcase"
      ]
    },
    "designNotes": "Designed for SaaS applications, admin mobile controls, and complex cloud dashboards."
  },
  {
    "id": "mobile-app-hydration-step-counter-05",
    "title": "AquaStep - Hydration & Daily Step Tracking App",
    "client": "AquaStep Health",
    "category": "Mobile App",
    "tagline": "Smart Water Intake Reminders, Pedometer & Health Streaks",
    "description": "Engaging wellness mobile UI combining water hydration tracking with daily step counting, achievement badges, and weekly progress charts.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0284c7",
      "#10b981",
      "#0f172a",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "iOS Human Interface",
      "Adobe Illustrator"
    ],
    "imageUrl": "/graphics-fast/mobile-app-hydration-step-counter-05.webp",
    "featuredImgBg": "bg-gradient-to-br from-cyan-950 via-teal-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "Retina 4K",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma UI Kit",
        "SVG Vector Set",
        "PNG"
      ]
    },
    "designNotes": "Motivating health tracking interface built for habit building and daily water goals."
  },
  {
    "id": "mobile-app-recipe-maker-06",
    "title": "FlavorFit - Smart Recipe Maker & Meal Prep App",
    "client": "FlavorFit Global",
    "category": "Mobile App",
    "tagline": "AI Pantry Scanner, Calorie Counting & Custom Recipe Builder",
    "description": "Intuitive culinary mobile UI enabling users to generate recipes based on available pantry ingredients, track macronutrients, and save meal prep schedules.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#16a34a",
      "#eab308",
      "#18181b",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Syne / Bold",
      "body": "Jost"
    },
    "tools": [
      "Figma",
      "Prototyping",
      "Photoshop"
    ],
    "imageUrl": "/graphics-fast/mobile-app-recipe-maker-06.webp",
    "featuredImgBg": "bg-gradient-to-br from-green-950 via-yellow-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Display",
      "resolution": "4K Mobile Graphics",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma Source",
        "PNG UI Screens",
        "PDF Spec"
      ]
    },
    "designNotes": "Smart culinary experience tailored for dietary customization and grocery management."
  },
  {
    "id": "mobile-app-money-tracker-07",
    "title": "VaultFlow - Personal Finance & Money Tracker App",
    "client": "VaultFlow Financial",
    "category": "Mobile App",
    "tagline": "Automated Expense Categorization, Budgeting & Savings Goals",
    "description": "Sleek fintech mobile app featuring real-time cashflow analytics, monthly budget breakdown cards, recurring bill alerts, and financial goal tracking.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#09090b",
      "#10b981",
      "#6366f1",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Fintech Design System",
      "Figma Auto Layout"
    ],
    "imageUrl": "/graphics-fast/mobile-app-money-tracker-07.webp",
    "featuredImgBg": "bg-gradient-to-br from-emerald-950 via-indigo-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K Mobile Resolution",
      "vectorDpi": "300 DPI Vector Scale",
      "fileFormats": [
        "Figma Component Kit",
        "SVG Icons",
        "PNG"
      ]
    },
    "designNotes": "High-security financial interface with dark theme elegance and budget clarity."
  },
  {
    "id": "mobile-app-home-rental-08",
    "title": "HavenFinder - Real Estate & Home Rental Mobile App",
    "client": "Haven Real Estate",
    "category": "Mobile App",
    "tagline": "Map Search Filters, Virtual 3D Property Tours & Booking",
    "description": "Modern real estate discovery app with interactive map view, verified property listings, host messaging, and instant lease booking workflows.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#f59e0b",
      "#38bdf8",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "ProtoPie",
      "Adobe XD"
    ],
    "imageUrl": "/graphics-fast/mobile-app-home-rental-08.webp",
    "featuredImgBg": "bg-gradient-to-br from-sky-950 via-amber-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K Mobile Graphics",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma File",
        "ProtoPie Mockup",
        "PNG"
      ]
    },
    "designNotes": "Optimized for home buyers, apartment renters, and luxury property managers."
  },
  {
    "id": "mobile-app-crypto-wallet-09",
    "title": "Nexus Crypto - Web3 Wallet & Asset Management App",
    "client": "Nexus Labs",
    "category": "Mobile App",
    "tagline": "Multi-Chain Token Swaps, NFT Gallery & Portfolio Tracking",
    "description": "Dark-mode Web3 crypto wallet interface featuring live token candlestick charts, biometric security authorization, staking yields, and NFT collection previews.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#09090b",
      "#8b5cf6",
      "#06b6d4",
      "#ffffff"
    ],
    "fonts": {
      "heading": "JetBrains Mono / Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Web3 UI Kit",
      "After Effects"
    ],
    "imageUrl": "/graphics-fast/mobile-app-crypto-wallet-09.webp",
    "featuredImgBg": "bg-gradient-to-br from-purple-950 via-cyan-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB & P3 Profile",
      "resolution": "4K Mobile Display",
      "vectorDpi": "300 DPI Vector",
      "fileFormats": [
        "Figma Source",
        "SVG Icons",
        "PNG Kit"
      ]
    },
    "designNotes": "Built for DeFi traders, Web3 enthusiasts, and crypto asset portfolio managers."
  },
  {
    "id": "mobile-app-saas-design-system-10",
    "title": "Zenith Mobile UI - SaaS Design System & App Components",
    "client": "Zenith Digital",
    "category": "Mobile App",
    "tagline": "Comprehensive iOS & Android Component Matrix & Micro-Interactions",
    "description": "Master mobile UI component library featuring over 150+ re-usable screen layouts, custom tab bars, navigation drawers, and stateful buttons.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#18181b",
      "#6366f1",
      "#10b981",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Figma Tokens",
      "Design System Matrix"
    ],
    "imageUrl": "/graphics-fast/mobile-app-saas-design-system-10.webp",
    "featuredImgBg": "bg-gradient-to-br from-indigo-950 via-emerald-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Display",
      "resolution": "4K High Resolution",
      "vectorDpi": "300 DPI Vector Scale",
      "fileFormats": [
        "Figma Master Library",
        "Tokens JSON",
        "PNG"
      ]
    },
    "designNotes": "Complete mobile component system for rapid prototyping and enterprise mobile design."
  },
  {
    "id": "mobile-app-yumhub-food-delivery-11",
    "title": "YumHub - On-Demand Food Delivery & Restaurant App",
    "client": "YumHub Express",
    "category": "Mobile App",
    "tagline": "Live Courier GPS Tracking, Menu Customizer & Instant Checkout",
    "description": "Vibrant food ordering mobile application with live driver map navigation, customized dish options, reward points tracking, and seamless 1-tap checkout.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#dc2626",
      "#f59e0b",
      "#18181b",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Syne / Bold",
      "body": "Jost"
    },
    "tools": [
      "Figma",
      "Food Tech UI",
      "Adobe Illustrator"
    ],
    "imageUrl": "/graphics-fast/mobile-app-yumhub-food-delivery-11.webp",
    "featuredImgBg": "bg-gradient-to-br from-red-950 via-amber-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Digital",
      "resolution": "4K Mobile Resolution",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma UI Kit",
        "SVG Icons",
        "PNG"
      ]
    },
    "designNotes": "High-converting mobile UI designed for restaurants, ghost kitchens, and food delivery platforms."
  },
  {
    "id": "mobile-app-transit-mobility-12",
    "title": "MetroGo - Smart Urban Mobility & Transit Navigation",
    "client": "MetroGo Mobility",
    "category": "Mobile App",
    "tagline": "Real-Time Bus & Subway Schedules, Digital Tickets & Route Maps",
    "description": "Clean city transit companion mobile app offering live public transport arrival times, contactless NFC ticket passes, and interactive route guidance.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0284c7",
      "#0f172a",
      "#38bdf8",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Mapbox UI",
      "Prototyping"
    ],
    "imageUrl": "/graphics-fast/mobile-app-transit-mobility-12.webp",
    "featuredImgBg": "bg-gradient-to-br from-sky-950 via-slate-900 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Display",
      "resolution": "4K Mobile Graphics",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma File",
        "SVG Transit Map",
        "PNG"
      ]
    },
    "designNotes": "Accessible transit mobile application engineered for commuters and smart city travelers."
  },
  {
    "id": "mobile-app-task-lifestyle-dashboard-13",
    "title": "DailyFocus - Productivity, Tasks & Lifestyle Dashboard",
    "client": "DailyFocus Inc",
    "category": "Mobile App",
    "tagline": "Habit Building, Daily Planner & Pomodoro Focus Timer",
    "description": "Minimalist productivity mobile UI engineered for goal setting, habit streak tracking, interactive task boards, and focus timer sessions.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#f43f5e",
      "#8b5cf6",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "iOS Human Interface",
      "Adobe XD"
    ],
    "imageUrl": "/graphics-fast/mobile-app-task-lifestyle-dashboard-13.webp",
    "featuredImgBg": "bg-gradient-to-br from-rose-950 via-purple-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K Mobile Resolution",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma Component Kit",
        "PNG UI",
        "PDF Specs"
      ]
    },
    "designNotes": "Refined daily organizer mobile experience promoting focus, habits, and clean task management."
  },
  {
    "id": "mobile-app-digital-wallet-banking-14",
    "title": "PayPulse - NeoBank Digital Wallet & Card Manager",
    "client": "PayPulse Technologies",
    "category": "Mobile App",
    "tagline": "Contactless P2P Money Transfer, Virtual Cards & Spend Analytics",
    "description": "Next-generation mobile banking experience featuring instant peer-to-peer transfers, virtual debit card controls, spending limits, and dark-mode security.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#09090b",
      "#3b82f6",
      "#10b981",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "JetBrains Mono"
    },
    "tools": [
      "Figma",
      "Fintech UI",
      "Figma Auto Layout"
    ],
    "imageUrl": "/graphics-fast/mobile-app-digital-wallet-banking-14.webp",
    "featuredImgBg": "bg-gradient-to-br from-blue-950 via-emerald-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K Mobile Display",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma Source",
        "SVG Icons",
        "PNG Kit"
      ]
    },
    "designNotes": "Secure digital banking UI built for modern neo-banks, virtual cards, and payment processors."
  },
  {
    "id": "mobile-app-ecommerce-shopping-15",
    "title": "Moda Luxe - High-Fashion E-Commerce Mobile App",
    "client": "Moda Luxe Apparel",
    "category": "Mobile App",
    "tagline": "Immersive Lookbooks, AR Try-On & Fast Cart Checkout",
    "description": "Luxury fashion mobile shopping application crafted with high-definition product cards, wishlists, size recommender, and frictionless checkout.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#18181b",
      "#d97706",
      "#71717a",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Jost"
    },
    "tools": [
      "Figma",
      "Shopify Mobile Engine",
      "Photoshop"
    ],
    "imageUrl": "/graphics-fast/mobile-app-ecommerce-shopping-15.webp",
    "featuredImgBg": "bg-gradient-to-br from-amber-950 via-zinc-900 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K High Resolution",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma UI Kit",
        "PNG Product Screens",
        "PDF Spec"
      ]
    },
    "designNotes": "Premium mobile shopping layout designed for boutique fashion houses and apparel brands."
  },
  {
    "id": "mobile-app-fintech-roger-lai-16",
    "title": "FinNova - Smart Investment & Portfolio Mobile UI",
    "client": "Roger Lai Ventures",
    "category": "Mobile App",
    "tagline": "Automated Stock Investing, Dividends & Asset Allocation",
    "description": "Sophisticated wealth management mobile interface presenting real-time stock ticker graphs, dividend projections, and portfolio risk assessments.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#22c55e",
      "#6366f1",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Fintech Design System",
      "ProtoPie"
    ],
    "imageUrl": "/graphics-fast/mobile-app-fintech-roger-lai-16.webp",
    "featuredImgBg": "bg-gradient-to-br from-green-950 via-indigo-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Display P3",
      "resolution": "4K Mobile UI",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma Source",
        "SVG Charts",
        "PNG"
      ]
    },
    "designNotes": "Investment dashboard UI designed for stock portfolios, ETF trading, and personal wealth advisors."
  },
  {
    "id": "mobile-app-mockup-showcase-17",
    "title": "OmniApp - Universal Mobile App Framework & Mockups",
    "client": "Omni Digital Studio",
    "category": "Mobile App",
    "tagline": "3D Isometric Smartphone Mockups & App Design System",
    "description": "High-impact 3D device showcase displaying multi-screen app onboarding flows, contextual push notifications, and adaptive light/dark themes.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#09090b",
      "#a855f7",
      "#ec4899",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Syne / ExtraBold",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Photoshop 3D",
      "After Effects"
    ],
    "imageUrl": "/graphics-fast/mobile-app-mockup-showcase-17.webp",
    "featuredImgBg": "bg-gradient-to-br from-purple-950 via-fuchsia-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K High Resolution",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "3D PSD Mockup",
        "Figma File",
        "PNG"
      ]
    },
    "designNotes": "Designed for App Store preview screenshots, pitch decks, and portfolio showcases."
  },
  {
    "id": "mobile-app-social-chat-18",
    "title": "Chirp & Circle - Real-Time Social Chat & Community App",
    "client": "Circle Networks",
    "category": "Mobile App",
    "tagline": "Voice Rooms, Group Messaging & Media Sharing UI",
    "description": "Modern community mobile messaging interface with voice channel rooms, media attachments, custom chat themes, and reaction badges.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#06b6d4",
      "#f43f5e",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "iOS UI Kit",
      "Prototyping"
    ],
    "imageUrl": "/graphics-fast/mobile-app-social-chat-18.webp",
    "featuredImgBg": "bg-gradient-to-br from-cyan-950 via-rose-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Display",
      "resolution": "4K Mobile Resolution",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma Source",
        "SVG Chat Icons",
        "PNG"
      ]
    },
    "designNotes": "Interactive social community UI crafted for instant messaging and voice hangouts."
  },
  {
    "id": "mobile-app-ui-mockup-19",
    "title": "Apex Mobile - Enterprise App Interface & Component Kit",
    "client": "Apex Mobile Systems",
    "category": "Mobile App",
    "tagline": "High-Density Enterprise Mobile Dashboards & Navigation",
    "description": "Enterprise-grade mobile application design kit with data tables, multi-step forms, real-time sync indicators, and dark mode interface elements.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#18181b",
      "#3b82f6",
      "#10b981",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Design System Kit",
      "Photoshop"
    ],
    "imageUrl": "/graphics-fast/mobile-app-ui-mockup-19.webp",
    "featuredImgBg": "bg-gradient-to-br from-blue-950 via-emerald-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K Mobile Graphics",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma System File",
        "PNG Screens",
        "PDF Spec"
      ]
    },
    "designNotes": "Built for enterprise B2B mobile tools, field operations, and corporate management."
  },
  {
    "id": "mobile-app-health-wellness-20",
    "title": "VitalSync - Health, Sleep & Wellness Tracking App",
    "client": "VitalSync Health",
    "category": "Mobile App",
    "tagline": "Sleep Cycle Analysis, Meditation Guidance & Biometric Logs",
    "description": "Calming wellness mobile UI integrating REM sleep analytics, guided mindfulness audio sessions, daily mood journals, and wearable device sync.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#a855f7",
      "#38bdf8",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "HealthKit Design",
      "Adobe Illustrator"
    ],
    "imageUrl": "/graphics-fast/mobile-app-health-wellness-20.webp",
    "featuredImgBg": "bg-gradient-to-br from-purple-950 via-sky-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K Mobile Resolution",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma File",
        "SVG Wellness Icons",
        "PNG"
      ]
    },
    "designNotes": "Holistic health tracking mobile experience focused on sleep quality, stress reduction, and biometrics."
  },
  {
    "id": "mobile-app-creative-ui-concept-21",
    "title": "Vivid UI - Creative Mobile App Experience & Motion",
    "client": "Vivid Mobile Lab",
    "category": "Mobile App",
    "tagline": "Bold Visual Aesthetics, Custom Gestures & Micro-Animations",
    "description": "Innovative mobile UX exploration featuring custom gesture interactions, vivid color accent transitions, and expressive typography layouts.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#09090b",
      "#f97316",
      "#eab308",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Syne / Bold",
      "body": "Jost"
    },
    "tools": [
      "Figma",
      "Principle",
      "After Effects"
    ],
    "imageUrl": "/graphics-fast/mobile-app-creative-ui-concept-21.webp",
    "featuredImgBg": "bg-gradient-to-br from-orange-950 via-amber-950 to-zinc-950",
    "specifications": {
      "colorSpace": "sRGB Display",
      "resolution": "4K Mobile Resolution",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma Prototype",
        "Motion Video",
        "PNG"
      ]
    },
    "designNotes": "Next-gen creative mobile application designed for Gen-Z engagement and expressive branding."
  },
  {
    "id": "mobile-app-clean-dashboard-22",
    "title": "NovaDash - Clean Mobile Analytics & Control App",
    "client": "NovaDash Tech",
    "category": "Mobile App",
    "tagline": "Real-Time Data Visualization, KPI Cards & User Control Center",
    "description": "High-clarity mobile control dashboard featuring dynamic metric cards, interactive line charts, user activity logs, and push notification alerts.",
    "aspectRatio": "16:9",
    "dimensions": "3840 x 2160 px",
    "palette": [
      "#0f172a",
      "#10b981",
      "#6366f1",
      "#ffffff"
    ],
    "fonts": {
      "heading": "Jost",
      "body": "Inter"
    },
    "tools": [
      "Figma",
      "Mobile Charts Engine",
      "Figma Tokens"
    ],
    "imageUrl": "/graphics-fast/mobile-app-clean-dashboard-22.webp",
    "featuredImgBg": "bg-gradient-to-br from-teal-950 via-indigo-950 to-slate-950",
    "specifications": {
      "colorSpace": "sRGB Profile",
      "resolution": "4K Mobile UI",
      "vectorDpi": "300 DPI",
      "fileFormats": [
        "Figma UI Kit",
        "SVG Chart Assets",
        "PNG"
      ]
    },
    "designNotes": "Sleek mobile control center providing real-time operational insights and analytics."
  },
  {
    id: "illustration-chibi-onesie-squad-01",
    title: "Chibi Squad - Full-Body Character Lineup",
    client: "Custom Character Commission",
    category: "Illustrations",
    tagline: "Stylized Cel-Shaded Chibi Mascots & Halftone Typography",
    description: "Expressive five-character full-body chibi illustration featuring custom animal onesie costumes—unicorn, puppy, white tiger, monkey, and bear—paired with halftone purple editorial display lettering.",
    aspectRatio: "16:9",
    dimensions: "2855 x 1860 px",
    palette: ["#8b5cf6", "#e9d5ff", "#a16207", "#1e1b4b"],
    fonts: {
      heading: "Halftone Display",
      body: "Jost"
    },
    tools: ["Clip Studio Paint", "Adobe Photoshop", "Digital Lineart"],
    imageUrl: "/graphics/illustrations/full-body-chibi-art-illustration.png",
    featuredImgBg: "bg-gradient-to-br from-purple-950 via-violet-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB & CMYK Print",
      resolution: "Ultra-HD 2855px Master",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Layered", "PNG Transparent", "Print Poster"]
    },
    designNotes: "Crisp cel-shaded ink linework with bespoke eye highlights, expressive poses, and custom halftone purple header framing."
  },
  {
    id: "illustration-woodland-rangers-02",
    title: "Woodland Guardians - Fantasy Duo Concept Art",
    client: "Fantasy Novel & Game Concept",
    category: "Illustrations",
    tagline: "Atmospheric Medieval Forest Character Painting",
    description: "Moody painterly concept piece depicting a young bow-wielding scout and seasoned bearded swordsman navigating a gnarled ancient woodland lit by drifting forest embers.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#1e291e", "#6b705c", "#a3b18a", "#d4a373"],
    fonts: {
      heading: "Cinzel",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Wacom Cintiq", "Custom Foliage Brushes"],
    imageUrl: "/graphics/illustrations/18948dc74a9995569bd32bde654ba6a9b7f1ed16.jpg",
    featuredImgBg: "bg-gradient-to-br from-emerald-950 via-stone-900 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Studio",
      resolution: "300 DPI Illustration",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Layered", "JPEG High-Res", "TIFF"]
    },
    designNotes: "Built on strong chiaroscuro depth separation between mist-washed forest trunks and the armored sword focal plane."
  },
  {
    id: "illustration-storm-galleon-03",
    title: "Tempest Galleon - Maritime Seascape Painting",
    client: "Book Cover & Maritime Key Art",
    category: "Illustrations",
    tagline: "Dramatic Backlit Tall Ship Breaking Through Ocean Squall",
    description: "High-drama naval illustration of a three-masted galleon cutting across churning dark waves beneath bruised storm clouds, illuminated by warm lantern-gold horizon glow.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#0f172a", "#1e293b", "#d97706", "#cbd5e1"],
    fonts: {
      heading: "Cinzel",
      body: "Inter"
    },
    tools: ["Adobe Photoshop", "Matte Painting", "Atmospheric Lighting"],
    imageUrl: "/graphics/illustrations/a8a37dc97419cff49d4cbb431f0501be83b53c76.jpg",
    featuredImgBg: "bg-gradient-to-br from-slate-950 via-amber-950/40 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Wide Gamut",
      resolution: "300 DPI Key Art",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Master", "CMYK Book Jacket", "PNG"]
    },
    designNotes: "Warm-versus-cool complementary rim lighting emphasizes billowing canvas sails and churning bow spray."
  },
  {
    id: "illustration-solar-portrait-04",
    title: "Amber Halo - Expressive Digital Portrait",
    client: "Editorial Portrait Commission",
    category: "Illustrations",
    tagline: "Painterly Character Portrait with Warm Halo & Teal Sparks",
    description: "Richly textured digital portrait combining expressive impasto brushwork, crimson cloak folds, a warm golden sun disc, and vibrant cyan ambient flecks.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#b91c1c", "#d97706", "#06b6d4", "#1c1917"],
    fonts: {
      heading: "Playfair Display",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Procreate", "Impasto Brush Engine"],
    imageUrl: "/graphics/illustrations/aae44c22c862d19d210c383672f5d74085c33397.jpg",
    featuredImgBg: "bg-gradient-to-br from-red-950 via-amber-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Gallery",
      resolution: "300 DPI Portrait",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD", "TIFF Print", "JPEG"]
    },
    designNotes: "Loose organic edge strokes and luminous teal particulate accents balance the focal expression."
  },
  {
    id: "illustration-colossus-clash-05",
    title: "Citadel Clash - Fantasy Splash Key Art",
    client: "MOBA / RPG Splash Illustration",
    category: "Illustrations",
    tagline: "High-Energy Fantasy Battle Scene with Arcane FX",
    description: "Dynamic wide-angle game splash illustration showcasing a towering ivory-and-gold stone colossus, armored lance rider, arcane magenta energy bursts, and drifting crimson petals.",
    aspectRatio: "16:9",
    dimensions: "3200 x 2133 px",
    palette: ["#a855f7", "#eab308", "#dc2626", "#27272a"],
    fonts: {
      heading: "Syne / Bold",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "3D Blockout", "VFX Overpaint"],
    imageUrl: "/graphics/illustrations/bfad66bf0c75e9e3d920b5818604a7aa322d2f2f.jpg",
    featuredImgBg: "bg-gradient-to-br from-purple-950 via-amber-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Game Master",
      resolution: "4K Splash Art",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Master", "PNG", "JPG Key Art"]
    },
    designNotes: "Low-angle dynamic perspective and diagonal lance composition drive the eye directly into the violet spell collision."
  },
  {
    id: "illustration-emerald-skull-temple-06",
    title: "Verdant Crypt - Neon Emerald Comic Art",
    client: "Graphic Novel & Poster Edition",
    category: "Illustrations",
    tagline: "Stylized Inked Jungle Ruin with Glowing Emerald Canopy",
    description: "Bold black-inked adventure illustration featuring a lone spear-bearer approaching a monolithic mossy skull shrine crowned with a crimson gemstone inside a luminous green jungle.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#10b981", "#bef264", "#ef4444", "#052e16"],
    fonts: {
      heading: "Archivo Black",
      body: "Jost"
    },
    tools: ["Adobe Illustrator", "Photoshop Ink Engine", "Screenprint Colors"],
    imageUrl: "/graphics/illustrations/bipqlvwyboh2qzpzrscc.png",
    featuredImgBg: "bg-gradient-to-br from-emerald-950 via-lime-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB & Spot Ink",
      resolution: "300 DPI Screenprint",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Separations", "PNG", "Print PDF"]
    },
    designNotes: "Designed with crisp ink silhouettes and limited emerald-lime cel values contrasted by a singular ruby centerpiece."
  },
  {
    id: "illustration-desert-caravan-07",
    title: "Golden Horizon - Desert Caravan Narrative Art",
    client: "Editorial Storybook Illustration",
    category: "Illustrations",
    tagline: "Sunlit Oasis Journey with Rich Textile & Atmospheric Detail",
    description: "Warm narrative illustration depicting a traveler in emerald and terracotta robes leading a saddled camel across sun-drenched dunes past ancient ruins and date palms.",
    aspectRatio: "16:9",
    dimensions: "2720 x 1924 px",
    palette: ["#f59e0b", "#047857", "#b91c1c", "#0284c7"],
    fonts: {
      heading: "Playfair Display",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Digital Storytelling", "Color Grading"],
    imageUrl: "/graphics/illustrations/draw-or-illustrate-anything-professionally-beautifully.jpg",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-emerald-950 to-sky-950",
    specifications: {
      colorSpace: "CMYK & sRGB",
      resolution: "300 DPI Editorial",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Layered", "JPEG Print", "PNG"]
    },
    designNotes: "Golden-hour backlighting warms the desert haze while teal twilight clouds frame the upper horizon."
  },
  {
    id: "illustration-white-worldtree-08",
    title: "Silver Canopy - Fantasy Worldbuilding Landscape",
    client: "RPG Environment Matte Painting",
    category: "Illustrations",
    tagline: "Sweeping Valley Vista with Monolithic White Great-Tree",
    description: "Expansive fantasy environment painting looking past an ancient mossy oak branch toward a colossal silver-white tree, lakeside settlement, and misty alpine peaks.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#65a30d", "#0ea5e9", "#cbd5e1", "#3f3f46"],
    fonts: {
      heading: "Cinzel",
      body: "Inter"
    },
    tools: ["Adobe Photoshop", "Environment Matte Painting", "Atmospheric Perspective"],
    imageUrl: "/graphics/illustrations/fb40f5d3f6434aeb2f3aa1aa0b065e2bf1f81db5.jpg",
    featuredImgBg: "bg-gradient-to-br from-lime-950 via-sky-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Matte",
      resolution: "300 DPI Landscape",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Multi-Layer", "PNG", "TIFF"]
    },
    designNotes: "Carefully stepped aerial perspective separates foreground silhouettes from sunlit valley ridges and distant peaks."
  },
  {
    id: "illustration-stoic-statesman-09",
    title: "Imperial Mantle - Classical Stoic Portrait",
    client: "Historical Editorial Portrait",
    category: "Illustrations",
    tagline: "Digital Oil Bust Portrait in White Toga & Imperial Purple",
    description: "Classical digital oil portrait capturing a bearded Roman philosopher-statesman draped in sculpted white linen and regal purple-and-gold robes against misty atmospheric tones.",
    aspectRatio: "16:9",
    dimensions: "2900 x 2000 px",
    palette: ["#7e22ce", "#eab308", "#f8fafc", "#1e293b"],
    fonts: {
      heading: "Cormorant Garamond",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Digital Oil Glazing", "Portrait Lighting"],
    imageUrl: "/graphics/illustrations/man.jpeg",
    featuredImgBg: "bg-gradient-to-br from-purple-950 via-slate-900 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Gallery",
      resolution: "300 DPI Fine Art",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD", "Print PDF", "JPEG"]
    },
    designNotes: "Soft painterly mist surrounds sculpted drapery folds and warm chiaroscuro facial modeling."
  },
  {
    id: "illustration-horned-beast-chase-10",
    title: "Dust & Thunder - Creature Concept Illustration",
    client: "Dark Fantasy Creature Art",
    category: "Illustrations",
    tagline: "Charging Horned Behemoth Amid Storm Clouds & Dust",
    description: "Visceral action concept painting depicting a massive curled-horn beast thundering across pale scrubland behind a fleeing child beneath towering storm clouds.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#78350f", "#a8a29e", "#dc2626", "#1c1917"],
    fonts: {
      heading: "Syne / Bold",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Creature Concepting", "Texture Brushes"],
    imageUrl: "/graphics/illustrations/rfs0xmtysgsnc35wqsbm.png",
    featuredImgBg: "bg-gradient-to-br from-stone-900 via-amber-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Studio",
      resolution: "300 DPI Concept Art",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD", "PNG", "JPG"]
    },
    designNotes: "Sweeping dust motion lines and exaggerated horn silhouettes sell massive weight and momentum."
  },
  {
    id: "illustration-late-night-studio-11",
    title: "Late Shift Studio - Atmospheric Creator Portrait",
    client: "Studio Editorial Key Art",
    category: "Illustrations",
    tagline: "Warm-Cool Dual-Monitor Workspace Digital Painting",
    description: "Atmospheric digital painting of a creator focused at a dual-display desk bathed in warm mustard-amber key light against deep indigo night studio haze.",
    aspectRatio: "16:9",
    dimensions: "2820 x 2000 px",
    palette: ["#ca8a04", "#0f172a", "#1d4ed8", "#78350f"],
    fonts: {
      heading: "Jost",
      body: "Inter"
    },
    tools: ["Adobe Photoshop", "Color Key Study", "Soft Smoke Brushes"],
    imageUrl: "/graphics/illustrations/StudioArtRev.jpg",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-slate-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Display",
      resolution: "300 DPI Illustration",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD", "JPEG", "PNG"]
    },
    designNotes: "Intimate studio mood achieved through complementary amber jacket warmth and slate-blue screen shadow bounce."
  },
  {
    id: "illustration-arcane-doorway-12",
    title: "Threshold of Violet - Portal Keyframe Art",
    client: "Sci-Fi / Thriller Keyframe",
    category: "Illustrations",
    tagline: "Solitary Figure Entering Swirling Violet Dimensional Gateway",
    description: "Cinematic interior keyframe of a leather-jacketed protagonist crossing into a blazing violet energy threshold inside a gilded emerald-walled manor hall.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#c084fc", "#064e3b", "#f59e0b", "#09090b"],
    fonts: {
      heading: "Syne / Bold",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Keyframe Concepting", "Glow Compositing"],
    imageUrl: "/graphics/illustrations/vhcqwn8ir3sv7hu5clav.png",
    featuredImgBg: "bg-gradient-to-br from-purple-950 via-emerald-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Cinema",
      resolution: "300 DPI Keyframe",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Layered", "PNG", "MP4 Stills"]
    },
    designNotes: "Backlit silhouette framing against marble floor reflections and swirling ethereal portal tendrils."
  },
  {
    id: "illustration-corsair-captain-13",
    title: "Corsair Captain - Expressive Character Painting",
    client: "Character Art Showcase",
    category: "Illustrations",
    tagline: "Bold Textured Brushwork Portrait with Teal & Crimson Backdrop",
    description: "High-personality painterly pirate captain study featuring weathered tricorn leather, braided hair beads, flintlock detail, and vivid cyan-and-scarlet palette knife strokes.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#0284c7", "#dc2626", "#78350f", "#09090b"],
    fonts: {
      heading: "Cinzel",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Procreate", "Oil Impasto Brushes"],
    imageUrl: "/graphics/illustrations/2afed81bda88936e03f42ee00c5d2f6dbbb0d196.jpg",
    featuredImgBg: "bg-gradient-to-br from-sky-950 via-red-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Master",
      resolution: "300 DPI Character Art",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD", "JPEG", "PNG"]
    },
    designNotes: "Expressive gaze and gestural impasto background strokes create immediate character attitude."
  },
  {
    id: "illustration-midnight-jazz-14",
    title: "Midnight Quartet - Noir Jazz Cover Composite",
    client: "Album & Book Cover Commission",
    category: "Illustrations",
    tagline: "Multi-Character Noir Montage in Smoke & Velvet Night",
    description: "Smoky 1920s jazz club composite painting layering a soulful grand pianist, fedora-clad club patrons, a vintage cabaret singer, and rain-slicked neon city reflections.",
    aspectRatio: "16:9",
    dimensions: "3200 x 2400 px",
    palette: ["#92400e", "#a855f7", "#1e1b4b", "#f5f5f4"],
    fonts: {
      heading: "Playfair Display",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Digital Portrait Painting", "Noir Grading"],
    imageUrl: "/graphics/illustrations/cover1.jpg",
    featuredImgBg: "bg-gradient-to-br from-amber-950 via-purple-950 to-zinc-950",
    specifications: {
      colorSpace: "CMYK Cover Print",
      resolution: "300 DPI Album / Book",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Cover Master", "CMYK PDF", "PNG"]
    },
    designNotes: "Layered foreground-to-background portrait hierarchy unified by drifting cigarette smoke and warm club highlights."
  },
  {
    id: "illustration-frontline-officer-15",
    title: "Ashes of the Front - Historical Battlefield Keyframe",
    client: "Historical Drama & Game Concept",
    category: "Illustrations",
    tagline: "Cinematic Trench Warfare Keyframe with Smoke & Embers",
    description: "Detailed historical war keyframe depicting an allied officer standing resolute between burning ruins, barbed-wire trenches, and biplane silhouettes across an ember-lit sky.",
    aspectRatio: "16:9",
    dimensions: "2720 x 1920 px",
    palette: ["#4d7c0f", "#ea580c", "#52525b", "#09090b"],
    fonts: {
      heading: "Jost (Bold 800)",
      body: "Inter"
    },
    tools: ["Adobe Photoshop", "Photobash & Overpaint", "Atmospheric FX"],
    imageUrl: "/graphics/illustrations/draw-or-illustrate-anything-professionally-beautifully.jpeg",
    featuredImgBg: "bg-gradient-to-br from-orange-950 via-stone-900 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Cinema",
      resolution: "300 DPI Keyframe",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Layered", "JPEG High-Res", "PNG"]
    },
    designNotes: "Sharp uniform tailoring and scorched mud textures contrast against billowing smoke and fiery horizon ruins."
  },
  {
    id: "illustration-sunken-relic-16",
    title: "Overgrown Sanctuary - Mossy Forest Ruins",
    client: "Adventure Environment Concept Art",
    category: "Illustrations",
    tagline: "Sunlit Woodland Stream Passing an Ancient Stone Idol",
    description: "Serene fantasy environment painting featuring sunlit forest shafts falling across a mossy stone statue head, abandoned wooden wagon, and quiet woodland stream.",
    aspectRatio: "16:9",
    dimensions: "3000 x 2000 px",
    palette: ["#15803d", "#84cc16", "#78716c", "#052e16"],
    fonts: {
      heading: "Cinzel",
      body: "Jost"
    },
    tools: ["Adobe Photoshop", "Environment Painting", "Sunbeam Lighting"],
    imageUrl: "/graphics/illustrations/port-new.png",
    featuredImgBg: "bg-gradient-to-br from-green-950 via-emerald-950 to-zinc-950",
    specifications: {
      colorSpace: "sRGB Studio",
      resolution: "300 DPI Concept Art",
      vectorDpi: "300 DPI",
      fileFormats: ["PSD Layered", "PNG", "JPG"]
    },
    designNotes: "Warm dappled canopy highlights draw focus cleanly across the stream toward the mossy carved relic."
  }
];

export interface GraphicsPortfolioProps {
  selectedCategory?: string;
  onCategorySelect?: (cat: string) => void;
  isHomePage?: boolean;
  onShowMore?: () => void;
}

export function GraphicsPortfolio({
  selectedCategory: externalCategory,
  onCategorySelect,
  isHomePage = false,
  onShowMore
}: GraphicsPortfolioProps = {}) {
  const [internalCategory, setInternalCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showSpecsDrawer, setShowSpecsDrawer] = useState<boolean>(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const thumbnailContainerRef = useRef<HTMLDivElement>(null);

  // Studio Spotlight Deck state for creative interactive brand & artboard inspection
  const studioFeatured = GRAPHIC_PROJECTS.slice(0, 12);
  const [studioIndex, setStudioIndex] = useState<number>(0);
  const [isStudioCycling, setIsStudioCycling] = useState<boolean>(true);
  const [artboardTilt, setArtboardTilt] = useState({ rotateX: 0, rotateY: 0 });
  const currentStudioGraphic = studioFeatured[studioIndex] || GRAPHIC_PROJECTS[0];

  useEffect(() => {
    if (!isStudioCycling || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      setStudioIndex((prev) => (prev + 1) % studioFeatured.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isStudioCycling, lightboxIndex, studioFeatured.length]);

  useEffect(() => {
    const nextItem = studioFeatured[(studioIndex + 1) % studioFeatured.length];
    const prevItem = studioFeatured[(studioIndex - 1 + studioFeatured.length) % studioFeatured.length];
    [nextItem, prevItem].forEach((item) => {
      if (item?.imageUrl) {
        const img = new Image();
        img.src = item.imageUrl;
      }
    });
  }, [studioIndex, studioFeatured]);

  const selectStudioGraphic = (idx: number) => {
    setStudioIndex(idx);
    setIsStudioCycling(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNextGraphic();
    } else if (diff < -45) {
      handlePrevGraphic();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  const selectedCategory = externalCategory !== undefined ? externalCategory : internalCategory;

  const handleSelectCategory = (cat: string) => {
    if (onCategorySelect) {
      onCategorySelect(cat);
    }
    setInternalCategory(cat);
  };

  const categories = [
    "All",
    "Illustrations",
    "Logos & Marks",
    "Brand Identity",
    "Social Media Kits",
    "Mobile App",
    "Packaging & Print",
    "Marketing Banners"
  ];

  const filteredProjects = GRAPHIC_PROJECTS.filter((project) => {
    if (selectedCategory === "All") return true;
    const cat = (selectedCategory || "").toLowerCase().trim();
    const projCat = (project.category || "").toLowerCase().trim();

    if (cat === "illustrations" || cat === "illustration") {
      return projCat === "illustrations" || project.title.toLowerCase().includes("illustration");
    }
    if (cat === "logos & marks" || cat === "logos" || cat === "marks" || cat === "logo") {
      return projCat === "logos & marks" || project.title.toLowerCase().includes("logo");
    }
    if (cat === "brand identity" || cat === "branding" || cat === "identity") {
      return projCat === "brand identity" || projCat.includes("brand");
    }
    if (cat === "social media kits" || cat === "social media" || cat === "social" || cat === "canva systems") {
      return projCat === "social media kits" || project.title.toLowerCase().includes("social") || project.description.toLowerCase().includes("social");
    }
    if (cat === "mobile app" || cat === "mobile app ui" || cat === "mobile" || cat === "app icon" || cat === "apps") {
      return projCat === "mobile app" || project.title.toLowerCase().includes("app");
    }
    if (cat === "packaging & print" || cat === "packaging" || cat === "print") {
      return projCat === "packaging & print" || projCat.includes("packaging");
    }
    if (cat === "marketing banners" || cat === "marketing" || cat === "banners" || cat === "banner") {
      return projCat === "marketing banners" || project.title.toLowerCase().includes("banner");
    }
    return projCat === cat;
  });

  // Master list of graphics for the lightbox (allows browsing all or filtered items)
  const activeList = filteredProjects.length > 0 ? filteredProjects : GRAPHIC_PROJECTS;
  const currentGraphic = lightboxIndex !== null && activeList[lightboxIndex] ? activeList[lightboxIndex] : null;

  const openLightboxByProject = (project: GraphicItem) => {
    const idx = activeList.findIndex((p) => p.id === project.id);
    setLightboxIndex(idx !== -1 ? idx : 0);
    setShowSpecsDrawer(false);
  };

  const handlePrevGraphic = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : activeList.length - 1));
  };

  const handleNextGraphic = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! < activeList.length - 1 ? prev! + 1 : 0));
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevGraphic();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNextGraphic();
      } else if (e.key === "Escape") {
        e.preventDefault();
        setLightboxIndex(null);
        setShowSpecsDrawer(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, activeList.length]);

  // Lock background scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.stop === "function") {
        lenis.stop();
      }
    } else {
      document.body.style.overflow = "";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.start === "function") {
        lenis.start();
      }
    }
    return () => {
      document.body.style.overflow = "";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.start === "function") {
        lenis.start();
      }
    };
  }, [lightboxIndex]);

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    if (lightboxIndex === null || !thumbnailContainerRef.current) return;
    const activeThumb = thumbnailContainerRef.current.children[lightboxIndex] as HTMLElement;
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [lightboxIndex]);

  const projectsToDisplay = isHomePage
    ? filteredProjects.slice(0, 6)
    : filteredProjects;

  const copyToClipboard = (hex: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
    } catch {}
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const studioAccentHex = currentStudioGraphic.palette?.[1] || "#8750f7";

  return (
    <section
      className={`${isHomePage ? "py-16 sm:py-24" : "pt-10 pb-16 sm:pt-14 sm:pb-24"} scroll-mt-24 text-left relative overflow-x-clip`}
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10 sm:space-y-12 relative z-10">

        {isHomePage && (
          <>
            {/* SECTION HEADER */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
          <div className="space-y-3 max-w-2xl">
            <span className="font-hand text-xl sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
              marks, packaging &amp; brand systems
            </span>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white text-balance">
              Branding &amp; Graphic Design
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Custom visual identity systems, vector logomarks, social kits, packaging dielines, and print collateral built to command shelves and screens alike.
            </p>
          </div>

          {/* Creative Tooling Summary */}
          <div className="hidden sm:flex items-center gap-6 py-3 px-5 bg-[#120a22] border border-purple-800/40 rounded-2xl shrink-0">
            <div>
              <span className="text-[11px] text-purple-300 font-semibold uppercase tracking-wider block">Design Tooling</span>
              <span className="text-white font-bold text-sm">Adobe Suite &amp; Figma</span>
            </div>
            <div className="w-px h-8 bg-purple-800/40" />
            <div>
              <span className="text-[11px] text-purple-300 font-semibold uppercase tracking-wider block">Vector Precision</span>
              <span className="text-[#c084fc] font-mono font-bold text-sm">300 DPI Print / 4K</span>
            </div>
          </div>
        </motion.div>

        {/* ============================================================ */}
        {/* CREATIVE INTERACTIVE BRAND STUDIO STAGE (3D Tilt + Swatches) */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-[#120a22] border border-purple-500/35 p-5 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(7,3,14,0.65)] overflow-x-clip"
        >
          {/* Dynamic Ambient Aura Tinted by Active Brand Swatch (Desktop only to prevent mobile blur jank) */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full blur-[110px] opacity-30 transition-colors duration-700"
            style={{ backgroundColor: studioAccentHex }}
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -bottom-28 -left-24 w-80 h-80 rounded-full blur-[110px] opacity-25 bg-[#8750f7]"
          />

          <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-center relative z-10">
            {/* Left 7 Cols: 3D Pointer-Tilt Drafted Artboard Mat */}
            <div
              className="lg:col-span-7"
              style={{ perspective: 1100 }}
              onMouseMove={(e) => {
                if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                setArtboardTilt({ rotateX: -y * 8, rotateY: x * 10 });
              }}
              onMouseLeave={() => setArtboardTilt({ rotateX: 0, rotateY: 0 })}
            >
              <motion.div
                animate={{
                  rotateX: artboardTilt.rotateX,
                  rotateY: artboardTilt.rotateY
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                data-cursor="inspect"
                onClick={() => openLightboxByProject(currentStudioGraphic)}
                className="relative bg-[#07030e] border border-purple-400/30 rounded-2xl p-2.5 sm:p-4 shadow-[0_24px_55px_rgba(0,0,0,0.6)] cursor-pointer group/art will-change-transform"
                title="Click to inspect full artwork in Lightbox"
              >
                {/* Drafting Studio Crop Corner Accents */}
                <span aria-hidden="true" className="hidden sm:block absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-purple-400/60 rounded-tl" />
                <span aria-hidden="true" className="hidden sm:block absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-purple-400/60 rounded-tr" />
                <span aria-hidden="true" className="hidden sm:block absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-purple-400/60 rounded-bl" />
                <span aria-hidden="true" className="hidden sm:block absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-purple-400/60 rounded-br" />

                {/* Floating Slanted Artboard Kicker */}
                <motion.span
                  key={currentStudioGraphic.id}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -top-3 left-3 sm:left-5 max-w-[calc(100%-24px)] truncate z-20 font-hand text-sm sm:text-lg font-bold px-2.5 sm:px-3 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] -rotate-2 shadow-md"
                >
                  {currentStudioGraphic.category} · {currentStudioGraphic.dimensions}
                </motion.span>

                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#090414] relative">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={currentStudioGraphic.id}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      src={currentStudioGraphic.imageUrl}
                      alt={currentStudioGraphic.title}
                      className="absolute inset-0 w-full h-full object-contain object-center p-1.5 sm:p-2.5 group-hover/art:scale-[1.015] transition-transform duration-500 [image-rendering:-webkit-optimize-contrast] will-change-[opacity,transform]"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (!target.dataset.fallbackTried && currentStudioGraphic.fallbackUrl) {
                          target.dataset.fallbackTried = "true";
                          target.src = currentStudioGraphic.fallbackUrl;
                        }
                      }}
                    />
                  </AnimatePresence>

                  {/* Hover Inspect Trigger Overlay */}
                  <div className="absolute inset-0 bg-[#07030e]/40 opacity-0 group-hover/art:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-5 py-2.5 rounded-full bg-white text-[#120a22] text-xs font-bold inline-flex items-center gap-2 shadow-2xl">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect Artwork in Full Resolution</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right 5 Cols: Identity Breakdown + Click-to-Copy Brand Swatches */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-purple-300">
                <span className="uppercase tracking-wider font-bold text-[#c084fc]">
                  Studio Specimen {String(studioIndex + 1).padStart(2, "0")} / {studioFeatured.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      selectStudioGraphic(studioIndex > 0 ? studioIndex - 1 : studioFeatured.length - 1)
                    }
                    aria-label="Previous brand artwork"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#120a22] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      selectStudioGraphic((studioIndex + 1) % studioFeatured.length)
                    }
                    aria-label="Next brand artwork"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#120a22] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsStudioCycling((p) => !p)}
                    aria-label={isStudioCycling ? "Pause studio cycle" : "Play studio cycle"}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    title={isStudioCycling ? "Pause auto-cycle" : "Play auto-cycle"}
                  >
                    {isStudioCycling ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-purple-200/80 block">
                  {currentStudioGraphic.client}
                </span>
                <h3 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[0.95] text-white">
                  {currentStudioGraphic.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-3">
                  {currentStudioGraphic.description}
                </p>
              </div>

              {/* Interactive Pantone / Hex Swatch System (Hidden on Mobile) */}
              <div className="hidden md:block space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-purple-300 font-semibold block">
                  Brand Palette · Click Swatch to Copy Hex
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {currentStudioGraphic.palette.slice(0, 4).map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      data-cursor="copy"
                      onClick={() => copyToClipboard(hex)}
                      className="group/swatch text-left rounded-xl overflow-hidden bg-[#07030e] border border-purple-700/40 hover:border-white transition-all cursor-pointer"
                      title={`Copy ${hex}`}
                    >
                      <div
                        className="h-7 w-full transition-transform group-hover/swatch:scale-105"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="block px-2 py-1 text-[10px] font-mono font-semibold text-zinc-200 truncate">
                        {copiedHex === hex ? "Copied!" : hex}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Pairing & Specs Readout (Hidden on Mobile) */}
              <div className="hidden md:flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400 pt-2 border-t border-purple-900/40">
                <span>Type: {currentStudioGraphic.fonts.heading} + {currentStudioGraphic.fonts.body}</span>
                <span className="text-[#c084fc] font-semibold">{currentStudioGraphic.specifications.vectorDpi}</span>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openLightboxByProject(currentStudioGraphic)}
                  className="px-6 py-3 bg-white hover:bg-[#e9d5ff] text-[#120a22] text-xs sm:text-sm font-bold rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>Open Full Lightbox</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Continuous Sliding Mini Artboard Filmstrip */}
          <div className="mt-8 pt-6 border-t border-purple-800/35 overflow-x-clip -mx-5 sm:-mx-8 lg:-mx-10 px-4 [touch-action:pan-x_pan-y]">
            <div className="animate-portfolio-marquee flex items-center gap-4 py-2">
              {[...studioFeatured, ...studioFeatured].map((item, stripIdx) => {
                const realIdx = stripIdx % studioFeatured.length;
                const isSelected = realIdx === studioIndex;
                return (
                  <button
                    key={`${item.id}-${stripIdx}`}
                    type="button"
                    onClick={() => selectStudioGraphic(realIdx)}
                    className={`w-[170px] sm:w-[205px] rounded-xl p-2 bg-[#07030e] border shrink-0 transition-all duration-300 cursor-pointer text-left ${
                      realIdx % 2 === 0 ? "-rotate-1 hover:rotate-0" : "rotate-1 hover:rotate-0"
                    } ${
                      isSelected
                        ? "border-white ring-2 ring-[#8750f7] scale-[1.03]"
                        : "border-purple-700/35 opacity-80 hover:opacity-100 hover:-translate-y-1"
                    }`}
                    title={`Preview ${item.title}`}
                  >
                    <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#090414] p-1">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain object-center"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          if (!target.dataset.fallbackTried && item.fallbackUrl) {
                            target.dataset.fallbackTried = "true";
                            target.src = item.fallbackUrl;
                          }
                        }}
                      />
                    </div>
                    <div className="pt-1.5 px-1 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-white truncate">{item.title}</span>
                      <div className="flex -space-x-1 shrink-0">
                        {item.palette.slice(0, 3).map((c) => (
                          <span
                            key={c}
                            className="w-2.5 h-2.5 rounded-full border border-white/50"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
          </>
        )}

        {!isHomePage && (
          <>
            {/* CATEGORY FILTER TABS (Spring Tilt Entrance) */}
            <div className="flex flex-nowrap sm:flex-wrap gap-2 pt-1 border-b border-purple-900/40 pb-5 overflow-x-auto no-scrollbar -mx-1 px-1 [touch-action:pan-x_pan-y]">
              {categories.map((cat, idx) => (
                <motion.button
                  key={cat}
                  initial={{ opacity: 0, y: 12, rotate: idx % 2 === 0 ? -5 : 4, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  whileHover={{ scale: 1.04, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: "spring", stiffness: 290, damping: 17, delay: idx * 0.04 }}
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold tracking-wide rounded-full transition-colors cursor-pointer shrink-0 whitespace-nowrap border ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-[#8750f7] to-purple-600 text-white border-purple-400/50"
                      : "bg-[#120a22] text-zinc-300 hover:text-white border-purple-900/40 hover:border-purple-500/70"
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>

            {/* GRAPHICS GALLERY GRID: Tilt Spring Cards */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {projectsToDisplay.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 22, rotate: idx % 2 === 0 ? -2.8 : 2.8, scale: 0.95 }}
                  {...(idx < 6
                    ? { animate: { opacity: 1, y: 0, rotate: 0, scale: 1 } }
                    : { whileInView: { opacity: 1, y: 0, rotate: 0, scale: 1 }, viewport: { once: true, amount: "some" } })}
                  whileHover={{ y: -6, rotate: idx % 2 === 0 ? -0.7 : 0.7 }}
                  transition={{ type: "spring", stiffness: 220, damping: 19, delay: (idx % 3) * 0.05 }}
                  className="bg-[#120a22] border border-purple-900/40 rounded-2xl hover:border-purple-500/70 transition-colors flex flex-col justify-between group overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:shadow-[0_14px_34px_rgba(135,80,247,0.22)] cursor-pointer sm:cursor-default"
                  onClick={() => {
                    if (typeof window !== "undefined" && window.innerWidth < 640) {
                      openLightboxByProject(project);
                    }
                  }}
                >
                  <div>
                    {/* Visual Canvas Mockup Card Container */}
                    <div
                      data-cursor="inspect"
                      onClick={() => openLightboxByProject(project)}
                      className="flex flex-col bg-[#090414] border-b border-purple-900/40 cursor-pointer group/img"
                      title="Click to view full artwork in Lightbox Gallery"
                    >
                      <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden p-2 sm:p-3 flex items-center justify-center">
                        {project.imageUrl && (
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            loading={idx < 9 ? "eager" : "lazy"}
                            decoding="async"
                            className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-500 [image-rendering:-webkit-optimize-contrast]"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              if (!target.dataset.fallbackTried && project.fallbackUrl) {
                                target.dataset.fallbackTried = "true";
                                target.src = project.fallbackUrl;
                              } else if (target.dataset.fallbackTried !== "final") {
                                target.dataset.fallbackTried = "final";
                                target.src = "/graphics/9d55f6220534229.67c9db72b524d.webp";
                              }
                            }}
                          />
                        )}
                      </div>

                      {/* Clean Mobile Title Strip (Below artwork, no overlapping crop) */}
                      <div className="sm:hidden px-3 py-2 bg-[#120a22] border-t border-purple-900/35">
                        <span className="text-[11px] font-bold text-white block truncate">
                          {project.title}
                        </span>
                      </div>

                      {/* Desktop Color Palette Swatches Strip (Below artwork, no overlapping crop) */}
                      <div className="hidden sm:flex px-4 py-2.5 bg-[#07030e] border-t border-purple-900/35 items-center justify-between text-[10px] font-mono">
                        <div className="flex gap-1.5">
                          {project.palette.map((color) => (
                            <span
                              key={color}
                              className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-sm"
                              style={{ backgroundColor: color }}
                              title={`Hex: ${color}`}
                            />
                          ))}
                        </div>
                        <span className="font-mono text-[10px] text-purple-100 font-semibold bg-[#120a22] border border-purple-700/40 px-2 py-0.5 rounded">
                          {project.dimensions}
                        </span>
                      </div>
                    </div>

                    {/* Card Title & Content Section (Desktop) */}
                    <div className="hidden sm:block p-6 space-y-2.5 text-left">
                      <div className="flex items-center flex-wrap gap-x-2 text-[11px] font-semibold">
                        <span className="text-[#c084fc] uppercase tracking-wider">{project.category}</span>
                        <span aria-hidden="true" className="text-purple-400/60">·</span>
                        <span className="text-zinc-400 truncate">{project.client}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-black uppercase text-white tracking-tight leading-tight group-hover:text-purple-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed line-clamp-3 min-h-[54px]">
                        {project.description}
                      </p>

                      <p className="text-[11px] font-mono text-zinc-400 pt-2 border-t border-purple-900/40 line-clamp-1">
                        {project.tools.join(" · ")}
                      </p>
                    </div>
                  </div>

                  {/* Action Button (Desktop only) */}
                  <div className="hidden sm:flex px-6 pb-6 pt-0 items-center justify-between gap-3">
                    <button
                      onClick={() => openLightboxByProject(project)}
                      className="w-full py-2.5 px-4 bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-full whitespace-nowrap"
                    >
                      <span>View in Lightbox Gallery</span>
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Empty State if filter returns no items */}
            {projectsToDisplay.length === 0 && (
              <div className="p-12 text-center bg-[#120a22] border border-purple-900/40 rounded-2xl space-y-4 max-w-xl mx-auto">
                <Palette className="w-10 h-10 text-[#c084fc] mx-auto opacity-80" />
                <h3 className="text-2xl font-display font-black uppercase text-white">
                  No Assets Found in &ldquo;{selectedCategory}&rdquo;
                </h3>
                <p className="text-xs text-zinc-300">
                  Try selecting another category or view all design specimens.
                </p>
                <button
                  onClick={() => handleSelectCategory("All")}
                  className="px-5 py-2.5 bg-[#8750f7] text-white text-xs font-bold tracking-wide rounded-full hover:bg-purple-600 transition-colors cursor-pointer"
                >
                  Show All Design Works ({GRAPHIC_PROJECTS.length} Items)
                </button>
              </div>
            )}
          </>
        )}

        {/* Prominent View All Graphics CTA (on Homepage) */}
        {isHomePage && onShowMore && (
          <div className="pt-4 text-center">
            <button
              onClick={onShowMore}
              className="px-8 py-4 bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white rounded-full text-xs sm:text-sm font-bold tracking-wide transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_10px_30px_rgba(135,80,247,0.3)]"
            >
              <span>View All Branding &amp; Graphic Works ({GRAPHIC_PROJECTS.length}+ Projects)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}

      </div>

      {/* IMMERSIVE GRAPHICS LIGHTBOX GALLERY */}
      {currentGraphic && lightboxIndex !== null && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#07030e]/97 backdrop-blur-2xl overflow-hidden select-none">

          {/* 1. TOP HEADER TOOLBAR */}
          <div className="relative z-20 px-4 sm:px-8 py-3.5 bg-[#120a22] border-b border-purple-900/50 flex items-center justify-between gap-4 shrink-0 shadow-lg text-white">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8750f7] to-purple-700 flex items-center justify-center shrink-0">
                <Palette className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-bold tracking-tight text-white truncate">
                    {currentGraphic.title}
                  </span>
                  <span className="text-[11px] font-medium text-purple-300 shrink-0">
                    · {currentGraphic.category}
                  </span>
                </div>
                <span className="text-[11px] text-zinc-400 block truncate">
                  {currentGraphic.client} · {currentGraphic.dimensions}
                </span>
              </div>
            </div>

            {/* Center: Graphic Index Counter */}
            <div className="hidden md:flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#180e2f] border border-purple-800/40 font-mono text-xs text-white tabular-nums">
              <span className="font-bold text-purple-300">{lightboxIndex + 1}</span>
              <span className="text-zinc-500">/</span>
              <span>{activeList.length}</span>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setShowSpecsDrawer(!showSpecsDrawer)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  showSpecsDrawer
                    ? "bg-[#8750f7] text-white"
                    : "bg-[#180e2f] text-purple-200 hover:bg-purple-900/50 border border-purple-700/40"
                }`}
                title="Toggle Technical Specifications & Typography"
              >
                <Info className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{showSpecsDrawer ? "Hide Specs" : "View Specs"}</span>
              </button>

              <button
                onClick={() => {
                  setLightboxIndex(null);
                  setShowSpecsDrawer(false);
                }}
                className="p-2 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-700/40 text-white transition-colors cursor-pointer flex items-center gap-1"
                aria-label="Close Lightbox (Esc)"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 2. MAIN CENTER STAGE */}
          <div
            className="relative flex-1 flex flex-col items-center justify-center p-2 sm:p-6 overflow-hidden min-h-0 w-full"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Prev Navigation Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevGraphic();
              }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 rounded-full bg-[#120a22]/90 hover:bg-[#8750f7] border border-purple-600/40 text-white shadow-2xl backdrop-blur-md transition-all cursor-pointer"
              aria-label="Previous Graphic"
              title="Previous Graphic"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Central Artwork Display & Caption */}
            <div className="w-full max-w-5xl flex-1 flex flex-col items-center justify-center px-1 sm:px-6 min-h-0 relative">
              <div
                className="relative w-full flex-1 flex items-center justify-center min-h-0 cursor-pointer group"
                onClick={handleNextGraphic}
                title="Tap to advance to next artwork"
              >
                <img
                  key={currentGraphic.id}
                  src={currentGraphic.imageUrl}
                  alt={currentGraphic.title}
                  className="max-h-[64vh] sm:max-h-[70vh] w-auto max-w-full object-contain rounded-xl sm:rounded-2xl border border-purple-500/30 shadow-[0_20px_70px_rgba(0,0,0,0.75)] transition-all [image-rendering:-webkit-optimize-contrast]"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (!target.dataset.fallbackTried && currentGraphic.fallbackUrl) {
                      target.dataset.fallbackTried = "true";
                      target.src = currentGraphic.fallbackUrl;
                    } else if (target.dataset.fallbackTried !== "final") {
                      target.dataset.fallbackTried = "final";
                      target.src = "/graphics/9d55f6220534229.67c9db72b524d.webp";
                    }
                  }}
                />
              </div>

              {/* Artwork Floating Caption & Swatches */}
              <div className="mt-3 w-full max-w-2xl px-4 py-2.5 rounded-2xl bg-[#120a22]/95 border border-purple-800/40 backdrop-blur-md flex items-center justify-between gap-3 text-left z-20 text-white">
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                    {currentGraphic.title}
                  </h4>
                  <p className="text-[11px] text-purple-200/80 line-clamp-1">
                    {currentGraphic.tagline}
                  </p>
                </div>

                {/* Quick Swatches Bar */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-mono text-zinc-400 hidden md:inline">Copy Hex:</span>
                  {currentGraphic.palette.map((hex) => (
                    <button
                      key={hex}
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(hex);
                      }}
                      className="w-5 h-5 rounded-full border border-white/30 hover:scale-125 transition-transform cursor-pointer relative shadow-sm"
                      style={{ backgroundColor: hex }}
                      title={`Copy Hex ${hex}`}
                    >
                      {copiedHex === hex && (
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] text-white font-bold bg-black/70 rounded-full">
                          ✓
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Navigation Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextGraphic();
              }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 rounded-full bg-[#120a22]/90 hover:bg-[#8750f7] border border-purple-600/40 text-white shadow-2xl backdrop-blur-md transition-all cursor-pointer"
              aria-label="Next Graphic"
              title="Next Graphic"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* 3. OPTIONAL SPECS DRAWER (SLIDE OVER) */}
          {showSpecsDrawer && (
            <div className="absolute inset-y-0 right-0 z-40 w-full sm:w-96 bg-[#0d071d] text-white border-l border-purple-800/50 p-6 overflow-y-auto shadow-2xl text-left flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-purple-900/40">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-[#c084fc]" />
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                      Design System Specs
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowSpecsDrawer(false)}
                    className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-purple-900/40 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Typography */}
                <div className="space-y-2 text-xs">
                  <span className="text-[11px] font-mono text-[#c084fc] font-bold uppercase tracking-wider block">
                    Typographic Pairing
                  </span>
                  <div className="p-4 bg-[#120a22] rounded-xl border border-purple-900/40 space-y-2">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase block">Heading</span>
                      <span className="font-bold text-white text-sm">{currentGraphic.fonts.heading}</span>
                    </div>
                    <div className="pt-2 border-t border-purple-900/40">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase block">Body</span>
                      <span className="text-zinc-300 font-medium">{currentGraphic.fonts.body}</span>
                    </div>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="space-y-2 text-xs">
                  <span className="text-[11px] font-mono text-[#c084fc] font-bold uppercase tracking-wider block">
                    Production Standards
                  </span>
                  <div className="p-4 bg-[#120a22] rounded-xl border border-purple-900/40 space-y-2 text-zinc-300">
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-400">Color Profile</span>
                      <span className="text-white font-bold">{currentGraphic.specifications.colorSpace}</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-400">Resolution</span>
                      <span className="text-white font-bold">{currentGraphic.specifications.resolution}</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-400">Vector Scale</span>
                      <span className="text-white font-bold">{currentGraphic.specifications.vectorDpi}</span>
                    </div>
                  </div>
                </div>

                {/* Design Notes */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-[#c084fc] font-bold uppercase tracking-wider block">
                    Composition Notes
                  </span>
                  <p className="text-xs text-zinc-200 leading-relaxed bg-[#180e2f] p-4 rounded-xl border border-purple-700/40">
                    {currentGraphic.designNotes}
                  </p>
                </div>

                {/* Software Tools */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-[#c084fc] font-bold uppercase tracking-wider block">
                    Software Tools
                  </span>
                  <p className="text-xs font-mono text-purple-200 font-semibold">
                    {currentGraphic.tools.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-purple-900/40">
                <a
                  href="#contact"
                  onClick={() => {
                    setLightboxIndex(null);
                    setShowSpecsDrawer(false);
                  }}
                  className="block w-full py-3 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold tracking-wide text-center cursor-pointer transition-colors"
                >
                  Request Graphics Kit
                </a>
              </div>
            </div>
          )}

          {/* 4. BOTTOM FILMSTRIP THUMBNAIL CAROUSEL */}
          <div className="relative z-20 bg-[#120a22] border-t border-purple-900/50 px-3 sm:px-6 py-2.5 shrink-0 text-white">
            <div className="flex items-center justify-between mb-1.5 font-mono text-[10px] text-purple-300 px-1">
              <span>
                All Graphics ({activeList.length} items)
              </span>
              <span className="hidden sm:inline">
                Use ← → arrow keys · Esc to close
              </span>
            </div>

            <div
              ref={thumbnailContainerRef}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth"
            >
              {activeList.map((item, idx) => {
                const isActive = idx === lightboxIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    className={`relative shrink-0 w-12 h-9 sm:w-20 sm:h-14 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? "border-purple-400 ring-2 ring-[#8750f7] scale-105"
                        : "border-purple-900/40 hover:border-purple-400/70 opacity-65 hover:opacity-100"
                    }`}
                    title={`${item.title} (${idx + 1}/${activeList.length})`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover [image-rendering:-webkit-optimize-contrast]"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (!target.dataset.fallbackTried && item.fallbackUrl) {
                          target.dataset.fallbackTried = "true";
                          target.src = item.fallbackUrl;
                        }
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
