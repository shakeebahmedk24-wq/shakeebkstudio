import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WebsitePortfolio } from "./WebsitePortfolio";
import { GraphicsPortfolio } from "./GraphicsPortfolio";
import { AppPortfolio } from "./AppPortfolio";
import { WebsiteHealthChecker } from "./WebsiteHealthChecker";
import { AdsServicePage } from "./AdsServicePage";
import { LinkedInReviews } from "./LinkedInReviews";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Plus,
  Minus,
  Mail,
  Phone,
  MapPin,
  Check,
  X,
  GraduationCap,
  Briefcase,
  ChevronRight,
  ChevronDown,
  CornerDownRight,
  Download,
  Star,
  Search,
  Gauge,
  Layers,
  ShoppingBag,
  Code2,
  Palette,
  Sparkles
} from "lucide-react";

interface GeroldHomeProps {
  initialPortfolioTab?: "all" | "websites" | "graphics" | "apps";
  onNavigateToPortfolio?: (type?: "all" | "web" | "graphics" | "apps") => void;
}

export function GeroldHome({
  initialPortfolioTab = "all",
  onNavigateToPortfolio
}: GeroldHomeProps) {
  const [currentPage, setCurrentPage] = useState<
    "home" | "websites" | "graphics" | "apps" | "health-checker" | "ads"
  >(
    initialPortfolioTab === "websites"
      ? "websites"
      : initialPortfolioTab === "graphics"
      ? "graphics"
      : initialPortfolioTab === "apps"
      ? "apps"
      : "home"
  );
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<"services" | "portfolio" | null>(null);
  const [openOverlaySubmenu, setOpenOverlaySubmenu] = useState<"services" | "portfolio" | null>(null);
  const [hoveredOverlayLink, setHoveredOverlayLink] = useState<string | null>(null);
  const [heroTilt, setHeroTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [showHireModal, setShowHireModal] = useState(false);
  const [hireFormSubmitted, setHireFormSubmitted] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState<"all" | "design" | "dev">("all");
  const [canScrollServicesLeft, setCanScrollServicesLeft] = useState(false);
  const [canScrollServicesRight, setCanScrollServicesRight] = useState(true);
  const [canScrollHelpLeft, setCanScrollHelpLeft] = useState(false);
  const [canScrollHelpRight, setCanScrollHelpRight] = useState(true);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const servicesTrackRef = useRef<HTMLDivElement | null>(null);
  const helpTrackRef = useRef<HTMLDivElement | null>(null);

  const updateServicesScrollState = () => {
    const el = servicesTrackRef.current;
    if (!el) return;
    setCanScrollServicesLeft(el.scrollLeft > 8);
    setCanScrollServicesRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const updateHelpScrollState = () => {
    const el = helpTrackRef.current;
    if (!el) return;
    setCanScrollHelpLeft(el.scrollLeft > 8);
    setCanScrollHelpRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateServicesScrollState();
    updateHelpScrollState();
    const handleResize = () => {
      updateServicesScrollState();
      updateHelpScrollState();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollServicesBy = (dir: "left" | "right") => {
    const el = servicesTrackRef.current;
    if (!el) return;
    const step = Math.min(400, el.clientWidth * 0.85);
    el.scrollBy({
      left: dir === "right" ? step : -step,
      behavior: "smooth"
    });
  };

  const scrollHelpBy = (dir: "left" | "right") => {
    const el = helpTrackRef.current;
    if (!el) return;
    const step = Math.max(220, el.clientWidth * 0.65);
    el.scrollBy({
      left: dir === "right" ? step : -step,
      behavior: "smooth"
    });
  };

  // Hire modal form fields
  const [hireName, setHireName] = useState("");
  const [hireEmail, setHireEmail] = useState("");
  const [hireService, setHireService] = useState("WordPress & WooCommerce Build");
  const [hireMessage, setHireMessage] = useState("");

  // Track scroll position for sticky header state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 90);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close desktop dropdown when clicking outside or pressing Esc
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDesktopDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDesktopDropdown(null);
        setFullMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // Lock background scroll when hire modal or full-screen overlay menu is open
  useEffect(() => {
    if (showHireModal || fullMenuOpen) {
      document.body.style.overflow = "hidden";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.stop === "function") lenis.stop();
    } else {
      document.body.style.overflow = "";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.start === "function") lenis.start();
    }
    return () => {
      document.body.style.overflow = "";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.start === "function") lenis.start();
    };
  }, [showHireModal, fullMenuOpen]);

  // Page Routing & Hash Sync
  useEffect(() => {
    const handleUrlHash = () => {
      try {
        const hash = (window.location.hash || "").toLowerCase();
        if (hash === "#websites-page" || hash === "#websites" || hash === "#web-portfolio") {
          setCurrentPage("websites");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (hash === "#graphics-page" || hash === "#graphics" || hash === "#graphics-portfolio") {
          setCurrentPage("graphics");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (
          hash === "#apps-page" ||
          hash === "#apps" ||
          hash === "#app-portfolio" ||
          hash === "#mobile-apps"
        ) {
          setCurrentPage("apps");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (
          hash === "#health-checker" ||
          hash === "#health-check" ||
          hash === "#health-checker-page"
        ) {
          setCurrentPage("health-checker");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (
          hash === "#google-meta-ads" ||
          hash === "#ads" ||
          hash === "#ads-management" ||
          hash === "#google-ads" ||
          hash === "#meta-ads"
        ) {
          setCurrentPage("ads");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          setCurrentPage("home");
        }
      } catch (err) {
        console.warn("Hash sync error:", err);
      }
    };

    handleUrlHash();
    window.addEventListener("hashchange", handleUrlHash);
    window.addEventListener("popstate", handleUrlHash);
    return () => {
      window.removeEventListener("hashchange", handleUrlHash);
      window.removeEventListener("popstate", handleUrlHash);
    };
  }, []);

  const navigateToPage = (
    page: "home" | "websites" | "graphics" | "apps" | "health-checker" | "ads",
    targetSectionId?: string
  ) => {
    setCurrentPage(page);
    setFullMenuOpen(false);
    setOpenDesktopDropdown(null);
    if (onNavigateToPortfolio && (page === "websites" || page === "graphics" || page === "apps")) {
      onNavigateToPortfolio(page === "websites" ? "web" : page);
    }

    if (page === "home") {
      if (targetSectionId) {
        window.location.hash = targetSectionId;
        setTimeout(() => {
          const element = document.getElementById(targetSectionId);
          if (element) {
            const lenis = (window as any).__lenis;
            if (lenis && typeof lenis.scrollTo === "function") {
              lenis.scrollTo(element, { offset: -76, duration: 1.0 });
            } else {
              const y = element.getBoundingClientRect().top + window.pageYOffset - 76;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }
        }, 100);
      } else {
        window.location.hash = "";
        const lenis = (window as any).__lenis;
        if (lenis && typeof lenis.scrollTo === "function") {
          lenis.scrollTo(0, { duration: 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    } else if (page === "websites") {
      window.location.hash = "websites-page";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === "function") lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (page === "graphics") {
      window.location.hash = "graphics-page";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === "function") lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (page === "apps") {
      window.location.hash = "apps-page";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === "function") lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (page === "health-checker") {
      window.location.hash = "health-checker";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === "function") lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (page === "ads") {
      window.location.hash = "google-meta-ads";
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === "function") lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToSection = (id: string) => {
    setFullMenuOpen(false);
    setOpenDesktopDropdown(null);
    if (currentPage !== "home") {
      navigateToPage("home", id);
      return;
    }
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const lenis = (window as any).__lenis;
        if (lenis && typeof lenis.scrollTo === "function") {
          lenis.scrollTo(element, { offset: -76, duration: 1.0 });
        } else {
          const y = element.getBoundingClientRect().top + window.pageYOffset - 76;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    }, 50);
  };

  const scrollToTop = () => {
    const lenis = (window as any).__lenis;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const openHireWithService = (serviceLabel: string, prefillBrief?: string) => {
    setHireService(serviceLabel);
    setHireMessage(prefillBrief ?? "");
    setHireFormSubmitted(false);
    setShowHireModal(true);
  };

  const handleDownloadCv = async (e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e) e.preventDefault();
    setOpenDesktopDropdown(null);
    setFullMenuOpen(false);

    const triggerBlobDownload = (buf: ArrayBuffer) => {
      const blob = new Blob([buf], { type: "application/pdf" });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = "Shakeeb-Ahmed-Khan-CV.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    };

    try {
      const endpoints = ["/api/cv", "/Shakeeb-Ahmed-Khan-CV.pdf"];
      for (const endpoint of endpoints) {
        const res = await fetch(endpoint, { credentials: "same-origin" });
        if (!res.ok) continue;
        const buffer = await res.arrayBuffer();
        const header = new TextDecoder().decode(buffer.slice(0, 5));
        if (header.startsWith("%PDF-")) {
          triggerBlobDownload(buffer);
          return;
        }
      }
    } catch {
      // Fallback handled below
    }

    const fallbackLink = document.createElement("a");
    fallbackLink.href = "/Shakeeb-Ahmed-Khan-CV.pdf";
    fallbackLink.download = "Shakeeb-Ahmed-Khan-CV.pdf";
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    fallbackLink.remove();
  };

  const servicesList = [
    {
      num: "01.",
      icon: Gauge,
      note: "score stuck below 95?",
      ctaLabel: "Run free speed audit",
      isNew: true,
      title: "Website Speed & Health Audit",
      desc: "Already have a live site that feels sluggish? I audit your scripts, CSS, database queries, and Core Web Vitals, strip bloat cleanly, and push mobile load times under 0.5 seconds without breaking your layout."
    },
    {
      num: "02.",
      icon: Layers,
      note: "sick of plugin updates?",
      ctaLabel: "See WordPress builds",
      isNew: false,
      title: "Custom WordPress & WooCommerce",
      desc: "Outgrown a fragile page builder, or tired of plugins conflicting every update? I engineer bespoke WordPress themes, clean ACF/Gutenberg blocks, and high-concurrency WooCommerce checkouts built to last."
    },
    {
      num: "03.",
      icon: ShoppingBag,
      note: "want higher checkout AOV?",
      ctaLabel: "Explore Shopify stores",
      isNew: false,
      title: "Shopify & High-Converting Stores",
      desc: "Need a store that converts cold ad clicks on mobile? I build custom Liquid storefronts, interactive bundle selectors, instant AJAX cart drawers, and clean bilingual flows built specifically around checkout velocity."
    },
    {
      num: "04.",
      icon: Code2,
      note: "need more than templates?",
      ctaLabel: "See custom code & AI",
      isNew: false,
      title: "React, Next.js & AI Web Apps",
      desc: "Need something faster, interactive, or powered by custom APIs and Gemini AI? I architect modern TypeScript applications, booking portals, B2B quote engines, and animated digital experiences end to end."
    },
    {
      num: "05.",
      icon: Palette,
      note: "brand look inconsistent?",
      ctaLabel: "View brand & graphics",
      isNew: false,
      title: "Brand Identity & Packaging Systems",
      desc: "Launching a new brand or refreshing retail packaging? I design crisp vector logomarks, typography rules, 300 DPI box/can dielines, and social kits so your website and physical product feel unmistakable."
    },
    {
      num: "06.",
      icon: Sparkles,
      note: "need reliable dev hands?",
      ctaLabel: "Partner with Shakeeb",
      isNew: false,
      title: "White-Label Agency Partner",
      desc: "Running an agency and need dependable senior WordPress, Shopify, and design bandwidth under strict NDA? You get direct communication, staging QA, Loom walkthroughs, and pixel-accurate builds on schedule."
    }
  ];

  const waysToWorkList = [
    {
      id: "health-check",
      title: "Website Health Check",
      desc: "A video walkthrough of your current site and a PDF of what to fix. The good, the bad and the ugly.",
      ctaLabel: "Run free health check",
      actionType: "health_checker" as const
    },
    {
      id: "custom-design",
      title: "Custom Website Design",
      desc: "Designed and built around your brand in WordPress, Shopify, or React. I build it, then it’s yours to run — no developer needed.",
      ctaLabel: "See custom builds",
      actionType: "websites" as const
    },
    {
      id: "managed-website",
      title: "Managed-For-You Website",
      desc: "Built, then looked after every month. Updates, fixes, performance and security, so you can focus on running your business.",
      ctaLabel: "See Managed-For-You",
      actionType: "hire" as const
    },
    {
      id: "seo-growth",
      title: "SEO Growth Plan",
      desc: "For Managed-For-You clients who want a quarterly audit, fixes and tune-ups so the site keeps climbing — with a plain English report each time.",
      ctaLabel: "See the SEO plan",
      actionType: "hire" as const
    },
    {
      id: "branding-copy",
      title: "Branding & Brand Systems",
      desc: "A logo, visual identity, packaging and the copy to go with the build, so it all arrives as one thing instead of being stitched together later.",
      ctaLabel: "See the add-ons",
      actionType: "graphics" as const
    },
    {
      id: "white-label",
      title: "White-Label Agency Builds",
      desc: "For agencies. You send the Figma, I build it in WordPress, Shopify or React exactly as designed, under your name. The client stays yours.",
      ctaLabel: "See white-label",
      actionType: "hire" as const
    }
  ];

  const experiences = [
    {
      company: "Brandilyst (Remote)",
      role: "Senior WordPress Developer",
      period: "2025 – 2026",
      desc: "Enterprise WordPress architecture, bespoke theme engineering, WooCommerce platforms, and performance optimization."
    },
    {
      company: "Contact VA (Remote)",
      role: "Senior WordPress Developer",
      period: "2023 – 2025",
      desc: "Custom web development, Elementor Pro design systems, speed tuning, automated workflows, and API integrations."
    },
    {
      company: "Nehal Solutions (Project Based)",
      role: "Senior WordPress Developer",
      period: "2022 – 2023",
      desc: "Client web applications, custom plugin integrations, responsive UI builds, and cross-browser QA."
    },
    {
      company: "FlyHiDigital (Project Based)",
      role: "Senior WordPress Developer",
      period: "2021 – 2022",
      desc: "High-conversion marketing websites, interactive sales funnels, and CMS customization for global brands."
    },
    {
      company: "Tech Remedys (Remote)",
      role: "WordPress Developer & Graphic Designer",
      period: "2020 – 2021",
      desc: "End-to-end WordPress builds, UI mockups, brand collateral, and marketing assets in Adobe Suite."
    },
    {
      company: "IT Concepts (Onsite)",
      role: "WordPress Developer & Graphic Designer",
      period: "2019 – 2020",
      desc: "Responsive web design, theme customization, logos, social kits, and front-end optimization."
    }
  ];

  const stackItems = [
    { id: "wp", name: "WordPress & PHP", category: "dev", percent: 99 },
    { id: "woo", name: "WooCommerce / Shopify", category: "dev", percent: 97 },
    { id: "tailwind", name: "Tailwind CSS", category: "dev", percent: 96 },
    { id: "react", name: "React & TypeScript", category: "dev", percent: 94 },
    { id: "nextjs", name: "Next.js & AI APIs", category: "dev", percent: 91 },
    { id: "figma", name: "Figma UI/UX", category: "design", percent: 94 },
    { id: "ps", name: "Adobe Photoshop", category: "design", percent: 92 },
    { id: "ai", name: "Illustrator & Brand Kits", category: "design", percent: 90 }
  ];

  const faqs = [
    {
      q: "How do I get a fixed quotation for my project?",
      a: "Click 'Book a Call' or email shakeebkhanstudio@gmail.com (+92 336 3445281) with your goals, reference links, and target timeline. Within 24 hours I send back a clear milestone plan and fixed-price quote — no hourly padding or surprise add-ons."
    },
    {
      q: "Do you handle both the branding/UI design and the code build?",
      a: "Yes. Most clients hire me specifically so they don't have to coordinate separate brand designers and developers. I handle everything from vector marks and Figma UI right through production WordPress, Shopify, React, or Next.js deployment."
    },
    {
      q: "What happens if my existing site is slow and scoring poorly on Google PageSpeed?",
      a: "Every new build is engineered for 95–99/100 Core Web Vitals out of the box. For existing sites, my Speed & Health Audit strips render-blocking scripts, optimizes images to WebP, configures caching, and gets mobile load times under half a second."
    },
    {
      q: "Do I own 100% of the website code and brand source files?",
      a: "Yes — completely. Upon final milestone sign-off, you receive full commercial ownership of all vector source files (AI/SVG/PDF), Figma master files, and GitHub/WordPress codebase with zero vendor lock-in."
    },
    {
      q: "Do you work white-label for creative agencies and studios?",
      a: "Yes. I regularly partner with UK, US, Swiss, and UAE agencies under strict NDA to execute flagship web builds, e-commerce customizers, and graphic design systems behind the scenes."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0D071E] text-[#f3f4f6] font-sans antialiased selection:bg-[#8750f7] selection:text-white relative overflow-x-clip">
      {/* ======================================================== */}
      {/* FLOATING HEADER (Exact Design-by-Ency Pill Proportions)  */}
      {/* ======================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-200 ${
          isScrolled
            ? "bg-[#0D071E] shadow-[0_12px_32px_rgba(7,3,14,0.72)] pointer-events-auto"
            : "bg-transparent pointer-events-none"
        }`}
      >
        <div
          className={`max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3 ${
            isScrolled ? "py-3 sm:py-3.5" : "py-4 sm:py-5 lg:py-6"
          }`}
        >
          {/* Zone 1: Crisp Left White Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage !== "home") navigateToPage("home");
              else scrollToTop();
            }}
            className="pointer-events-auto flex items-center shrink-0 whitespace-nowrap focus:outline-none group"
            title="Shakeeb Ahmed Khan"
          >
            <img
              src="/Shakeeb_logo_white-removebg-preview-1.png"
              alt="Shakeeb"
              className="w-[116px] sm:w-auto sm:h-[30px] lg:w-[15em] lg:h-auto h-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>

          {/* Zone 2: Centered Floating White Capsule Nav (Desktop, 52px-54px tall matching reference) */}
          <div
            ref={dropdownRef}
            className="hidden lg:flex items-center justify-center pointer-events-auto"
          >
            <nav className="relative h-[52px] xl:h-[54px] bg-white text-[#120a22] rounded-full p-1.5 shadow-[0_14px_38px_rgba(7,3,14,0.34)] flex items-center gap-0.5 xl:gap-1 text-[14px] xl:text-[15px] font-normal">
              <button
                onClick={() => navigateToPage("home")}
                className={`h-10 xl:h-[42px] px-4 xl:px-5 rounded-full inline-flex items-center justify-center font-normal transition-colors cursor-pointer whitespace-nowrap ${
                  currentPage === "home"
                    ? "bg-[#6d28d9] text-white shadow-sm"
                    : "text-[#120a22] hover:bg-[#ede9fe] hover:text-[#5b21b6]"
                }`}
              >
                Home
              </button>

              <button
                onClick={() => scrollToSection("resume")}
                className="h-10 xl:h-[42px] px-4 xl:px-5 rounded-full inline-flex items-center justify-center font-normal text-[#120a22] hover:bg-[#ede9fe] hover:text-[#5b21b6] transition-colors cursor-pointer whitespace-nowrap"
              >
                About
              </button>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDesktopDropdown("services")}
                onMouseLeave={() => setOpenDesktopDropdown(null)}
              >
                <button
                  onClick={() =>
                    setOpenDesktopDropdown((prev) => (prev === "services" ? null : "services"))
                  }
                  className={`h-10 xl:h-[42px] px-4 xl:px-5 rounded-full font-normal transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                    openDesktopDropdown === "services" ||
                    currentPage === "health-checker" ||
                    currentPage === "ads"
                      ? "bg-[#6d28d9] text-white shadow-sm"
                      : "text-[#120a22] hover:bg-[#ede9fe] hover:text-[#5b21b6]"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openDesktopDropdown === "services"
                        ? "rotate-180 text-white"
                        : currentPage === "health-checker" || currentPage === "ads"
                        ? "text-white"
                        : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDesktopDropdown === "services" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute left-0 top-full pt-3 w-[320px] z-50"
                    >
                      <div className="bg-white rounded-[20px] shadow-[0_22px_55px_rgba(7,3,14,0.34)] border border-black/5 px-5 py-3.5 text-left">
                        <button
                          onClick={() => navigateToPage("health-checker")}
                          className={`w-full py-2.5 text-[14px] font-normal flex items-center transition-colors duration-200 group/item cursor-pointer text-left ${
                            currentPage === "health-checker"
                              ? "text-[#6d28d9]"
                              : "text-[#120a22] hover:text-[#6d28d9]"
                          }`}
                        >
                          <CornerDownRight
                            className={`h-3.5 shrink-0 text-[#6d28d9] transition-all duration-200 ease-out ${
                              currentPage === "health-checker"
                                ? "w-3.5 mr-2 opacity-100 translate-x-0"
                                : "w-0 mr-0 opacity-0 -translate-x-1.5 group-hover/item:w-3.5 group-hover/item:mr-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                            }`}
                          />
                          <span className="truncate">Website Health Checker</span>
                          <span className="ml-2 px-1.5 py-[1px] rounded border border-[#6d28d9]/30 bg-[#f5f3ff] text-[#6d28d9] font-mono text-[9.5px] font-bold uppercase tracking-wider shrink-0">
                            FREE
                          </span>
                        </button>

                        <button
                          onClick={() => navigateToPage("ads")}
                          className={`w-full py-2.5 text-[14px] font-normal flex items-center transition-colors duration-200 group/item cursor-pointer text-left ${
                            currentPage === "ads"
                              ? "text-[#6d28d9]"
                              : "text-[#120a22] hover:text-[#6d28d9]"
                          }`}
                        >
                          <CornerDownRight
                            className={`h-3.5 shrink-0 text-[#6d28d9] transition-all duration-200 ease-out ${
                              currentPage === "ads"
                                ? "w-3.5 mr-2 opacity-100 translate-x-0"
                                : "w-0 mr-0 opacity-0 -translate-x-1.5 group-hover/item:w-3.5 group-hover/item:mr-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                            }`}
                          />
                          <span className="truncate">Google Ads &amp; Meta Ads</span>
                          <span className="ml-2 px-1.5 py-[1px] rounded border border-[#6d28d9]/30 bg-[#f5f3ff] text-[#6d28d9] font-mono text-[9.5px] font-bold uppercase tracking-wider shrink-0">
                            NEW
                          </span>
                        </button>

                        {servicesList.map((srv) => (
                          <button
                            key={srv.num}
                            onClick={() => {
                              setOpenDesktopDropdown(null);
                              scrollToSection("services");
                            }}
                            className="w-full py-2.5 text-[14px] font-normal text-[#120a22] hover:text-[#6d28d9] flex items-center transition-colors duration-200 group/item cursor-pointer text-left"
                          >
                            <CornerDownRight className="w-0 h-3.5 mr-0 opacity-0 -translate-x-1.5 group-hover/item:w-3.5 group-hover/item:mr-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 text-[#6d28d9] transition-all duration-200 ease-out shrink-0" />
                            <span className="truncate">{srv.title}</span>
                            {srv.isNew && (
                              <span className="ml-2 px-1.5 py-[1px] rounded border border-[#6d28d9]/30 bg-[#f5f3ff] text-[#6d28d9] font-mono text-[9.5px] font-bold uppercase tracking-wider shrink-0">
                                NEW
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Portfolio Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDesktopDropdown("portfolio")}
                onMouseLeave={() => setOpenDesktopDropdown(null)}
              >
                <button
                  onClick={() =>
                    setOpenDesktopDropdown((prev) => (prev === "portfolio" ? null : "portfolio"))
                  }
                  className={`h-10 xl:h-[42px] px-4 xl:px-5 rounded-full font-normal transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                    openDesktopDropdown === "portfolio" ||
                    currentPage === "websites" ||
                    currentPage === "apps" ||
                    currentPage === "graphics"
                      ? "bg-[#6d28d9] text-white shadow-sm"
                      : "text-[#120a22] hover:bg-[#ede9fe] hover:text-[#5b21b6]"
                  }`}
                >
                  <span>Portfolio</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openDesktopDropdown === "portfolio"
                        ? "rotate-180 text-white"
                        : currentPage === "websites" ||
                          currentPage === "apps" ||
                          currentPage === "graphics"
                        ? "text-white"
                        : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDesktopDropdown === "portfolio" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute left-0 top-full pt-3 w-[280px] z-50"
                    >
                      <div className="bg-white rounded-[20px] shadow-[0_22px_55px_rgba(7,3,14,0.34)] border border-black/5 px-5 py-3.5 text-left">
                        <button
                          onClick={() => navigateToPage("websites")}
                          className={`w-full py-2.5 text-[14px] font-normal flex items-center transition-colors duration-200 group/item cursor-pointer text-left ${
                            currentPage === "websites"
                              ? "text-[#6d28d9]"
                              : "text-[#120a22] hover:text-[#6d28d9]"
                          }`}
                        >
                          <CornerDownRight
                            className={`h-3.5 shrink-0 text-[#6d28d9] transition-all duration-200 ease-out ${
                              currentPage === "websites"
                                ? "w-3.5 mr-2 opacity-100 translate-x-0"
                                : "w-0 mr-0 opacity-0 -translate-x-1.5 group-hover/item:w-3.5 group-hover/item:mr-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                            }`}
                          />
                          <span>Websites Portfolio (27+)</span>
                        </button>
                        <button
                          onClick={() => navigateToPage("apps")}
                          className={`w-full py-2.5 text-[14px] font-normal flex items-center transition-colors duration-200 group/item cursor-pointer text-left ${
                            currentPage === "apps"
                              ? "text-[#6d28d9]"
                              : "text-[#120a22] hover:text-[#6d28d9]"
                          }`}
                        >
                          <CornerDownRight
                            className={`h-3.5 shrink-0 text-[#6d28d9] transition-all duration-200 ease-out ${
                              currentPage === "apps"
                                ? "w-3.5 mr-2 opacity-100 translate-x-0"
                                : "w-0 mr-0 opacity-0 -translate-x-1.5 group-hover/item:w-3.5 group-hover/item:mr-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                            }`}
                          />
                          <span>App Development (22+)</span>
                        </button>
                        <button
                          onClick={() => navigateToPage("graphics")}
                          className={`w-full py-2.5 text-[14px] font-normal flex items-center transition-colors duration-200 group/item cursor-pointer text-left ${
                            currentPage === "graphics"
                              ? "text-[#6d28d9]"
                              : "text-[#120a22] hover:text-[#6d28d9]"
                          }`}
                        >
                          <CornerDownRight
                            className={`h-3.5 shrink-0 text-[#6d28d9] transition-all duration-200 ease-out ${
                              currentPage === "graphics"
                                ? "w-3.5 mr-2 opacity-100 translate-x-0"
                                : "w-0 mr-0 opacity-0 -translate-x-1.5 group-hover/item:w-3.5 group-hover/item:mr-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                            }`}
                          />
                          <span>Graphic Design (78+)</span>
                        </button>
                        <a
                          href="/Shakeeb-Ahmed-Khan-CV.pdf"
                          download="Shakeeb-Ahmed-Khan-CV.pdf"
                          onClick={handleDownloadCv}
                          className="w-full py-2.5 text-[14px] font-normal text-[#120a22] hover:text-[#6d28d9] flex items-center transition-colors duration-200 group/item cursor-pointer text-left"
                        >
                          <CornerDownRight className="w-0 h-3.5 mr-0 opacity-0 -translate-x-1.5 group-hover/item:w-3.5 group-hover/item:mr-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 text-[#6d28d9] transition-all duration-200 ease-out shrink-0" />
                          <span>Download Resume PDF</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => scrollToSection("contact")}
                className="h-10 xl:h-[42px] px-4 xl:px-5 rounded-full inline-flex items-center justify-center font-normal text-[#120a22] hover:bg-[#ede9fe] hover:text-[#5b21b6] transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Zone 3: Equal-Height White "Book a call" Pill + Circular Menu Trigger */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={() => openHireWithService("WordPress & WooCommerce Build")}
              className="h-11 lg:h-[52px] xl:h-[54px] inline-flex items-center gap-2.5 lg:gap-3 pl-1 lg:pl-1.5 pr-4 lg:pr-5 xl:pr-6 bg-white hover:bg-purple-50 text-[#120a22] text-[13px] lg:text-[14px] xl:text-[15px] font-normal tracking-tight rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-[0_14px_38px_rgba(7,3,14,0.34)]"
            >
              <span className="relative w-9 h-9 lg:w-10 lg:h-10 xl:w-[42px] xl:h-[42px] rounded-full bg-[#6d28d9] shrink-0">
                <img
                  src="/shakeeb-avatar.webp"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/shakeeb_profile.jpg";
                  }}
                  alt="Shakeeb"
                  className="w-full h-full rounded-full object-cover object-center"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-[#38c172] ring-2 ring-white"
                />
              </span>
              <span>Book a call</span>
            </button>

            <button
              onClick={() => {
                setOpenOverlaySubmenu(null);
                setFullMenuOpen(true);
              }}
              aria-label="Open full navigation menu"
              className="flex lg:hidden w-11 h-11 rounded-full bg-white hover:bg-purple-50 shadow-[0_12px_32px_rgba(7,3,14,0.32)] flex-col items-center justify-center gap-[5px] transition-colors cursor-pointer shrink-0"
            >
              <span className="w-4 h-[1.5px] bg-[#6d28d9] rounded-full block" />
              <span className="w-4 h-[1.5px] bg-[#6d28d9] rounded-full block" />
            </button>
          </div>
        </div>
      </header>

      {/* ======================================================== */}
      {/* FULL-SCREEN PLAIN PURPLE MENU OVERLAY (Video-Matched)     */}
      {/* ======================================================== */}
      <AnimatePresence>
        {fullMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#120A21] text-white flex flex-col justify-between p-5 sm:p-8 lg:p-10 overflow-y-auto overscroll-contain will-change-transform"
          >
            {/* Top Bar inside Overlay */}
            <div className="max-w-[1480px] w-full mx-auto flex items-center justify-between gap-3">
              <button
                onClick={() => navigateToPage("home")}
                className="cursor-pointer focus:outline-none shrink-0"
                title="Shakeeb Ahmed Khan"
              >
                <img
                  src="/Shakeeb_logo_white-removebg-preview-1.png"
                  alt="Shakeeb"
                  className="w-[116px] sm:w-auto sm:h-[30px] lg:w-[15em] lg:h-auto h-auto object-contain"
                />
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    setFullMenuOpen(false);
                    openHireWithService("WordPress & WooCommerce Build");
                  }}
                  className="h-11 lg:h-[52px] inline-flex items-center gap-2.5 pl-1 lg:pl-1.5 pr-4 lg:pr-5 bg-white hover:bg-purple-50 text-[#120a22] text-[13px] lg:text-[14px] font-normal tracking-tight rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-lg"
                >
                  <span className="relative w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-[#6d28d9] shrink-0">
                    <img
                      src="/shakeeb-avatar.webp"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/shakeeb_profile.jpg";
                      }}
                      alt="Shakeeb"
                      className="w-full h-full rounded-full object-cover object-center"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-[#38c172] ring-2 ring-white"
                    />
                  </span>
                  <span>Book a call</span>
                </button>

                <button
                  onClick={() => setFullMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 lg:w-[52px] lg:h-[52px] rounded-full bg-white hover:bg-purple-50 text-[#6d28d9] flex items-center justify-center transition-colors cursor-pointer shadow-lg shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Monumental Big Shoulders Display Navigation List */}
            <div className="max-w-[1480px] w-full mx-auto py-8 my-auto text-left space-y-2 sm:space-y-3">
              {/* HOME */}
              <motion.button
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredOverlayLink("home")}
                onMouseLeave={() => setHoveredOverlayLink(null)}
                onClick={() => navigateToPage("home")}
                className="group flex items-center gap-3 font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white hover:text-[#e9d5ff] transition-colors cursor-pointer"
              >
                <ArrowUpRight
                  className={`w-8 h-8 sm:w-12 sm:h-12 text-[#e9d5ff] transition-all duration-200 ${
                    hoveredOverlayLink === "home" ? "opacity-100 scale-100" : "opacity-0 -ml-10 sm:-ml-14 scale-75"
                  }`}
                />
                <span>HOME</span>
              </motion.button>

              {/* ABOUT */}
              <motion.button
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredOverlayLink("about")}
                onMouseLeave={() => setHoveredOverlayLink(null)}
                onClick={() => scrollToSection("resume")}
                className="group flex items-center gap-3 font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white hover:text-[#e9d5ff] transition-colors cursor-pointer"
              >
                <ArrowUpRight
                  className={`w-8 h-8 sm:w-12 sm:h-12 text-[#e9d5ff] transition-all duration-200 ${
                    hoveredOverlayLink === "about" ? "opacity-100 scale-100" : "opacity-0 -ml-10 sm:-ml-14 scale-75"
                  }`}
                />
                <span>ABOUT</span>
              </motion.button>

              {/* SERVICES (Accordion matching Video 00:12-00:13) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  onMouseEnter={() => setHoveredOverlayLink("services")}
                  onMouseLeave={() => setHoveredOverlayLink(null)}
                  onClick={() =>
                    setOpenOverlaySubmenu((prev) => (prev === "services" ? null : "services"))
                  }
                  className="group flex items-center gap-3 font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white hover:text-[#e9d5ff] transition-colors cursor-pointer"
                >
                  <ArrowUpRight
                    className={`w-8 h-8 sm:w-12 sm:h-12 text-[#e9d5ff] transition-all duration-200 ${
                      hoveredOverlayLink === "services" || openOverlaySubmenu === "services"
                        ? "opacity-100 scale-100"
                        : "opacity-0 -ml-10 sm:-ml-14 scale-75"
                    }`}
                  />
                  <span>SERVICES</span>
                  <span className="text-3xl sm:text-5xl font-normal text-[#e9d5ff]">
                    {openOverlaySubmenu === "services" ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence>
                  {openOverlaySubmenu === "services" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden pl-4 sm:pl-14 pt-3 pb-2 space-y-2"
                    >
                      <button
                        onClick={() => navigateToPage("health-checker")}
                        className="group/sub flex items-center text-base sm:text-xl font-normal text-[#e9d5ff] hover:text-white transition-colors cursor-pointer text-left"
                      >
                        <CornerDownRight
                          className={`h-4 shrink-0 text-[#e9d5ff] transition-all duration-200 ease-out ${
                            currentPage === "health-checker"
                              ? "w-4 mr-2 opacity-100"
                              : "w-0 mr-0 opacity-0 group-hover/sub:w-4 group-hover/sub:mr-2 group-hover/sub:opacity-100"
                          }`}
                        />
                        <span>Website Health Checker</span>
                        <span className="ml-2.5 px-2 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] font-mono text-[10px] font-bold uppercase tracking-wider">
                          FREE
                        </span>
                      </button>

                      <button
                        onClick={() => navigateToPage("ads")}
                        className="group/sub flex items-center text-base sm:text-xl font-normal text-[#e9d5ff] hover:text-white transition-colors cursor-pointer text-left"
                      >
                        <CornerDownRight
                          className={`h-4 shrink-0 text-[#e9d5ff] transition-all duration-200 ease-out ${
                            currentPage === "ads"
                              ? "w-4 mr-2 opacity-100"
                              : "w-0 mr-0 opacity-0 group-hover/sub:w-4 group-hover/sub:mr-2 group-hover/sub:opacity-100"
                          }`}
                        />
                        <span>Google Ads &amp; Meta Ads</span>
                        <span className="ml-2.5 px-2 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] font-mono text-[10px] font-bold uppercase tracking-wider">
                          NEW
                        </span>
                      </button>

                      {servicesList.map((srv) => (
                        <button
                          key={srv.num}
                          onClick={() => scrollToSection("services")}
                          className="group/sub flex items-center text-base sm:text-xl font-normal text-purple-100 hover:text-white transition-colors cursor-pointer text-left"
                        >
                          <CornerDownRight className="w-0 h-4 mr-0 opacity-0 group-hover/sub:w-4 group-hover/sub:mr-2 group-hover/sub:opacity-100 text-[#e9d5ff] transition-all duration-200 ease-out shrink-0" />
                          <span>{srv.title}</span>
                          {srv.isNew && (
                            <span className="ml-2.5 px-2 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] font-mono text-[10px] font-bold uppercase tracking-wider">
                              NEW
                            </span>
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* PORTFOLIO (Expandable Websites / Graphics / CV) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  onMouseEnter={() => setHoveredOverlayLink("portfolio")}
                  onMouseLeave={() => setHoveredOverlayLink(null)}
                  onClick={() =>
                    setOpenOverlaySubmenu((prev) => (prev === "portfolio" ? null : "portfolio"))
                  }
                  className="group flex items-center gap-3 font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white hover:text-[#e9d5ff] transition-colors cursor-pointer"
                >
                  <ArrowUpRight
                    className={`w-8 h-8 sm:w-12 sm:h-12 text-[#e9d5ff] transition-all duration-200 ${
                      hoveredOverlayLink === "portfolio" || openOverlaySubmenu === "portfolio"
                        ? "opacity-100 scale-100"
                        : "opacity-0 -ml-10 sm:-ml-14 scale-75"
                    }`}
                  />
                  <span>PORTFOLIO</span>
                  <span className="text-3xl sm:text-5xl font-normal text-[#e9d5ff]">
                    {openOverlaySubmenu === "portfolio" ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence>
                  {openOverlaySubmenu === "portfolio" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden pl-4 sm:pl-14 pt-3 pb-2 space-y-2"
                    >
                      <button
                        onClick={() => navigateToPage("websites")}
                        className="group/sub flex items-center text-base sm:text-xl font-normal text-purple-100 hover:text-white transition-colors cursor-pointer text-left"
                      >
                        <CornerDownRight
                          className={`h-4 shrink-0 text-[#e9d5ff] transition-all duration-200 ease-out ${
                            currentPage === "websites"
                              ? "w-4 mr-2 opacity-100"
                              : "w-0 mr-0 opacity-0 group-hover/sub:w-4 group-hover/sub:mr-2 group-hover/sub:opacity-100"
                          }`}
                        />
                        <span>Websites Portfolio (27+)</span>
                      </button>
                      <button
                        onClick={() => navigateToPage("apps")}
                        className="group/sub flex items-center text-base sm:text-xl font-normal text-purple-100 hover:text-white transition-colors cursor-pointer text-left"
                      >
                        <CornerDownRight
                          className={`h-4 shrink-0 text-[#e9d5ff] transition-all duration-200 ease-out ${
                            currentPage === "apps"
                              ? "w-4 mr-2 opacity-100"
                              : "w-0 mr-0 opacity-0 group-hover/sub:w-4 group-hover/sub:mr-2 group-hover/sub:opacity-100"
                          }`}
                        />
                        <span>App Development Portfolio (22+)</span>
                      </button>
                      <button
                        onClick={() => navigateToPage("graphics")}
                        className="group/sub flex items-center text-base sm:text-xl font-normal text-purple-100 hover:text-white transition-colors cursor-pointer text-left"
                      >
                        <CornerDownRight
                          className={`h-4 shrink-0 text-[#e9d5ff] transition-all duration-200 ease-out ${
                            currentPage === "graphics"
                              ? "w-4 mr-2 opacity-100"
                              : "w-0 mr-0 opacity-0 group-hover/sub:w-4 group-hover/sub:mr-2 group-hover/sub:opacity-100"
                          }`}
                        />
                        <span>Graphic Design Portfolio (78+)</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* CONTACT */}
              <motion.button
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredOverlayLink("contact")}
                onMouseLeave={() => setHoveredOverlayLink(null)}
                onClick={() => scrollToSection("contact")}
                className="group flex items-center gap-3 font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white hover:text-[#e9d5ff] transition-colors cursor-pointer"
              >
                <ArrowUpRight
                  className={`w-8 h-8 sm:w-12 sm:h-12 text-[#e9d5ff] transition-all duration-200 ${
                    hoveredOverlayLink === "contact" ? "opacity-100 scale-100" : "opacity-0 -ml-10 sm:-ml-14 scale-75"
                  }`}
                />
                <span>CONTACT</span>
              </motion.button>
            </div>

            {/* Bottom Row Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[1480px] w-full mx-auto pt-4 border-t border-white/20 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => {
                  setFullMenuOpen(false);
                  openHireWithService("Full Website & Brand Build");
                }}
                className="px-6 py-3 bg-white hover:bg-[#e9d5ff] text-[#120a22] text-sm font-bold rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Book a free call</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href="/Shakeeb-Ahmed-Khan-CV.pdf"
                download="Shakeeb-Ahmed-Khan-CV.pdf"
                onClick={handleDownloadCv}
                className="px-6 py-3 border border-white/35 hover:border-white text-white text-sm font-semibold rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {currentPage === "home" && (
        <main>
          {/* ======================================================== */}
          {/* 1. UNIFIED HERO + EXPERIENCE & PROOF SECTION             */}
          {/* ======================================================== */}
          <section
            id="hero"
            className="bg-experience-gradient text-white pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14 border-b border-purple-500/30 rounded-b-[2rem] sm:rounded-b-[3rem] relative z-10 overflow-x-clip shadow-[0_24px_60px_rgba(91,33,182,0.22)]"
          >
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-14">
              <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
                {/* Left Column: Heavy Condensed Headline & Value Proposition */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 space-y-5 sm:space-y-6 text-left"
                >
                  <motion.span
                    initial={{ opacity: 0, y: 18, rotate: -10, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, rotate: -2.2, scale: 1 }}
                    whileHover={{ rotate: 1.5, scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 16, mass: 0.7 }}
                    className="font-hand text-lg sm:text-2xl font-bold px-3 sm:px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block shadow-sm cursor-default"
                  >
                    WordPress, AI &amp; Brand Developer · 7+ years
                  </motion.span>

                  <h1 className="font-display text-[44px] sm:text-7xl lg:text-[96px] xl:text-[106px] font-black uppercase tracking-tight leading-[0.9] text-white text-balance">
                    Websites &amp; brands that keep getting better
                  </h1>

                  <p className="text-sm sm:text-lg text-purple-100 leading-relaxed max-w-2xl">
                    I&apos;m <strong className="text-white font-bold">Shakeeb Ahmed Khan</strong> — a full-stack WordPress, Shopify, React &amp; AI developer paired with a senior graphic design studio. I help ambitious brands replace sluggish, patched-together websites with sub-second stores and cohesive visual identities.
                  </p>

                  {/* Two Hero Actions: See Live Work & Download CV */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-2">
                    <button
                      onClick={() => scrollToSection("web-portfolio")}
                      className="px-5 sm:px-7 py-3 sm:py-3.5 bg-white hover:bg-[#e9d5ff] text-[#120a22] text-xs sm:text-sm font-bold tracking-wide rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-xl"
                    >
                      <span>See Live Work</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href="/Shakeeb-Ahmed-Khan-CV.pdf"
                      download="Shakeeb-Ahmed-Khan-CV.pdf"
                      onClick={handleDownloadCv}
                      className="px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#8750f7] via-[#6d28d9] to-[#a855f7] hover:brightness-110 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shadow-[0_10px_28px_rgba(7,3,14,0.35)] border border-white/20 transition-all"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Download CV</span>
                    </a>
                  </div>
                </motion.div>

                {/* Right Column: Framed Portrait (Starts Anti-Clockwise -> Original Position) */}
                <div
                  className="lg:col-span-5 flex flex-col items-center lg:items-end"
                  style={{ perspective: 1000 }}
                >
                  <div
                    className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[465px]"
                    onMouseMove={(e) => {
                      if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = (e.clientX - rect.left) / rect.width - 0.5;
                      const y = (e.clientY - rect.top) / rect.height - 0.5;
                      setHeroTilt({ rotateX: -y * 10, rotateY: x * 12 });
                    }}
                    onMouseLeave={() => setHeroTilt({ rotateX: 0, rotateY: 0 })}
                  >
                    {/* Anti-Clockwise Entrance -> Resting Clockwise Position */}
                    <motion.div
                      initial={{ opacity: 0, y: 26, rotate: -11, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, rotate: 2, scale: 1 }}
                      whileHover={{ rotate: 0.5 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <motion.div
                        animate={{
                          rotateX: heroTilt.rotateX,
                          rotateY: heroTilt.rotateY
                        }}
                        transition={{ type: "spring", stiffness: 220, damping: 20 }}
                        className="bg-[#120a22] p-3 sm:p-4 rounded-3xl border-2 border-purple-500/45 shadow-[0_28px_65px_rgba(135,80,247,0.18)]"
                      >
                        <div className="aspect-[4/4.3] w-full rounded-2xl overflow-hidden bg-[#07030e]">
                          <img
                            src="/Gemini_Generated_Image_bvflr0bvflr0bvfl.jpg"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/shakeeb_profile.jpg";
                            }}
                            alt="Shakeeb Ahmed Khan — WordPress, AI & Custom Web Developer"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="pt-3 pb-1 px-1 flex items-center justify-between text-white">
                          <div>
                            <span className="font-display font-black uppercase text-xl leading-none block">
                              Shakeeb Ahmed Khan
                            </span>
                            <span className="text-xs text-purple-200 font-medium">
                              Karachi, Pakistan · Remote Worldwide
                            </span>
                          </div>
                          <span className="font-mono text-xs font-bold text-[#c084fc] tabular-nums">
                            150+ Shipped
                          </span>
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Handwritten Tracing & Untracing Arrow + Note */}
                    <div className="hidden sm:flex items-center gap-2 mt-4 justify-center lg:justify-start pl-2">
                      <svg width="38" height="26" viewBox="0 0 36 24" fill="none" className="text-[#e9d5ff] shrink-0" aria-hidden="true">
                        <motion.path
                          d="M2 20C10 20 18 14 22 4"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0, opacity: 0.35 }}
                          animate={{
                            pathLength: [0, 1, 1, 0],
                            opacity: [0.35, 1, 1, 0.35]
                          }}
                          transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            repeatDelay: 0.35,
                            times: [0, 0.42, 0.68, 1],
                            ease: "easeInOut"
                          }}
                        />
                        <motion.path
                          d="M14 7L22 4L26 11"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{
                            pathLength: [0, 0, 1, 1, 0],
                            opacity: [0, 0, 1, 1, 0]
                          }}
                          transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            repeatDelay: 0.35,
                            times: [0, 0.28, 0.48, 0.68, 1],
                            ease: "easeInOut"
                          }}
                        />
                      </svg>
                      <span className="font-hand text-xl text-[#e9d5ff] -rotate-2">
                        that&apos;s me — designing &amp; coding the actual build
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Merged Experience & Proof Strip (Seamlessly inside Hero Section — No Top Line) */}
              <div className="space-y-7 pt-2">
                {/* Quantitative Experience Metrics Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-b border-purple-400/20 pb-7 text-left">
                  {[
                    {
                      value: "150+",
                      label: "Websites & brands delivered",
                      highlight: false
                    },
                    {
                      value: "7+ Years",
                      label: "Full-stack web & UI experience",
                      highlight: true
                    },
                    {
                      value: "95–99",
                      label: "Average Google PageSpeed score",
                      highlight: false
                    },
                    {
                      value: "100+",
                      label: "Verified 5-star client reviews",
                      highlight: false
                    }
                  ].map((stat, idx) => (
                    <motion.div
                      key={stat.value}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      onClick={stat.value === "100+" ? () => scrollToSection("reviews") : undefined}
                      className={`p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-purple-400/20 hover:border-purple-400/50 transition-colors ${
                        stat.value === "100+" ? "cursor-pointer" : ""
                      }`}
                    >
                      <div
                        className={`font-display text-4xl sm:text-5xl font-black tabular-nums leading-none ${
                          stat.highlight
                            ? "bg-gradient-to-r from-[#e9d5ff] via-[#c084fc] to-[#a855f7] bg-clip-text text-transparent"
                            : "text-white"
                        }`}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-purple-100/85 mt-1.5">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Client Brand Roster Marquee */}
                <div className="flex items-center gap-4 overflow-x-clip">
                  <span className="font-hand text-xl sm:text-2xl text-[#e9d5ff] font-bold shrink-0 whitespace-nowrap">
                    Trusted by:
                  </span>
                  <div className="overflow-x-clip flex-1">
                    <div className="animate-marquee flex items-center gap-8 font-display text-xl sm:text-2xl font-black uppercase tracking-wide text-white">
                      {[...Array(2)].map((_, loopIdx) => (
                        <React.Fragment key={loopIdx}>
                          <span>Henrietta Said</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>CRAV Burgers</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>Pretty Patty Genève</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>Primland Residences</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>Tòpas Tapas &amp; Bar</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>Brar&apos;s Foods</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>Mr.Day Italy</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>Partake Foods</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>Toynk</span>
                          <span className="text-[#c084fc]">·</span>
                          <span>DesiCart UK</span>
                          <span className="text-[#c084fc]">·</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 3. SERVICES (Pick What Fits Right Now)                   */}
          {/* ======================================================== */}
          <section
            id="services"
            className="py-10 sm:py-24 bg-[#0D071E] scroll-mt-20 overflow-x-clip"
          >
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 text-left space-y-6 sm:space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6"
              >
                <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
                  <span className="font-hand text-lg sm:text-2xl font-bold px-3 sm:px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
                    pick what fits right now
                  </span>
                  <h2 className="font-display text-[38px] sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white text-balance">
                    How I Can Help
                  </h2>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <p className="text-xs sm:text-base text-zinc-300 max-w-md leading-relaxed">
                    Focused engineering and design sprints built to make your digital presence faster, sharper, and easier to convert on.
                  </p>

                  {/* Mobile Scroll Arrows for Services Peek Carousel */}
                  <div className="flex md:hidden items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => scrollHelpBy("left")}
                      disabled={!canScrollHelpLeft}
                      aria-label="Scroll services left"
                      className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        canScrollHelpLeft
                          ? "bg-white text-[#120a22] border-white shadow-lg"
                          : "bg-transparent text-zinc-500 border-purple-500/30 cursor-not-allowed opacity-60"
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollHelpBy("right")}
                      disabled={!canScrollHelpRight}
                      aria-label="Scroll services right"
                      className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        canScrollHelpRight
                          ? "bg-[#8750f7] text-white border-[#a855f7] shadow-[0_6px_20px_rgba(135,80,247,0.45)]"
                          : "bg-transparent text-zinc-500 border-purple-500/30 cursor-not-allowed opacity-60"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Desktop & Tablet 3x2 Grid */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {servicesList.map((srv, idx) => {
                  const IconComp = srv.icon;
                  return (
                    <motion.div
                      key={srv.num}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.38, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      className="bg-[#120A21] border border-purple-800/45 hover:border-purple-400/70 rounded-3xl p-6 sm:p-8 text-left flex flex-col justify-between gap-7 transition-[transform,border-color] duration-200 hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_18px_40px_rgba(135,80,247,0.18)] group"
                    >
                      <div className="space-y-5">
                        {/* Reference Top Row: Square Solid Purple Icon + Slanted Handwritten Tag */}
                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                          <div className="w-12 h-12 rounded-2xl bg-[#6d28d9] flex items-center justify-center text-white shadow-[0_6px_18px_rgba(109,40,217,0.45)] shrink-0 group-hover:scale-105 transition-transform">
                            <IconComp className="w-6 h-6" />
                          </div>
                          <span className="font-hand text-sm sm:text-lg font-bold px-2.5 sm:px-3 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] shadow-sm inline-block -rotate-2 group-hover:rotate-1 transition-transform duration-200">
                            {srv.note}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug group-hover:text-purple-200 transition-colors">
                            {srv.title}
                          </h3>
                          <p className="text-sm text-zinc-300 leading-relaxed">
                            {srv.desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-1">
                        <button
                          onClick={() =>
                            srv.num === "01."
                              ? navigateToPage("health-checker")
                              : openHireWithService(srv.title)
                          }
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-purple-500/45 hover:border-white hover:bg-[#6d28d9] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{srv.ctaLabel}</span>
                          <ArrowUpRight className="w-4 h-4 text-[#c084fc] group-hover:text-white transition-colors" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Peek Horizontal Slider (1 Full Card + Half 2nd Card Peeking, Compact Description + Arrow Controls) */}
            <div
              ref={helpTrackRef}
              onScroll={updateHelpScrollState}
              className="md:hidden mt-5 flex items-stretch gap-3 overflow-x-auto no-scrollbar snap-x snap-proximity [touch-action:pan-x_pan-y] px-4 pb-2"
            >
              {servicesList.map((srv) => {
                const IconComp = srv.icon;
                return (
                  <div
                    key={srv.num}
                    className="w-[62vw] min-w-[228px] max-w-[268px] shrink-0 snap-start bg-[#120A21] border border-purple-800/45 rounded-2xl p-4 text-left flex flex-col justify-between gap-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-9 h-9 rounded-xl bg-[#6d28d9] flex items-center justify-center text-white shrink-0">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <span className="font-hand text-sm font-bold px-2 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] -rotate-2 inline-block truncate max-w-[140px]">
                          {srv.note}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-[15px] font-bold tracking-tight text-white leading-snug">
                          {srv.title}
                        </h3>
                        <p className="text-[11px] text-zinc-300/85 leading-snug line-clamp-1">
                          {srv.desc}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        srv.num === "01."
                          ? navigateToPage("health-checker")
                          : openHireWithService(srv.title)
                      }
                      className="inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-full border border-purple-500/45 bg-purple-950/40 active:bg-[#6d28d9] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{srv.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#c084fc]" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 4. WEBSITES PORTFOLIO (#0D071E)                          */}
          {/* ======================================================== */}
          <div
            id="works"
            className="bg-[#0D071E] overflow-x-clip scroll-mt-20"
          >
            <div id="web-portfolio">
              <WebsitePortfolio
                isHomePage={true}
                onShowMore={() => navigateToPage("websites")}
              />
            </div>
          </div>

          {/* ======================================================== */}
          {/* 5. GRAPHIC DESIGN PORTFOLIO (#0D071E)                    */}
          {/* ======================================================== */}
          <div
            id="graphics-portfolio"
            className="mt-8 sm:mt-12 mx-2 sm:mx-4 lg:mx-6 bg-[#0D071E] border border-purple-800/40 rounded-[2rem] sm:rounded-[3rem] scroll-mt-20"
          >
            <GraphicsPortfolio
              isHomePage={true}
              onShowMore={() => navigateToPage("graphics")}
            />
          </div>

          {/* ======================================================== */}
          {/* 5A. MOBILE & APP DEVELOPMENT PORTFOLIO (#0D071E)         */}
          {/* ======================================================== */}
          <div
            id="app-portfolio"
            className="mt-8 sm:mt-12 mx-2 sm:mx-4 lg:mx-6 bg-[#0D071E] border border-purple-800/40 rounded-[2rem] sm:rounded-[3rem] scroll-mt-20"
          >
            <AppPortfolio
              isHomePage={true}
              onShowMore={() => navigateToPage("apps")}
              onRequestBuild={openHireWithService}
            />
          </div>

          {/* ======================================================== */}
          {/* 5B. WAYS TO WORK WITH ME ("HOW I CAN HELP" CAROUSEL)     */}
          {/* ======================================================== */}
          <section
            id="ways-to-work"
            className="py-12 sm:py-24 bg-[#0D071E] scroll-mt-20 overflow-x-clip"
          >
            {/* Header Row with Title + Subtitle + Left/Right Slider Controls */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 text-left space-y-4 sm:space-y-6"
            >
              <span className="font-hand text-lg sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
                ways to work with me
              </span>

              <h2 className="font-display text-[42px] sm:text-7xl lg:text-[82px] font-black uppercase tracking-tight leading-[0.92] text-white text-balance">
                How I Can Help
              </h2>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-5 pt-1">
                <p className="text-xs sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                  Six ways in, from a one-off audit to a site I build and run for you. Every one of them is custom, and every one gets me. Not a team you never meet, not a chatbot.
                </p>

                <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-end">
                  <button
                    type="button"
                    onClick={() => scrollServicesBy("left")}
                    disabled={!canScrollServicesLeft}
                    aria-label="Scroll ways to work left"
                    className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      canScrollServicesLeft
                        ? "bg-white text-[#120a22] border-white hover:bg-[#e9d5ff] shadow-lg"
                        : "bg-transparent text-zinc-500 border-purple-500/30 cursor-not-allowed opacity-60"
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollServicesBy("right")}
                    disabled={!canScrollServicesRight}
                    aria-label="Scroll ways to work right"
                    className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      canScrollServicesRight
                        ? "bg-[#8750f7] hover:bg-purple-500 text-white border-[#a855f7] shadow-[0_8px_24px_rgba(135,80,247,0.45)]"
                        : "bg-transparent text-zinc-500 border-purple-500/30 cursor-not-allowed opacity-60"
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Horizontal Sliding Track (Shows ~3.4 cards on Desktop with Right Bleed, Swipe on Mobile) */}
            <div
              ref={servicesTrackRef}
              onScroll={updateServicesScrollState}
              className="mt-10 sm:mt-12 flex items-stretch gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-proximity [touch-action:pan-x_pan-y] px-4 sm:px-6 lg:pl-[max(2.5rem,calc((100vw-92.5rem)/2+2.5rem))] lg:pr-10 pb-4"
            >
              {waysToWorkList.map((srv) => {
                const handleCardAction = () => {
                  if (srv.actionType === "websites") {
                    navigateToPage("websites");
                  } else if (srv.actionType === "graphics") {
                    navigateToPage("graphics");
                  } else if (srv.actionType === "health_checker") {
                    navigateToPage("health-checker");
                  } else {
                    openHireWithService(srv.title);
                  }
                };

                return (
                  <div
                    key={srv.id}
                    className="w-[82vw] sm:w-[345px] lg:w-[375px] shrink-0 snap-start bg-[#120A21] border border-purple-800/45 hover:border-purple-400/75 rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-6 transition-all duration-300 shadow-[0_14px_38px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_48px_rgba(135,80,247,0.2)] group"
                  >
                    <div className="space-y-5">
                      {/* Custom Card Preview Visual Box */}
                      <div className="h-[195px] sm:h-[210px] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#6d28d9] via-[#5b21b6] to-[#3b0764] border border-purple-400/25 relative flex items-center justify-center p-4 select-none">
                        {srv.id === "health-check" && (
                          <div className="w-full space-y-2 flex flex-col items-center">
                            {[
                              { text: "Slow on mobile", shift: "-translate-x-5 -rotate-1" },
                              { text: "Enquiry form not sending", shift: "translate-x-4 rotate-1" },
                              { text: "Page titles missing", shift: "-translate-x-3 -rotate-1" },
                              { text: "Images far too heavy", shift: "translate-x-5 rotate-1" }
                            ].map((alert, i) => (
                              <motion.div
                                key={alert.text}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30, scale: 0.9 }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{
                                  type: "spring",
                                  stiffness: 240,
                                  damping: 20,
                                  delay: 0.08 + i * 0.09
                                }}
                                className="will-change-transform"
                              >
                                <div
                                  className={`px-3 py-1.5 rounded-lg bg-[#0d071d]/90 border border-white/15 shadow-lg flex items-center gap-2 text-[11px] font-semibold text-white whitespace-nowrap transition-transform duration-300 group-hover:scale-[1.03] ${alert.shift}`}
                                >
                                  <span className="w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0">
                                    <X className="w-2.5 h-2.5 stroke-[3]" />
                                  </span>
                                  <span>{alert.text}</span>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        )}

                        {srv.id === "custom-design" && (
                          <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.94 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="w-[90%] h-[92%] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col border border-white/30 transition-transform duration-300 group-hover:-translate-y-1 will-change-transform"
                          >
                            <div className="px-2.5 py-1.5 bg-zinc-100 border-b border-zinc-200 flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                {["#ff6b6b", "#ffd93d", "#6bcb77"].map((dotColor, dIdx) => (
                                  <motion.span
                                    key={dotColor}
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true, amount: "some" }}
                                    transition={{ duration: 0.25, delay: 0.14 + dIdx * 0.06 }}
                                    className="w-1.5 h-1.5 rounded-full inline-block"
                                    style={{ backgroundColor: dotColor }}
                                  />
                                ))}
                              </div>
                              <motion.div
                                initial={{ scaleX: 0, opacity: 0 }}
                                whileInView={{ scaleX: 1, opacity: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.35, delay: 0.2 }}
                                style={{ originX: 0.5 }}
                                className="w-16 h-1.5 rounded-full bg-zinc-300"
                              />
                            </div>
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.38, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                              className="m-2 rounded-lg bg-[#2e1065] p-2.5 space-y-1.5"
                            >
                              <motion.div
                                initial={{ scaleX: 0, opacity: 0 }}
                                whileInView={{ scaleX: 1, opacity: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.32, delay: 0.26 }}
                                style={{ originX: 0 }}
                                className="w-14 h-1.5 rounded-full bg-purple-300/75"
                              />
                              <motion.div
                                initial={{ scaleX: 0, opacity: 0 }}
                                whileInView={{ scaleX: 1, opacity: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.36, delay: 0.32 }}
                                style={{ originX: 0 }}
                                className="w-24 h-2.5 rounded bg-white"
                              />
                              <motion.div
                                initial={{ scale: 0.7, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.28, delay: 0.38 }}
                                style={{ originX: 0 }}
                                className="w-10 h-2.5 rounded-full bg-[#8750f7]"
                              />
                            </motion.div>
                            <div className="px-2 pb-2 grid grid-cols-2 gap-1.5 flex-1">
                              <motion.div
                                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.34, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                                className="rounded-md bg-purple-100/80 border border-purple-200 p-1.5 space-y-1"
                              >
                                <div className="w-6 h-6 rounded bg-[#6d28d9]/20" />
                                <div className="w-12 h-1.5 rounded bg-purple-900/30" />
                              </motion.div>
                              <motion.div
                                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.34, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                                className="rounded-md bg-purple-50 border border-purple-200 p-1.5 space-y-1"
                              >
                                <div className="w-6 h-6 rounded bg-[#8750f7]/25" />
                                <div className="w-10 h-1.5 rounded bg-purple-900/25" />
                              </motion.div>
                            </div>
                          </motion.div>
                        )}

                        {srv.id === "managed-website" && (
                          <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.94 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-[82%] bg-white text-[#120a22] rounded-xl shadow-2xl p-2.5 border border-white/25 transition-transform duration-300 group-hover:-translate-y-1 will-change-transform"
                          >
                            <motion.div
                              initial={{ opacity: 0, y: -8 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.32, delay: 0.14 }}
                              className="bg-[#6d28d9] text-white text-[9px] font-mono font-bold uppercase tracking-widest py-1 rounded-md text-center mb-2"
                            >
                              THIS MONTH
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.3, delay: 0.2 }}
                              className="grid grid-cols-7 gap-1 text-[8px] font-mono font-bold text-zinc-400 text-center mb-1"
                            >
                              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                                <span key={i}>{d}</span>
                              ))}
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.35, delay: 0.24 }}
                              className="grid grid-cols-7 gap-1 text-[9px] font-mono font-semibold text-zinc-700 text-center"
                            >
                              {Array.from({ length: 21 }, (_, idx) => {
                                const day = idx + 1;
                                const isActiveDay = day === 14;
                                return isActiveDay ? (
                                  <motion.span
                                    key={day}
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true, amount: "some" }}
                                    transition={{
                                      type: "spring",
                                      stiffness: 320,
                                      damping: 16,
                                      delay: 0.34
                                    }}
                                    className="py-0.5 rounded-full bg-[#8750f7] text-white font-bold shadow"
                                  >
                                    {day}
                                  </motion.span>
                                ) : (
                                  <span key={day} className="py-0.5 rounded-full text-zinc-700">
                                    {day}
                                  </span>
                                );
                              })}
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.9 }}
                              whileInView={{ opacity: 1, y: 0, scale: 1 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.4 }}
                              className="mt-2 flex items-center justify-center"
                            >
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ede9fe] text-[#5b21b6] text-[10px] font-bold">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span>All sorted</span>
                              </span>
                            </motion.div>
                          </motion.div>
                        )}

                        {srv.id === "seo-growth" && (
                          <div className="w-[90%] space-y-1.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                            <motion.div
                              initial={{ opacity: 0, y: -14, scale: 0.95 }}
                              whileInView={{ opacity: 1, y: 0, scale: 1 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                              className="bg-white text-[#120a22] rounded-full px-3 py-1.5 flex items-center gap-2 text-[11px] font-semibold shadow-md"
                            >
                              <Search className="w-3 h-3 text-[#6d28d9] shrink-0" />
                              <span className="truncate">best brand web studio</span>
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0, y: 16, scale: 0.93 }}
                              whileInView={{ opacity: 1, y: 0, scale: 1 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ type: "spring", stiffness: 250, damping: 20, delay: 0.16 }}
                              className="bg-[#0d071d] border border-[#c084fc] rounded-xl px-3 py-2 shadow-lg flex items-center justify-between gap-2"
                            >
                              <div className="space-y-0.5 text-left">
                                <div className="text-[11px] font-bold text-white">Your business</div>
                                <div className="w-24 h-1 rounded-full bg-purple-400/50" />
                              </div>
                              <motion.span
                                initial={{ scale: 0.5, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.3 }}
                                className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[9px] font-bold"
                              >
                                #1 ↑
                              </motion.span>
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0, y: 12 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.34, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                              className="bg-white/10 border border-white/15 rounded-lg px-3 py-1.5 text-left text-[10px] text-purple-100/75"
                            >
                              A listings site
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0, y: 12 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.34, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                              className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-left text-[10px] text-purple-200/55"
                            >
                              The competitor down the road
                            </motion.div>
                          </div>
                        )}

                        {srv.id === "branding-copy" && (
                          <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.94 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="w-[86%] bg-white text-[#120a22] rounded-xl shadow-2xl p-3.5 space-y-3 border border-white/25 text-left transition-transform duration-300 group-hover:-translate-y-1 will-change-transform"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <motion.span
                                  initial={{ scale: 0, opacity: 0 }}
                                  whileInView={{ scale: 1, opacity: 1 }}
                                  viewport={{ once: true, amount: "some" }}
                                  transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.14 }}
                                  className="w-5 h-5 rounded-full bg-[#6d28d9] inline-block"
                                />
                                <motion.span
                                  initial={{ scaleY: 0, opacity: 0 }}
                                  whileInView={{ scaleY: 1, opacity: 1 }}
                                  viewport={{ once: true, amount: "some" }}
                                  transition={{ duration: 0.28, delay: 0.2 }}
                                  className="w-3 h-5 rounded-sm bg-[#120a22] inline-block"
                                />
                              </div>
                              <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.3, delay: 0.22 }}
                                className="font-mono text-[8px] font-bold uppercase tracking-widest text-zinc-400"
                              >
                                BRAND KIT
                              </motion.span>
                            </div>
                            <div>
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.34, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                className="font-display text-2xl font-black uppercase tracking-tight leading-none text-[#120a22]"
                              >
                                YOUR BRAND.
                              </motion.div>
                              <div className="mt-1.5 space-y-1">
                                <motion.div
                                  initial={{ scaleX: 0, opacity: 0 }}
                                  whileInView={{ scaleX: 1, opacity: 1 }}
                                  viewport={{ once: true, amount: "some" }}
                                  transition={{ duration: 0.32, delay: 0.28 }}
                                  style={{ originX: 0 }}
                                  className="w-4/5 h-1.5 rounded-full bg-zinc-200"
                                />
                                <motion.div
                                  initial={{ scaleX: 0, opacity: 0 }}
                                  whileInView={{ scaleX: 1, opacity: 1 }}
                                  viewport={{ once: true, amount: "some" }}
                                  transition={{ duration: 0.32, delay: 0.33 }}
                                  style={{ originX: 0 }}
                                  className="w-3/5 h-1.5 rounded-full bg-zinc-200"
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-4 gap-1.5 pt-1">
                              {["#120a22", "#5b21b6", "#8750f7", "#e9d5ff"].map((swatch, swIdx) => (
                                <motion.span
                                  key={swatch}
                                  initial={{ opacity: 0, y: 10, scale: 0.85 }}
                                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                  viewport={{ once: true, amount: "some" }}
                                  transition={{
                                    duration: 0.3,
                                    delay: 0.34 + swIdx * 0.05,
                                    ease: [0.22, 1, 0.36, 1]
                                  }}
                                  className="h-6 rounded-md block"
                                  style={{ backgroundColor: swatch }}
                                />
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {srv.id === "white-label" && (
                          <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.94 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="w-[90%] h-[90%] bg-[#0d071d] border border-purple-300/35 rounded-xl overflow-hidden shadow-2xl flex flex-col text-left transition-transform duration-300 group-hover:-translate-y-1 will-change-transform"
                          >
                            <motion.div
                              initial={{ opacity: 0, y: -6 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.3, delay: 0.14 }}
                              className="px-3 py-1.5 bg-[#180e2f] border-b border-purple-500/30 flex items-center justify-between"
                            >
                              <span className="font-mono text-[9px] font-bold tracking-widest text-[#e9d5ff]">
                                HOMEPAGE / DESKTOP
                              </span>
                              <span className="font-mono text-[8px] text-purple-300/75">1440px</span>
                            </motion.div>
                            <div className="p-2.5 flex-1 grid grid-cols-12 gap-2">
                              <motion.div
                                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.36, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                className="col-span-7 rounded-lg bg-[#6d28d9]/35 border border-purple-400/40 p-2 flex flex-col justify-between"
                              >
                                <div className="space-y-1">
                                  <div className="w-10 h-1 rounded bg-[#e9d5ff]" />
                                  <div className="w-16 h-2 rounded bg-white" />
                                </div>
                                <div className="w-12 h-2 rounded-full bg-[#8750f7]" />
                              </motion.div>
                              <div className="col-span-5 flex flex-col gap-1.5">
                                <motion.div
                                  initial={{ opacity: 0, x: 10 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  viewport={{ once: true, amount: "some" }}
                                  transition={{ duration: 0.32, delay: 0.28 }}
                                  className="flex-1 rounded-lg bg-white/10 border border-white/15"
                                />
                                <motion.div
                                  initial={{ opacity: 0, x: 10 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  viewport={{ once: true, amount: "some" }}
                                  transition={{ duration: 0.32, delay: 0.36 }}
                                  className="flex-1 rounded-lg bg-white/5 border border-white/10"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-2 text-left px-1">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug group-hover:text-[#e9d5ff] transition-colors">
                          {srv.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed min-h-[60px]">
                          {srv.desc}
                        </p>
                      </div>
                    </div>

                    <div className="pt-1 px-1 text-left">
                      <button
                        type="button"
                        onClick={handleCardAction}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-purple-400/45 hover:border-white hover:bg-white hover:text-[#120a22] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
                      >
                        <span>{srv.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 6. ABOUT, EXPERIENCE, EDUCATION & CORE STACK (#120A21)   */}
          {/* ======================================================== */}
          <section
            id="resume"
            className="mt-8 sm:mt-12 mx-2 sm:mx-4 lg:mx-6 bg-[#120A21] border border-purple-800/45 text-white rounded-[2rem] sm:rounded-[3rem] py-12 sm:py-20 lg:py-24 scroll-mt-20 relative overflow-x-clip"
          >
            <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-10 text-left relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
                {/* Left Scrolling Column: Experience, Education, Tech Stack */}
                <div className="lg:col-span-7 space-y-10 sm:space-y-12 min-w-0">
                  <div className="space-y-3">
                    <span className="font-hand text-lg sm:text-2xl font-bold px-3 sm:px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
                      the track record
                    </span>
                    <h2 className="font-display text-[36px] sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] text-white text-balance">
                      Experience &amp; Education
                    </h2>
                  </div>

                  {/* Creative Gradient Timeline: Work History */}
                  <div className="space-y-4 sm:space-y-5">
                    <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-purple-200 font-bold">
                      Work History (2019 – 2026)
                    </h3>
                    <div className="relative pl-5 sm:pl-8 space-y-3.5 sm:space-y-4">
                      {/* Vertical Glowing Timeline Spine */}
                      <div
                        aria-hidden="true"
                        className="absolute left-1.5 sm:left-2.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#e9d5ff] via-[#a855f7] to-purple-900/20 rounded-full"
                      />

                      {experiences.map((exp, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ duration: 0.34, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                          className="relative group"
                        >
                          {/* Glowing Timeline Node */}
                          <span
                            aria-hidden="true"
                            className="absolute -left-[20px] sm:-left-[27px] top-5 sm:top-6 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#120A21] border-2 border-[#c084fc] group-hover:bg-[#c084fc] group-hover:scale-125 shadow-[0_0_12px_rgba(192,132,252,0.75)] transition-all"
                          />

                          <div className="bg-[#0D071E] border border-purple-700/40 hover:border-purple-400/70 rounded-2xl p-4 sm:p-6 transition-all duration-300 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3">
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-white leading-snug">
                                <Briefcase className="w-4 h-4 text-[#c084fc] shrink-0 mt-0.5" />
                                <span>{exp.role}</span>
                              </div>
                              <div className="text-[11px] sm:text-xs font-semibold text-[#e9d5ff] uppercase tracking-wider">
                                {exp.company}
                              </div>
                              <p className="text-xs sm:text-sm text-zinc-200/90 leading-relaxed max-w-xl pt-1">
                                {exp.desc}
                              </p>
                            </div>
                            <span className="font-mono text-[11px] sm:text-xs text-white font-semibold whitespace-nowrap tabular-nums px-2.5 sm:px-3 py-1 rounded-full bg-purple-950/70 border border-purple-400/30 self-start shrink-0">
                              {exp.period}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Education List */}
                  <div className="space-y-4">
                    <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-purple-200 font-bold">
                      Academic Background
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-[#0D071E] border border-purple-700/40 hover:border-purple-400/70 rounded-2xl overflow-hidden transition-colors"
                      >
                        <div className="h-1 w-full bg-gradient-to-r from-[#8750f7] via-[#c084fc] to-[#5b21b6]" />
                        <div className="p-4 sm:p-5 space-y-2">
                          <div className="flex items-center justify-between text-xs font-mono text-[#e9d5ff]">
                            <span>2019 – 2023</span>
                            <GraduationCap className="w-4 h-4" />
                          </div>
                          <h4 className="font-display text-xl sm:text-2xl font-black uppercase text-white leading-tight">
                            University of Karachi
                          </h4>
                          <p className="text-xs font-semibold text-purple-200">
                            Bachelors of Computer Science (BSCS)
                          </p>
                          <p className="text-xs text-zinc-300 leading-relaxed">
                            Software engineering, algorithms, relational databases, and web architecture.
                          </p>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.35, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-[#0D071E] border border-purple-700/40 hover:border-purple-400/70 rounded-2xl overflow-hidden transition-colors"
                      >
                        <div className="h-1 w-full bg-gradient-to-r from-[#c084fc] via-[#8750f7] to-[#5b21b6]" />
                        <div className="p-4 sm:p-5 space-y-2">
                          <div className="flex items-center justify-between text-xs font-mono text-[#e9d5ff]">
                            <span>2018 – 2022</span>
                            <GraduationCap className="w-4 h-4" />
                          </div>
                          <h4 className="font-display text-xl sm:text-2xl font-black uppercase text-white leading-tight">
                            Aptech Computer Education
                          </h4>
                          <p className="text-xs font-semibold text-purple-200">
                            ADSE Software Engineering Diploma
                          </p>
                          <p className="text-xs text-zinc-300 leading-relaxed">
                            Full-stack application engineering, CMS architecture, and UI design tooling.
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Filterable Core Stack */}
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-purple-200 font-bold">
                        Core Tech Stack
                      </h3>
                      <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 bg-[#0D071E] p-1 rounded-full border border-purple-700/40 w-full sm:w-auto">
                        {[
                          { id: "all" as const, label: "All Stack" },
                          { id: "dev" as const, label: "Engineering" },
                          { id: "design" as const, label: "Design" }
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setActiveSkillCategory(tab.id)}
                            className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer text-center whitespace-nowrap ${
                              activeSkillCategory === tab.id
                                ? "bg-gradient-to-r from-[#8750f7] to-purple-600 text-white"
                                : "text-zinc-300 hover:text-white"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                      {stackItems
                        .filter((s) => activeSkillCategory === "all" || s.category === activeSkillCategory)
                        .map((skill) => (
                          <div
                            key={skill.id}
                            className="bg-[#0D071E] border border-purple-700/40 rounded-xl p-3.5 sm:p-4 space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-white">
                              <span>{skill.name}</span>
                              <span className="font-mono text-xs text-[#e9d5ff] tabular-nums shrink-0">{skill.percent}%</span>
                            </div>
                            <div className="w-full h-2 bg-purple-950/90 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.percent}%` }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.55, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-[#8750f7] via-[#a855f7] to-[#e9d5ff] rounded-full"
                              />
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Right Sticky Bio Card (Sticks smoothly while left column scrolls, then moves with section) */}
                <div className="lg:col-span-5 min-w-0">
                  <div className="lg:sticky lg:top-24">
                    <div className="bg-[#0D071E] text-white rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6 border border-purple-700/45 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#07030e] border border-purple-400/40 shrink-0">
                          <img
                            src="/shakeeb-avatar.webp"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/shakeeb_profile.jpg";
                            }}
                            alt="Shakeeb Ahmed Khan"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="font-hand text-xl sm:text-2xl text-[#e9d5ff] font-bold block leading-none">
                            Founder &amp; Lead Dev
                          </span>
                          <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white leading-tight mt-1">
                            Shakeeb Ahmed Khan
                          </h3>
                          <span className="text-[11px] sm:text-xs font-medium text-purple-200/85 block mt-0.5">
                            BSCS · WordPress, Shopify, AI &amp; Brand Design
                          </span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                        Over the past 7+ years I&apos;ve partnered with founders, restaurants, B2B wholesalers, and creative agencies across the US, Switzerland, the UK, and Canada — shipping 150+ projects that pair memorable design with dependable speed.
                      </p>

                      <div className="space-y-2.5 pt-3 border-t border-purple-500/25 text-xs font-medium text-zinc-200">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <MapPin className="w-4 h-4 text-[#c084fc] shrink-0" />
                          <span>Karachi, Pakistan (Serving Clients Globally)</span>
                        </div>
                        <a
                          href="mailto:shakeebkhanstudio@gmail.com"
                          className="flex items-center gap-2.5 hover:text-[#e9d5ff] transition-colors min-w-0 break-all"
                        >
                          <Mail className="w-4 h-4 text-[#c084fc] shrink-0" />
                          <span>shakeebkhanstudio@gmail.com</span>
                        </a>
                        <a
                          href="tel:+923363445281"
                          className="flex items-center gap-2.5 hover:text-[#e9d5ff] transition-colors min-w-0"
                        >
                          <Phone className="w-4 h-4 text-[#c084fc] shrink-0" />
                          <span>+92 336 3445281</span>
                        </a>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-1">
                        <button
                          onClick={() => openHireWithService("WordPress & WooCommerce Build")}
                          className="flex-1 min-h-[44px] py-3 px-5 bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Hire Shakeeb
                        </button>
                        <a
                          href="/Shakeeb-Ahmed-Khan-CV.pdf"
                          download="Shakeeb-Ahmed-Khan-CV.pdf"
                          onClick={handleDownloadCv}
                          className="min-h-[44px] py-3 px-5 bg-white/5 hover:bg-purple-900/50 border border-purple-400/35 text-purple-100 text-xs font-bold rounded-full inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Resume PDF</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 7. VERIFIED LINKEDIN CLIENT REVIEWS (75+ ENDORSEMENTS)   */}
          {/* ======================================================== */}
          <LinkedInReviews />

          {/* ======================================================== */}
          {/* 8. FAQ ACCORDION (#0D071E)                               */}
          {/* ======================================================== */}
          <section
            id="faq"
            className="mt-8 sm:mt-12 mx-2 sm:mx-4 lg:mx-6 bg-[#0D071E] border border-purple-800/40 rounded-[2rem] sm:rounded-[3rem] py-16 sm:py-24 scroll-mt-20"
          >
            <div className="max-w-4xl mx-auto px-5 sm:px-8 text-left space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <span className="font-hand text-xl sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
                  straight answers
                </span>
                <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.95] text-white">
                  Good Questions, Straight Answers
                </h2>
              </motion.div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-[#120A21] border border-purple-800/45 rounded-2xl overflow-hidden"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full px-5 sm:px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-[#1a1030] transition-colors cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-white">
                          {faq.q}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#180e2f] border border-purple-700/40 text-purple-200 flex items-center justify-center shrink-0">
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="px-6 pb-6 pt-2 text-sm text-zinc-300 leading-relaxed border-t border-purple-900/40">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 9. POST-FAQ ACTION BAR BANNER (Visual Triad Showcase)    */}
          {/* ======================================================== */}
          <section
            className="mt-8 sm:mt-12 mx-2 sm:mx-4 lg:mx-6"
          >
            <div className="bg-experience-gradient border border-purple-500/35 rounded-[2rem] sm:rounded-[3rem] px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 lg:pt-16 pb-0 overflow-hidden shadow-[0_24px_60px_rgba(91,33,182,0.28)] relative">
              <div className="max-w-[1480px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end text-left">
                {/* Left Column: Hook Tag + Display Headline + Dual CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-6 space-y-4 sm:space-y-5 pb-2 lg:pb-14"
                >
                  <span className="font-hand text-lg sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
                    last thing, promise
                  </span>

                  <h2 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-black uppercase tracking-tight leading-[0.9] text-balance">
                    <span className="text-[#d8b4fe] block">Ready for a website that</span>
                    <span className="text-white block">keeps getting better?</span>
                  </h2>

                  <p className="text-sm sm:text-base text-purple-100/90 max-w-lg leading-relaxed">
                    One developer &amp; designer on every call, page and fix, with 150+ sites and 7+ years behind me. No pitch, no account manager, just straight answers.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openHireWithService("Full Website & Brand Build")}
                      className="px-6 sm:px-7 py-3 sm:py-3.5 bg-white hover:bg-[#e9d5ff] text-[#120a22] text-xs sm:text-sm font-bold rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shadow-xl"
                    >
                      <span>Book a free call</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateToPage("websites")}
                      className="px-6 sm:px-7 py-3 sm:py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs sm:text-sm font-semibold rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>See my work</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>

                {/* Right Column: Three Staggered Website Screen Mockups Flush at Bottom */}
                <div className="lg:col-span-6 grid grid-cols-3 gap-2.5 sm:gap-4 items-end pt-2 lg:pt-0">
                  <button
                    type="button"
                    onClick={() => navigateToPage("websites")}
                    className="group relative h-[155px] xs:h-[185px] sm:h-[250px] lg:h-[275px] rounded-t-xl sm:rounded-t-2xl overflow-hidden border border-b-0 border-white/20 bg-[#0d071d] shadow-[0_-12px_36px_rgba(7,3,14,0.55)] cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
                    aria-label="Inspect Dropship SaaS product intelligence website build"
                  >
                    <img
                      src="/websites-fast/dropship-io.webp"
                      alt="Dropship SaaS Product Intelligence Platform"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToPage("websites")}
                    className="group relative h-[210px] xs:h-[245px] sm:h-[335px] lg:h-[370px] rounded-t-xl sm:rounded-t-2xl overflow-hidden border border-b-0 border-white/30 bg-[#0d071d] shadow-[0_-16px_45px_rgba(7,3,14,0.65)] cursor-pointer transition-transform duration-300 hover:-translate-y-2"
                    aria-label="Inspect WatchGuys luxury watch e-commerce build"
                  >
                    <img
                      src="/websites-fast/watchguys.webp"
                      alt="WatchGuys Luxury Horology E-Commerce"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToPage("websites")}
                    className="group relative h-[180px] xs:h-[215px] sm:h-[295px] lg:h-[325px] rounded-t-xl sm:rounded-t-2xl overflow-hidden border border-b-0 border-white/25 bg-white shadow-[0_-14px_40px_rgba(7,3,14,0.6)] cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
                    aria-label="Inspect Adora beauty store build"
                  >
                    <img
                      src="/websites-fast/adora-skincare.webp"
                      alt="Adora Organic Beauty Storefront"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ======================================================== */}
      {/* DEDICATED PAGE: WEBSITES PORTFOLIO                       */}
      {/* ======================================================== */}
      {currentPage === "websites" && (
        <main className="min-h-[85vh] overflow-x-clip">
          {/* Subpage Quick Navigation Strip (Replaces 'THE WORK' hero) */}
          <div className="bg-[#0D071E] pt-24 sm:pt-28 pb-2">
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => navigateToPage("home")}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#120a22]/85 hover:bg-[#180e2f] border border-purple-300/30 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
              >
                <span>← Back to Home</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => navigateToPage("apps")}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-600/40 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                >
                  <span>App Development (22+)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => navigateToPage("graphics")}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shadow-lg"
                >
                  <span>Graphic Design (78+)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <WebsitePortfolio isHomePage={false} />

          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="mt-16 pt-10 border-t border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => navigateToPage("home")}
                className="px-6 py-3 rounded-full bg-[#120a22] border border-purple-800/50 text-white text-xs font-bold cursor-pointer"
              >
                ← Return to Home
              </button>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => navigateToPage("apps")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-700/50 text-white text-xs font-bold cursor-pointer"
                >
                  <span>Explore App Portfolio (22+ Apps)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigateToPage("graphics")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold cursor-pointer"
                >
                  <span>Explore Graphic Design (78+ Designs)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ======================================================== */}
      {/* DEDICATED PAGE: GRAPHICS PORTFOLIO                       */}
      {/* ======================================================== */}
      {currentPage === "graphics" && (
        <main className="min-h-[85vh] overflow-x-clip">
          {/* ======================================================== */}
          {/* GRAPHICS PORTFOLIO HERO (#2C1156 Architectural Grid)     */}
          {/* ======================================================== */}
          <section className="bg-work-hero-grid text-white pt-24 sm:pt-28 pb-16 sm:pb-24 relative overflow-x-clip border-b border-purple-400/20">
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
              {/* Subpage Quick Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => navigateToPage("home")}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#120a22]/75 hover:bg-[#180e2f] border border-purple-300/30 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                >
                  <span>← Back to Home</span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => navigateToPage("apps")}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#120a22]/75 hover:bg-[#180e2f] border border-purple-300/30 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <span>App Development (22+)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => navigateToPage("websites")}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shadow-lg"
                  >
                    <span>Websites Portfolio (27+)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Hero Grid Content */}
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 space-y-6"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#e9d5ff] block">
                    PORTFOLIO · BRANDING &amp; GRAPHIC DESIGN
                  </span>

                  <div className="inline-block relative">
                    <h1 className="font-display text-6xl sm:text-[108px] lg:text-[134px] font-black uppercase tracking-tight leading-[0.86] text-white">
                      THE WORK
                    </h1>
                    {/* Hand-drawn curved brushstroke underline */}
                    <svg
                      viewBox="0 0 360 22"
                      fill="none"
                      className="w-[58%] ml-auto mt-2 text-[#e9d5ff]"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 16C110 4 245 4 356 13"
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="text-base sm:text-lg text-purple-100/90 max-w-xl leading-relaxed">
                    Curated brand identity systems, custom digital illustrations, vector logomarks, 300 DPI retail packaging dielines, mobile UI kits, and campaign collateral — every piece crafted to stand out.
                  </p>
                </motion.div>

                {/* Right Column: Subtle Big Vector Arrow + Tilted White Proof Card */}
                <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end py-4">
                  <svg
                    viewBox="0 0 240 240"
                    fill="none"
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-6 right-0 w-64 h-64 text-white/[0.08] pointer-events-none select-none"
                  >
                    <path
                      d="M44 196L196 44M196 44H74M196 44V166"
                      stroke="currentColor"
                      strokeWidth="28"
                      strokeLinecap="square"
                    />
                  </svg>

                  <motion.div
                    initial={{ opacity: 0, y: 20, rotate: 6, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, rotate: 2, scale: 1 }}
                    whileHover={{ rotate: 0, y: -4 }}
                    transition={{ type: "spring", stiffness: 240, damping: 18 }}
                    className="relative z-10 w-full max-w-[330px] bg-white text-[#120a22] rounded-3xl p-7 sm:p-8 shadow-[0_28px_70px_rgba(7,3,14,0.55)]"
                  >
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-500 block">
                      DESIGNS &amp; BRANDS
                    </span>
                    <div className="font-display text-6xl sm:text-7xl font-black text-[#6d28d9] leading-none mt-2 tabular-nums">
                      100+
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 mt-3">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-purple-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono font-bold text-[#120a22]">
                      <span>78+ SPECIMENS</span>
                      <span aria-hidden="true" className="text-purple-400">·</span>
                      <span>300 DPI PRINT &amp; VECTOR</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          <GraphicsPortfolio isHomePage={false} />

          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="mt-16 pt-10 border-t border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => navigateToPage("home")}
                className="px-6 py-3 rounded-full bg-[#120a22] border border-purple-800/50 text-white text-xs font-bold cursor-pointer"
              >
                ← Return to Home
              </button>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => navigateToPage("apps")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-700/50 text-white text-xs font-bold cursor-pointer"
                >
                  <span>Explore App Portfolio (22+ Apps)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigateToPage("websites")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold cursor-pointer"
                >
                  <span>Explore Websites Portfolio (27+ Sites)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ======================================================== */}
      {/* DEDICATED PAGE: APP DEVELOPMENT PORTFOLIO                */}
      {/* ======================================================== */}
      {currentPage === "apps" && (
        <main className="min-h-[85vh] overflow-x-clip">
          {/* ======================================================== */}
          {/* APP PORTFOLIO HERO (#2C1156 Architectural Grid)          */}
          {/* ======================================================== */}
          <section className="bg-work-hero-grid text-white pt-24 sm:pt-28 pb-16 sm:pb-24 relative overflow-x-clip border-b border-purple-400/20">
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
              {/* Subpage Quick Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => navigateToPage("home")}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#120a22]/75 hover:bg-[#180e2f] border border-purple-300/30 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                >
                  <span>← Back to Home</span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => navigateToPage("websites")}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#120a22]/75 hover:bg-[#180e2f] border border-purple-300/30 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <span>Websites Portfolio (27+)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => navigateToPage("graphics")}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shadow-lg"
                  >
                    <span>Graphic Design (78+)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Hero Grid Content */}
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 space-y-6"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#e9d5ff] block">
                    PORTFOLIO · IOS, ANDROID &amp; CROSS-PLATFORM
                  </span>

                  <div className="inline-block relative">
                    <h1 className="font-display text-6xl sm:text-[108px] lg:text-[134px] font-black uppercase tracking-tight leading-[0.86] text-white">
                      APP WORK
                    </h1>
                    <svg
                      viewBox="0 0 360 22"
                      fill="none"
                      className="w-[58%] ml-auto mt-2 text-[#e9d5ff]"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 16C110 4 245 4 356 13"
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="text-base sm:text-lg text-purple-100/90 max-w-xl leading-relaxed">
                    End-to-end mobile products crafted with React Native, Flutter, SwiftUI, Kotlin, BLE hardware sync, and AI — built for 60fps gestures, offline speed, and App Store growth.
                  </p>
                </motion.div>

                {/* Right Column: Subtle Big Vector Arrow + Tilted White Proof Card */}
                <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end py-4">
                  <svg
                    viewBox="0 0 240 240"
                    fill="none"
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-6 right-0 w-64 h-64 text-white/[0.08] pointer-events-none select-none"
                  >
                    <path
                      d="M44 196L196 44M196 44H74M196 44V166"
                      stroke="currentColor"
                      strokeWidth="28"
                      strokeLinecap="square"
                    />
                  </svg>

                  <motion.div
                    initial={{ opacity: 0, y: 20, rotate: 6, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, rotate: 2, scale: 1 }}
                    whileHover={{ rotate: 0, y: -4 }}
                    transition={{ type: "spring", stiffness: 240, damping: 18 }}
                    className="relative z-10 w-full max-w-[330px] bg-white text-[#120a22] rounded-3xl p-7 sm:p-8 shadow-[0_28px_70px_rgba(7,3,14,0.55)]"
                  >
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-500 block">
                      PRODUCTION MOBILE BUILDS
                    </span>
                    <div className="font-display text-6xl sm:text-7xl font-black text-[#6d28d9] leading-none mt-2 tabular-nums">
                      22+
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 mt-3">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-purple-100 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono font-bold text-[#120a22]">
                      <span>APPS SHIPPED</span>
                      <span aria-hidden="true" className="text-purple-400">·</span>
                      <span>iOS &amp; ANDROID</span>
                      <span aria-hidden="true" className="text-purple-400">·</span>
                      <span>AI &amp; IOT</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          <AppPortfolio isHomePage={false} onRequestBuild={openHireWithService} />

          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="mt-16 pt-10 border-t border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => navigateToPage("home")}
                className="px-6 py-3 rounded-full bg-[#120a22] border border-purple-800/50 text-white text-xs font-bold cursor-pointer"
              >
                ← Return to Home
              </button>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => navigateToPage("websites")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-700/50 text-white text-xs font-bold cursor-pointer"
                >
                  <span>Explore Websites Portfolio (27+ Sites)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigateToPage("graphics")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold cursor-pointer"
                >
                  <span>Explore Graphic Design (78+ Designs)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ======================================================== */}
      {/* DEDICATED PAGE: WEBSITE HEALTH CHECKER                   */}
      {/* ======================================================== */}
      {currentPage === "health-checker" && (
        <main className="min-h-[85vh] overflow-x-clip">
          {/* Subpage Architectural Hero (#2C1156 Grid) */}
          <section className="bg-work-hero-grid text-white pt-24 sm:pt-28 pb-14 sm:pb-20 relative overflow-x-clip border-b border-purple-400/20">
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 space-y-8 sm:space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => navigateToPage("home")}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#120a22]/75 hover:bg-[#180e2f] border border-purple-300/30 text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
                >
                  <span>← Back to Home</span>
                </button>

                <button
                  onClick={() => navigateToPage("websites")}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shadow-lg"
                >
                  <span>Explore Websites Portfolio (15+)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-center text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-8 space-y-5"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#e9d5ff] block">
                    FREE LIVE DIAGNOSTIC · SPEED, SEO &amp; SECURITY
                  </span>

                  <div className="inline-block relative">
                    <h1 className="font-display text-5xl sm:text-[92px] lg:text-[114px] font-black uppercase tracking-tight leading-[0.88] text-white">
                      HEALTH CHECKER
                    </h1>
                    <svg
                      viewBox="0 0 360 22"
                      fill="none"
                      className="w-[58%] ml-auto mt-2 text-[#e9d5ff]"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 16C110 4 245 4 356 13"
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="text-sm sm:text-lg text-purple-100/90 max-w-2xl leading-relaxed">
                    Enter any live domain to inspect server response latency (TTFB), render-blocking scripts, technical SEO structure, mobile viewport readiness, and HTTP security headers in real time.
                  </p>
                </motion.div>

                <div className="lg:col-span-4 flex justify-start lg:justify-end">
                  <div className="w-full max-w-[330px] bg-white text-[#120a22] rounded-3xl p-6 sm:p-7 shadow-[0_28px_70px_rgba(7,3,14,0.55)] space-y-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-500 block">
                      LIVE AUDIT ENGINE
                    </span>
                    <div className="font-display text-5xl sm:text-6xl font-black text-[#6d28d9] leading-none tabular-nums">
                      14+ CHECKS
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Real HTTP &amp; DOM inspection — instant actionable bottlenecks, zero signup required.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <WebsiteHealthChecker
            standalonePage
            onRequestFix={(serviceTitle, prefillBrief) =>
              openHireWithService(serviceTitle, prefillBrief)
            }
          />

          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 pb-20">
            <div className="pt-8 border-t border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => navigateToPage("home")}
                className="px-6 py-3 rounded-full bg-[#120a22] border border-purple-800/50 text-white text-xs font-bold cursor-pointer"
              >
                ← Return to Home
              </button>
              <button
                onClick={() => navigateToPage("websites")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold cursor-pointer"
              >
                <span>Explore Websites Portfolio (15+ Sites)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ======================================================== */}
      {/* DEDICATED PAGE: GOOGLE ADS & META ADS SERVICE            */}
      {/* ======================================================== */}
      {currentPage === "ads" && (
        <AdsServicePage
          onBackHome={() => navigateToPage("home")}
          onOpenHire={openHireWithService}
          onNavigateWebsites={() => navigateToPage("websites")}
          onNavigateHealthChecker={() => navigateToPage("health-checker")}
        />
      )}

      {/* ======================================================== */}
      {/* 14. MONUMENTAL ROYAL PURPLE FOOTER ("LET'S TALK")        */}
      {/* ======================================================== */}
      <footer
        id="contact"
        className="mt-12 sm:mt-16 bg-experience-gradient border-t border-purple-500/30 text-white rounded-t-[2rem] sm:rounded-t-[3rem] pt-14 sm:pt-20 pb-8 px-4 sm:px-6 lg:px-8 relative overflow-x-clip"
      >
        <div className="max-w-[1480px] mx-auto space-y-12">
          {/* Top Pre-Footer Conversion Hook */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-left"
          >
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shrink-0">
                  <img
                    src="/shakeeb-avatar.webp"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/shakeeb_profile.jpg";
                    }}
                    alt="Shakeeb Ahmed Khan"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <span className="font-hand text-xl sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 hover:rotate-1 transition-transform duration-200 shadow-sm cursor-default">
                  ready when you are
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[0.95] text-white">
                Need a faster site, a new store, or a complete brand refresh?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => openHireWithService("WordPress & WooCommerce Build")}
                className="px-7 py-3.5 bg-white hover:bg-[#e9d5ff] text-[#120a22] text-sm font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-xl"
              >
                Start Your Project
              </button>
              <a
                href="/Shakeeb-Ahmed-Khan-CV.pdf"
                download="Shakeeb-Ahmed-Khan-CV.pdf"
                onClick={handleDownloadCv}
                className="px-6 py-3.5 bg-[#120a22]/60 hover:bg-[#120a22]/85 border border-white/25 text-white text-sm font-semibold rounded-full inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Resume PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Monumental Full-Width Display Wordmark */}
          <div className="border-y border-white/20 py-4 sm:py-6 text-center select-none overflow-hidden">
            <button
              type="button"
              onClick={() => openHireWithService("General Inquiry")}
              className="font-display font-black uppercase tracking-tight leading-[0.82] text-white hover:text-[#e9d5ff] transition-colors cursor-pointer text-[17vw] sm:text-[18vw] lg:text-[175px] block w-full"
            >
              LET&apos;S TALK
            </button>
          </div>

          {/* Direct Contact Details Strip (Mobile & Desktop Responsive Preserved) */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs sm:text-sm font-medium">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
              <a
                href="mailto:shakeebkhanstudio@gmail.com"
                className="hover:text-[#e9d5ff] inline-flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>shakeebkhanstudio@gmail.com</span>
              </a>

              <span className="text-white/40">/</span>

              <a
                href="tel:+923363445281"
                className="hover:text-[#e9d5ff] inline-flex items-center gap-1.5 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+92 336 3445281</span>
              </a>

              <span className="text-white/40">/</span>
              <span className="inline-flex items-center gap-1.5 text-white/90">
                <MapPin className="w-4 h-4" />
                <span>Karachi, Pakistan</span>
              </span>
            </div>

            <div className="flex items-center gap-5 text-xs sm:text-sm font-semibold">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#e9d5ff] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#e9d5ff] transition-colors"
              >
                Facebook
              </a>
              <button
                onClick={scrollToTop}
                className="p-2.5 rounded-full bg-white text-[#120a22] hover:bg-[#e9d5ff] transition-colors cursor-pointer"
                title="Back to Top"
                aria-label="Back to Top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/15 text-xs text-purple-100/80">
            <img
              src="/Shakeeb_logo_white-removebg-preview-1.png"
              alt="Shakeeb"
              className="h-4 sm:h-6 max-w-[155px] sm:max-w-none w-auto object-contain"
            />
            <span>© 2026 Shakeeb Ahmed Khan. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* ======================================================== */}
      {/* HIRE ME / PROJECT INQUIRY MODAL                          */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showHireModal && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#07030e]/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-[#120a22] text-white border border-purple-700/50 rounded-3xl max-w-lg w-full shadow-2xl relative text-left p-6 sm:p-8"
            >
              <button
                onClick={() => {
                  setShowHireModal(false);
                  setHireFormSubmitted(false);
                }}
                aria-label="Close modal"
                className="absolute top-5 right-5 p-2 rounded-full bg-[#180e2f] border border-purple-700/40 text-purple-200 hover:text-white hover:bg-purple-900/50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {hireFormSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-3xl font-display font-black uppercase text-white">
                    Proposal Request Received
                  </h3>
                  <p className="text-sm text-zinc-300 max-w-sm mx-auto leading-relaxed">
                    Thank you, {hireName || "there"}. Shakeeb Ahmed Khan will review your brief and reply to{" "}
                    <span className="font-bold text-[#c084fc]">{hireEmail}</span> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setShowHireModal(false);
                      setHireFormSubmitted(false);
                    }}
                    className="mt-2 px-7 py-3 bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold rounded-full cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setHireFormSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <motion.span
                      initial={{ opacity: 0, y: 18, rotate: -10, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, rotate: -2.2, scale: 1 }}
                      whileHover={{ rotate: 1.5, scale: 1.05, y: -2 }}
                      transition={{ type: "spring", stiffness: 300, damping: 16, mass: 0.7 }}
                      className="font-hand text-xl sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block shadow-sm cursor-default"
                    >
                      let&apos;s build something sharp
                    </motion.span>
                    <h3 className="text-3xl sm:text-4xl font-display font-black uppercase text-white mt-1">
                      Start Your Project
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Direct reply within 24 hours with a clear milestone plan.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-purple-200">Your Name</label>
                    <input
                      type="text"
                      required
                      value={hireName}
                      onChange={(e) => setHireName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#07030e] border border-purple-900/60 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#8750f7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-purple-200">Your Email</label>
                    <input
                      type="email"
                      required
                      value={hireEmail}
                      onChange={(e) => setHireEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#07030e] border border-purple-900/60 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#8750f7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-purple-200">Primary Service / Scope</label>
                    <input
                      type="text"
                      required
                      value={hireService}
                      onChange={(e) => setHireService(e.target.value)}
                      placeholder="WordPress, Shopify, React or Brand Design"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#07030e] border border-purple-900/60 text-white text-sm focus:outline-none focus:border-[#8750f7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-purple-200">Project Brief / Timeline</label>
                    <textarea
                      rows={3}
                      required
                      value={hireMessage}
                      onChange={(e) => setHireMessage(e.target.value)}
                      placeholder="Share your goals, site link (if any), and ideal launch window..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#07030e] border border-purple-900/60 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#8750f7]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white font-bold text-xs sm:text-sm tracking-wide rounded-full transition-colors cursor-pointer"
                  >
                    Send Project Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
