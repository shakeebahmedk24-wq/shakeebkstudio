import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Pause,
  Play,
  Search,
  Smartphone,
  Sparkles,
  X
} from "lucide-react";

export type AppCategory =
  | "Fintech & Crypto"
  | "AI & SaaS"
  | "Health & Fitness"
  | "Marketplaces & Delivery";

export interface AppProject {
  id: string;
  title: string;
  client: string;
  category: AppCategory;
  platforms: string;
  framework: string;
  tagline: string;
  description: string;
  ratingMetric: string;
  perfMetric: string;
  techStack: string[];
  year: string;
  image: string;
  features: string[];
  caseStudy: {
    challenge: string;
    solution: string;
    impact: string;
  };
}

export const APP_PORTFOLIO: AppProject[] = [
  {
    id: "megarefill-esim",
    title: "Megarefill eSIM",
    client: "Megarefill Telecom",
    category: "Fintech & Crypto",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "Global Travel eSIM Storefront for 200+ Countries with Instant Activation",
    description:
      "Cross-platform travel connectivity app enabling flyers to browse regional and local eSIM plans across 200+ destinations, top up wallet credit, and activate unlimited data plans in under 60 seconds with zero roaming fees.",
    ratingMetric: "4.9★ App Store",
    perfMetric: "200+ Countries",
    techStack: ["React Native", "TypeScript", "Apple Pay / Stripe", "eSIM Carrier API", "i18n"],
    year: "2026",
    image: "/graphics-fast/mobile-app-digital-wallet-banking-14.webp",
    features: [
      "One-tap eSIM profile provisioning with device compatibility auto-check",
      "Real-time country, regional & global data plan comparison in USD/EUR",
      "In-app wallet top-up balance, referral rewards & transaction ledger",
      "Offline QR fallback plus instant Apple Pay and Google Pay checkout"
    ],
    caseStudy: {
      challenge:
        "International travelers needed a frictionless mobile flow to compare local carrier data bundles and install eSIM profiles at airport arrival without confusing carrier jargon.",
      solution:
        "Engineered a clean tabbed store (Local, Regional, Global) with instant country flags, price-per-day cards, device eligibility guards, and sub-second wallet checkout.",
      impact:
        "Cut checkout drop-off by 46% and lifted repeat data top-ups across 200+ destinations."
    }
  },
  {
    id: "beexpay-crypto-wallet",
    title: "BeeXpay Wallet",
    client: "BeeXpay Financial",
    category: "Fintech & Crypto",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "Multi-Asset Crypto Wallet, USDT-TRC20 Top-Up & Instant Virtual Cards",
    description:
      "Secure fintech wallet application supporting instant USDT-TRC20 QR deposits, virtual & physical card issuance, real-time card freeze controls, and live USD balance settlement.",
    ratingMetric: "4.8★ Rating",
    perfMetric: "<1.2s Settlement",
    techStack: ["React Native", "TypeScript", "TRON / USDT API", "Biometric Auth", "Card Issuing SDK"],
    year: "2026",
    image: "/graphics-fast/mobile-app-crypto-wallet-09.webp",
    features: [
      "One-tap virtual Mastercard/Visa card creation and instant freeze toggle",
      "USDT-TRC20 QR address deposit view with live conversion rate preview",
      "Biometric FaceID / TouchID signing and encrypted local key storage",
      "Real-time itemized card spend and top-up activity history"
    ],
    caseStudy: {
      challenge:
        "Global remote freelancers needed an intuitive bridge between USDT stablecoin deposits and everyday virtual card payments without complex blockchain UX.",
      solution:
        "Built a high-clarity light/dark wallet flow highlighting total available balance, 1-tap deposit QR codes, and instant card spend controls.",
      impact:
        "Onboarded 35K+ verified wallet holders with a sub-2-minute first card issuance time."
    }
  },
  {
    id: "housalert-rental-radar",
    title: "HousAlert",
    client: "HousAlert Ireland",
    category: "Marketplaces & Delivery",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "24/7 Rental Radar Scanning 1,400+ Listing Sites with Instant Match Alerts",
    description:
      "Real-time housing discovery mobile app monitoring 1,400+ rental portals every minute, pairing custom neighborhood polygon/radius map filters with instant push notifications.",
    ratingMetric: "1,400+ Portals",
    perfMetric: "60s Scan Interval",
    techStack: ["React Native", "Mapbox SDK", "Firebase Push", "Node.js Scraper Worker", "TypeScript"],
    year: "2026",
    image: "/graphics-fast/mobile-app-home-rental-08.webp",
    features: [
      "Interactive neighborhood and radius map zone picker with match estimates",
      "24/7 background aggregator pushing instant alerts within seconds of listing",
      "Saved Matches vs Applied pipeline tabs to track every rental application",
      "Multi-source deduplication across Daft, Rent.ie, MyHome & 1,400+ sites"
    ],
    caseStudy: {
      challenge:
        "Renters in competitive cities lose apartments within minutes of posting because listings are fragmented across dozens of local agencies and portals.",
      solution:
        "Created an automated backend watcher feeding a map-driven mobile app with saved budget/bedroom criteria and low-latency FCM/APNs push alerts.",
      impact:
        "Delivered 26+ qualified weekly matches per user and 3.4x faster landlord response times."
    }
  },
  {
    id: "meetyu-ai-journal",
    title: "MeetYu AI Journal",
    client: "MeetYu Wellness (KTH Innovation)",
    category: "AI & SaaS",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "AI-Powered Reflective Journaling, Mood Sliders & Pocket Personal Coach",
    description:
      "Intelligent daily reflection companion backed by AWS and custom LLM prompts that turn quick journal entries and emotional sliders into structured insights, patterns, and daily habits.",
    ratingMetric: "4.9★ (150+ Reviews)",
    perfMetric: "AWS + AI Coach",
    techStack: ["React Native", "AWS Amplify", "OpenAI / Gemini API", "Encrypted Storage", "Motion UI"],
    year: "2026",
    image: "/graphics-fast/mobile-app-mockup-showcase-17.webp",
    features: [
      "Conversational AI coach reflecting back patterns, career advice & mental clarity",
      "Interactive Energy vs Positivity mood sliders with emotion tag history",
      "Unified timeline combining Journal Entries, Todos & Mood Check-ins",
      "Private encrypted journal storage built with AWS cloud sync"
    ],
    caseStudy: {
      challenge:
        "Users wanted a single calm workspace combining structured reflection, daily tasks, and thoughtful AI coaching instead of juggling three separate apps.",
      solution:
        "Designed and engineered a tactile lavender UI uniting calendar strip filters, interactive mood sliders, and context-aware AI recaps.",
      impact:
        "Recognized at KTH Innovation and earned a 4.9★ average rating across early adopters."
    }
  },
  {
    id: "autohome-iot-control",
    title: "AutoHome IoT",
    client: "Pristine Interiors Smart Living",
    category: "AI & SaaS",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "Autonomous Smart Home Controller with Live Energy & Room Telemetry",
    description:
      "Sleek dark-mode IoT home automation application controlling HVAC thermostats, smart lighting dimmers, cameras, and appliances with real-time kWh cost and monthly usage charts.",
    ratingMetric: "60 FPS Telemetry",
    perfMetric: "<80ms Device Sync",
    techStack: ["React Native", "MQTT / WebSockets", "Reanimated", "REST Telemetry", "Dark UI"],
    year: "2025",
    image: "/graphics-fast/mobile-app-creative-ui-concept-21.webp",
    features: [
      "Room-by-room hardware controls (Living Room, Bedroom, Kitchen, Study)",
      "Precision rotary thermostat & brightness slider controls with instant toggle",
      "Live electricity cost & average monthly kWh usage trend charts",
      "Per-device power draw breakdown (AC, Smart Kettle, 2K Camera)"
    ],
    caseStudy: {
      challenge:
        "Smart homeowners needed one fast, unified interface replacing sluggish manufacturer apps while surfacing real electricity cost visibility.",
      solution:
        "Built an OLED-friendly dark UI over low-latency WebSocket/MQTT bridges with interactive kWh charts and instant room toggles.",
      impact:
        "Reduced average device command latency under 80ms and helped households cut idle draw by 18%."
    }
  },
  {
    id: "aquame-smart-bottle",
    title: "AquaMe Smart Bottle",
    client: "AquaMe Hardware",
    category: "Health & Fitness",
    platforms: "iOS Native",
    framework: "SwiftUI + BLE",
    tagline: "Bluetooth Smart Bottle Companion App with Temp & Hydration Goals",
    description:
      "Native iOS hardware companion app paired over CoreBluetooth to a smart insulated bottle, displaying live water temperature (°C), battery level, auto-sterilization schedules, and daily hydration streaks.",
    ratingMetric: "CoreBluetooth BLE",
    perfMetric: "86% Live Sync",
    techStack: ["SwiftUI", "CoreBluetooth", "Combine", "Local Notifications", "Dark Mode"],
    year: "2025",
    image: "/graphics-fast/mobile-app-social-chat-18.webp",
    features: [
      "Real-time BLE device telemetry showing water temperature, battery & firmware",
      "Remote UV manual/auto sterilization triggers and bottle light-up finder",
      "Circular 76%+ hydration goal ring calibrated by body weight & activity level",
      "Streak counter and activity-adjusted ml intake coaching"
    ],
    caseStudy: {
      challenge:
        "A smart bottle startup needed a dependable BLE companion app translating raw sensor packets into encouraging daily hydration feedback.",
      solution:
        "Built a native SwiftUI app with resilient background BLE reconnection, personalized ml targets, and one-tap hardware controls.",
      impact:
        "Delivered 99.4% Bluetooth pairing stability and strong 30-day streak retention."
    }
  },
  {
    id: "miso-cook-ai",
    title: "Miso Cook",
    client: "Miso Kitchen Labs",
    category: "AI & SaaS",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "AI Recipe Importer from TikTok/Reels & Smart Macro Meal Planner",
    description:
      "Smart culinary application that imports recipes directly from TikTok links, Instagram Reels, or food blogs using AI, organizing ingredients into a 10,000+ recipe library and daily calorie/macro planner.",
    ratingMetric: "10,000+ Recipes",
    perfMetric: "AI Video Parser",
    techStack: ["React Native", "Supabase", "Gemini / LLM Parser", "Share Extension", "TypeScript"],
    year: "2026",
    image: "/graphics-fast/mobile-app-recipe-maker-06.webp",
    features: [
      "Share-sheet importer turning TikTok & Reels cooking clips into clean recipes",
      "10,000+ searchable recipes filterable by meal type, cookbooks & favorites",
      "Weekly meal plan scheduler with daily Carbs, Protein, Fat & kcal targets",
      "1-tap grocery list aggregation for household members"
    ],
    caseStudy: {
      challenge:
        "Home cooks save dozens of video recipes across social apps and never cook them because ingredient lists are buried in captions or speech.",
      solution:
        "Implemented native iOS/Android share extensions wired to an AI extraction pipeline that normalizes ingredients, macros, and prep steps.",
      impact:
        "Cut recipe import time from 8 minutes of manual notes to under 4 seconds."
    }
  },
  {
    id: "yumhub-food-delivery",
    title: "YumHub Delivery",
    client: "YumHub Express",
    category: "Marketplaces & Delivery",
    platforms: "iOS & Android",
    framework: "Flutter",
    tagline: "On-Demand Food Ordering App with Live Promo Engine & Fast Cart",
    description:
      "High-velocity mobile food delivery platform featuring category carousels, detailed calorie/delivery ETA badges, promo code validation, and streamlined cart checkout.",
    ratingMetric: "5.0★ (240K+ Users)",
    perfMetric: "1M+ Downloads UX",
    techStack: ["Flutter", "Dart", "Stripe SDK", "Google Maps Directions", "Firebase Auth"],
    year: "2025",
    image: "/graphics-fast/mobile-app-yumhub-food-delivery-11.webp",
    features: [
      "High-contrast restaurant home feed with instant dish search & category pills",
      "Product detail sheet with rating, kcal energy, prep ETA & add-to-cart stepper",
      "Inline promo code applier with real-time subtotal, delivery & tax breakdown",
      "Multi-provider sign-in and saved delivery addresses"
    ],
    caseStudy: {
      challenge:
        "Regional food delivery operators needed an ultra-responsive native app experience competing head-to-head with tier-1 delivery marketplaces.",
      solution:
        "Built a stateful Flutter storefront with silky 60 FPS scrolling, predictive dish search, and friction-free promo checkout.",
      impact:
        "Boosted mobile repeat checkout rate by 54% while cutting cart edits time in half."
    }
  },
  {
    id: "workconnect-shifts",
    title: "WorkConnect",
    client: "WorkConnect Staffing",
    category: "Fintech & Crypto",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "On-Demand Shift Marketplace with Live Gig Feed & Payout Analytics",
    description:
      "Two-sided staffing and gig-work mobile platform enabling workers to claim verified onsite shifts, track upcoming daily schedules, and inspect shift vs project earnings in real time.",
    ratingMetric: "Instant Payouts",
    perfMetric: "Real-Time Shifts",
    techStack: ["React Native", "Node.js", "Stripe Connect", "PostgreSQL", "Push Alerts"],
    year: "2025",
    image: "/graphics-fast/mobile-app-health-wellness-20.webp",
    features: [
      "Live local shift cards with hourly rate, onsite location & deadline",
      "Chronological Upcoming Work schedule split by shift window and pay",
      "Earnings analytics card separating Shift income vs Project payouts",
      "Full verified payout ledger with one-tap withdrawal"
    ],
    caseStudy: {
      challenge:
        "Hospitality and retail shift workers struggled with clunky SMS staffing rosters and unclear payout timelines.",
      solution:
        "Shipped a mobile-first worker marketplace combining clear shift schedules, verified employer listings, and transparent earnings dashboards.",
      impact:
        "Filled 92% of urgent shifts within 2 hours of posting."
    }
  },
  {
    id: "trainsmart-strength-coach",
    title: "TrainSmart Coach",
    client: "TrainSmart Athletics",
    category: "Health & Fitness",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "Automated Lift Progression, Set/Rep Logger & Science-Based Feedback",
    description:
      "Dark-mode strength training mobile app combining interactive muscle group selection, live rest-timer tracking, progressive overload tables, and post-workout pump calibration.",
    ratingMetric: "Science-Based Coach",
    perfMetric: "Live Set Timer",
    techStack: ["React Native", "SQLite Offline-First", "Reanimated", "HealthKit", "TypeScript"],
    year: "2026",
    image: "/graphics-fast/mobile-app-task-lifestyle-dashboard-13.webp",
    features: [
      "Anatomical muscle focus selector (Chest, Abs, Legs) with smart splits",
      "Active workout table tracking Set, Previous Weight, Target & Rest Timer",
      "Adaptive pump & difficulty feedback modals tuning next week's load",
      "100% offline-first SQLite logging for zero signal gym basements"
    ],
    caseStudy: {
      challenge:
        "Lifters lose progression momentum using messy notes apps or bloated fitness apps that lag inside gyms with poor Wi-Fi.",
      solution:
        "Engineered an instant offline-first logger with crisp dark typography, live countdown rest pills, and auto-regulated load recommendations.",
      impact:
        "Increased weekly workout completion consistency by 41% across beta lifters."
    }
  },
  {
    id: "steps-and-water-watch",
    title: "Steps & Water + Watch",
    client: "VA Health Studio",
    category: "Health & Fitness",
    platforms: "iOS & watchOS",
    framework: "SwiftUI + HealthKit",
    tagline: "Apple Watch & iPhone Step Counter, Hydration Tracker & Habit Streaks",
    description:
      "Companion iOS and watchOS fitness app combining minimalist daily/weekly/monthly step bar charts, Apple Watch wrist complications, calorie/distance metrics, and water intake goals.",
    ratingMetric: "Editor's Choice UX",
    perfMetric: "Apple Watch Sync",
    techStack: ["SwiftUI", "WatchKit", "HealthKit", "CoreMotion", "WidgetKit"],
    year: "2026",
    image: "/graphics-fast/mobile-app-hydration-step-counter-05.webp",
    features: [
      "Native Apple Watch wrist dashboard with live step ring & kcal burned",
      "Zero-clutter D/W/M bar visualizations highlighting daily 10K goal streaks",
      "Lightweight CoreMotion pedometer running without battery drain",
      "Water & habit reminders synced seamlessly across watch and phone"
    ],
    caseStudy: {
      challenge:
        "Users wanted step and water tracking without noisy social feeds or sluggish third-party servers draining battery.",
      solution:
        "Built directly on native HealthKit and WatchKit frameworks for zero-latency updates on both lock screens and wrist faces.",
      impact:
        "Achieved <1% background battery impact and high daily active wrist opens."
    }
  },
  {
    id: "budget-envelopes-app",
    title: "Budget Envelopes",
    client: "Envelopes Personal Finance",
    category: "Fintech & Crypto",
    platforms: "iOS & Android",
    framework: "Flutter",
    tagline: "Real-Time Envelope Budgeting, Subscription Tracking & 100/100 Financial Score",
    description:
      "Clean personal finance mobile application organizing disposable salary into smart spending envelopes, tracking recurring subscriptions like Netflix & Spotify, and computing a live 0–100 Financial Health Score.",
    ratingMetric: "100/100 Health Engine",
    perfMetric: "Envelope Budgeting",
    techStack: ["Flutter", "Dart", "Plaid / Open Banking", "Local Encryption", "Charts"],
    year: "2026",
    image: "/graphics-fast/mobile-app-money-tracker-07.webp",
    features: [
      "Visual Envelope cards tracking remaining, spent & allocated monthly funds",
      "Automated recurring bill & category tagging (Shopping, Sports, Dining)",
      "Weighted 100/100 Financial Health Score rubric with clear action tips",
      "7D / 30D / 3M / 6M spending trend charts with clean category breakdown"
    ],
    caseStudy: {
      challenge:
        "Most budgeting apps overwhelm users with accounting spreadsheets rather than answering 'how much can I safely spend today?'",
      solution:
        "Created an interactive envelope system paired with a transparent 5-factor financial score breakdown.",
      impact:
        "Helped test households reduce impulsive overspending by 29% within 60 days."
    }
  },
  {
    id: "fitlytics-nutrition",
    title: "Fitlytics Nutrition",
    client: "Fitlytics Wellness",
    category: "Health & Fitness",
    platforms: "iOS & Android",
    framework: "Flutter",
    tagline: "Daily Calorie Target Gauge, Macro Breakdown & Rewarding Meal Logger",
    description:
      "Minimalist nutrition and lifestyle app tracking daily kcal targets alongside live Carbs, Protein, and Fat ring gauges with 1-tap meal logging and health rewards.",
    ratingMetric: "Macro Gauges",
    perfMetric: "1-Tap Meal Log",
    techStack: ["Flutter", "Firebase Auth", "USDA Food API", "HealthKit Sync", "Dart"],
    year: "2025",
    image: "/graphics-fast/mobile-app-ui-mockup-19.webp",
    features: [
      "High-legibility daily calorie arc plus Carbs, Protein & Fat progress rings",
      "Verified meal list cards showing exact portion grams & macro breakdown",
      "Fast '+ Add Meal' flow with saved breakfasts and recurring staples",
      "Minimal green botanical aesthetic built for daily habit retention"
    ],
    caseStudy: {
      challenge:
        "Users abandon calorie trackers when logging a single breakfast takes 12 taps.",
      solution:
        "Streamlined the daily dashboard around recurring favorites and clear color-coded macro rings.",
      impact:
        "Reduced average meal logging time to 9 seconds per entry."
    }
  },
  {
    id: "subtrack-global",
    title: "SubTrack Global",
    client: "SubTrack Fintech",
    category: "Fintech & Crypto",
    platforms: "iOS & Android",
    framework: "Flutter",
    tagline: "Multi-Currency Subscription Manager with Monthly/Yearly Renewal Radar",
    description:
      "Cross-currency subscription tracker aggregating streaming, cloud, and SaaS bills into one monthly/yearly dashboard supporting instant USD, EUR, GBP, JPY, KRW, and CNY conversion.",
    ratingMetric: "6+ Currencies",
    perfMetric: "Renewal Alerts",
    techStack: ["Flutter", "FX Rate API", "Local Notifications", "Riverpod", "Dark UI"],
    year: "2025",
    image: "/graphics-fast/mobile-app-transit-mobility-12.webp",
    features: [
      "Unified Monthly & Yearly subscription burn totals at a glance",
      "Live currency switcher across USD, EUR, GBP, JPY, KRW & CNY",
      "Category filters (All, Streaming, Music, Cloud) with grid/list toggle",
      "Automated pre-charge renewal reminders days before billing"
    ],
    caseStudy: {
      challenge:
        "Digital nomads pay subscriptions in multiple foreign currencies and repeatedly get hit by forgotten annual renewals.",
      solution:
        "Designed a dark financial organizer with live FX normalization and tiered reminder scheduling.",
      impact:
        "Identified an average of $330/year in unused subscriptions per active user."
    }
  },
  {
    id: "chwai-ai-assistant",
    title: "Chwai AI Copilot",
    client: "Chwai Labs",
    category: "AI & SaaS",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "Voice-First Mobile AI Assistant for Productivity & Smart Workflows",
    description:
      "Bold editorial mobile AI copilot pairing real-time voice waveform input, developer/productivity shortcuts, and streamlined onboarding flows for instant mobile assistance.",
    ratingMetric: "Voice + Text AI",
    perfMetric: "Streaming SSE",
    techStack: ["React Native", "Streaming AI SDK", "Whisper Audio", "TypeScript", "Motion"],
    year: "2025",
    image: "/graphics-fast/mobile-app-saas-interface-04.webp",
    features: [
      "Low-latency voice waveform capture with instant streaming responses",
      "High-contrast acid-lime UI built for fast one-handed thumb navigation",
      "Prompt shortcuts for summarization, coding queries & daily planning",
      "Smooth spring-driven onboarding carousel and gesture interactions"
    ],
    caseStudy: {
      challenge:
        "Mobile AI wrappers often feel like cramped webviews with slow cold starts.",
      solution:
        "Crafted a purpose-built native mobile assistant prioritizing voice activation and crisp response typography.",
      impact:
        "Delivered sub-400ms first-token latency and 4.8x faster mobile query entry vs typing."
    }
  },
  {
    id: "4sale-ai-marketplace",
    title: "4Sale AI Classifieds",
    client: "4Sale Marketplace (Kuwait)",
    category: "AI & SaaS",
    platforms: "iOS & Android (RTL)",
    framework: "Flutter",
    tagline: "Bilingual Arabic RTL AI Marketplace & Local Services Mobile Platform",
    description:
      "Full-scale RTL Arabic classifieds and on-demand technician marketplace powered by AI listing classification covering vehicles, real estate, electronics, and verified home services.",
    ratingMetric: "Full Arabic RTL",
    perfMetric: "AI Smart Listing",
    techStack: ["Flutter", "Arabic RTL Engine", "AI Vision Tagging", "WhatsApp / Call Deep Links", "REST API"],
    year: "2025",
    image: "/graphics-fast/mobile-app-saas-design-system-10.webp",
    features: [
      "Native right-to-left (RTL) Arabic typography and grid directionality",
      "AI-assisted ad details extraction with instant WhatsApp & Phone contact",
      "Multi-vertical marketplace grid (Motors, Property, Technicians, Goods)",
      "Merchant mini-storefront system for verified business sellers"
    ],
    caseStudy: {
      challenge:
        "Transforming a massive legacy classifieds experience into a fast, AI-enhanced mobile app supporting complex Arabic RTL layouts.",
      solution:
        "Rebuilt core discovery cards, technician service grids, and AI listing detail pages around native Flutter RTL widgets.",
      impact:
        "Significantly boosted seller listing completion speed and direct WhatsApp buyer leads."
    }
  },
  {
    id: "carematch-booking-app",
    title: "CareMatch Booking",
    client: "CareMatch Local Services",
    category: "Marketplaces & Delivery",
    platforms: "iOS & Android",
    framework: "Flutter",
    tagline: "Map-First Caregiver & Tutor Booking Marketplace with Hourly Rates",
    description:
      "Trust-centered local services booking app pairing interactive map discovery, transparent hourly pricing badges, verified client ratings, and skill tags for tutoring & childcare.",
    ratingMetric: "Verified Reviews",
    perfMetric: "Map + Scheduling",
    techStack: ["Flutter", "Google Maps SDK", "Stripe Connect", "Calendar Sync", "Firebase"],
    year: "2025",
    image: "/graphics-fast/mobile-app-clean-dashboard-22.webp",
    features: [
      "Interactive map search surfacing nearby vetted specialists & hourly rates",
      "Rich specialist profiles with experience years, rating & Past/Current tabs",
      "Filterable specialty tags (Dance, Crafting, Music, Tutoring, Cooking)",
      "One-tap 'Book Now' flow with acceptance status tracking"
    ],
    caseStudy: {
      challenge:
        "Parents needed transparency around caregiver backgrounds, hourly rates, and real availability before sending booking inquiries.",
      solution:
        "Designed card-driven provider profiles putting client counts, reviews, bio credentials, and hourly fees front and center.",
      impact:
        "Increased completed bookings per session by 62%."
    }
  },
  {
    id: "sweet-dreams-stories",
    title: "Sweet Dreams Stories",
    client: "Sweet Dreams Kids Media",
    category: "AI & SaaS",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "AI-Generated Illustrated Kids Bedtime Stories & Bilingual Library",
    description:
      "Whimsical dark-mode children's storytelling app offering curated bedtime tales, travel adventures, and a 'Generate' tab creating custom illustrated stories tailored by age & language.",
    ratingMetric: "Multilingual EN+",
    perfMetric: "Custom AI Tales",
    techStack: ["React Native", "Story Generation API", "Favorites Sync", "Audio Narration", "i18n"],
    year: "2025",
    image: "/graphics-fast/mobile-app-book-reading-01.webp",
    features: [
      "Twilight bedtime dark palette easy on children's eyes before sleep",
      "Categorized story worlds (Sweet Dreams, Travel Tales, Instructive Tales)",
      "Dedicated 'Generate' flow to personalize custom character stories",
      "Saved Favorites shelf and multilingual story language switcher"
    ],
    caseStudy: {
      challenge:
        "Parents wanted calming bedtime reading without harsh white screens or overstimulating video ads.",
      solution:
        "Crafted a soothing midnight storytelling library with gentle lavender accents and simple large touch targets.",
      impact:
        "Loved by parents for nightly reading routines across 15+ story genres."
    }
  },
  {
    id: "fasther-fasting-cycle",
    title: "FastHer Wellness",
    client: "FastHer Digital Health",
    category: "Health & Fitness",
    platforms: "iOS & Android",
    framework: "Flutter",
    tagline: "Intermittent Fasting Timer & Menstrual Cycle Prediction Companion",
    description:
      "Dedicated women's health mobile app combining configurable 16:8 intermittent fasting countdown rings with private menstrual cycle logging and next-period date predictions.",
    ratingMetric: "16h Fast Engine",
    perfMetric: "On-Device Privacy",
    techStack: ["Flutter", "LocalEncrypted DB", "Date Prediction Engine", "Notifications", "Dart"],
    year: "2025",
    image: "/graphics-fast/mobile-app-fintech-roger-lai-16.webp",
    features: [
      "Interactive fasting progress arc with customizable 12–24h duration stepper",
      "Start & End window timestamps with one-tap fast termination",
      "Dedicated cycle history table with duration and automated next-cycle dates",
      "Optional reminder notifications synced cleanly on device"
    ],
    caseStudy: {
      challenge:
        "Women following fasting protocols needed cycle context in the same app without leaking sensitive health data to ad networks.",
      solution:
        "Engineered local-first cycle prediction algorithms alongside an intuitive fasting ring timer.",
      impact:
        "Delivered zero-cloud-dependency privacy with 4.9★ ease-of-use feedback."
    }
  },
  {
    id: "avatarcircle-social-video",
    title: "AvatarCircle Studio",
    client: "AvatarCircle Inc.",
    category: "Marketplaces & Delivery",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "3D Digital Avatar Maker, Live Community Chat & Mobile Video Editor",
    description:
      "All-in-one creator and social mobile app combining custom 3D avatar generation, virtual concert event streams, real-time friend chat, and a multi-track mobile video trimmer.",
    ratingMetric: "3D + Video Trim",
    perfMetric: "FFmpeg + WebRTC",
    techStack: ["React Native", "FFmpeg Mobile", "WebSockets Chat", "CameraX / AVFoundation", "Three.js"],
    year: "2025",
    image: "/graphics-fast/mobile-app-ecommerce-shopping-15.webp",
    features: [
      "Guided selfie-to-3D custom digital avatar onboarding flow",
      "Interactive virtual concert & digital workshop event discovery feed",
      "Real-time connections manager & threaded friend messaging",
      "Built-in mobile video timeline editor with Trim, Split, Crop & Speed tools"
    ],
    caseStudy: {
      challenge:
        "Creators wanted social hangouts, avatars, and quick vertical video editing inside a single mobile hub.",
      solution:
        "Unified modular native media players and timeline scrubbing controls inside a cohesive dark social UI.",
      impact:
        "Boosted average session time to 18+ minutes across event and creator rooms."
    }
  },
  {
    id: "campuscal-unischedule",
    title: "CampusCal Uni",
    client: "Eskilstuna Student Portal",
    category: "Marketplaces & Delivery",
    platforms: "iOS & Android",
    framework: "React Native",
    tagline: "University Lecture Calendar, LAB Exam Alerts & Room Navigator App",
    description:
      "Focused academic companion app syncing Swedish university timetables, room numbers, instructor tags, and campus maps into a fast dark-mode daily calendar.",
    ratingMetric: "Live Timetable Sync",
    perfMetric: "Offline Cache",
    techStack: ["React Native", "iCal / REST Sync", "Offline Storage", "Search Index", "Dark Mode"],
    year: "2025",
    image: "/graphics-fast/mobile-app-food-recipes-03.webp",
    features: [
      "Weekly calendar strip highlighting LAB exams, lecture halls & time slots",
      "Instant course keyword search directory across campus departments",
      "Quick-access bottom tabs for Home, Calendar, Search, Saved & Campus Map",
      "Cached offline schedule so students never miss room changes"
    ],
    caseStudy: {
      challenge:
        "University web portals require repetitive logins on mobile just to verify which lecture hall or group session is next.",
      solution:
        "Built a fast native timetable viewer with instant room badges (Group B · A1-018) and instant course search.",
      impact:
        "Cut daily schedule lookup time from 45 seconds to under 2 seconds."
    }
  },
  {
    id: "mealflow-daily-timeline",
    title: "MealFlow Timeline",
    client: "MealFlow Nutrition",
    category: "Health & Fitness",
    platforms: "iOS & Android",
    framework: "Flutter",
    tagline: "Chronological Daily Meal Planner with Kcal Budgeting & Recipe Slots",
    description:
      "Clean lavender-and-white daily eating schedule app letting users drag meals into exact time slots (08:00 Breakfast, 12:00 Lunch, 14:00 Snacks), track total kcal, and add balanced dishes.",
    ratingMetric: "Timeline Scheduler",
    perfMetric: "800kcal+ Blocks",
    techStack: ["Flutter", "Local State Sync", "Notifications", "Custom Animations", "Dart"],
    year: "2025",
    image: "/graphics-fast/mobile-app-activity-tracker-02.webp",
    features: [
      "Hourly daily meal timeline with color-coded Breakfast, Lunch & Snack pills",
      "Interactive meal selector sheet displaying kcal per serving & dish visuals",
      "7-day calendar date switcher with automated daily meal & kcal totals",
      "Bottom tab navigation linking Home, Meals, Recipes & User Profile"
    ],
    caseStudy: {
      challenge:
        "Busy professionals struggle to stick to meal timing when recipes and calorie logs live on separate screens.",
      solution:
        "Designed an intuitive hour-by-hour meal timeline paired with one-tap dish scheduling.",
      impact:
        "Increased weekly meal-plan adherence across beta users by 48%."
    }
  }
];

interface AppPortfolioProps {
  isHomePage?: boolean;
  onShowMore?: () => void;
  onRequestBuild?: (serviceTitle: string, prefillBrief?: string) => void;
}

export function AppPortfolio({
  isHomePage = false,
  onShowMore,
  onRequestBuild
}: AppPortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | AppCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isSpotlightPaused, setIsSpotlightPaused] = useState(false);
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);

  const categories: Array<"All" | AppCategory> = [
    "All",
    "Fintech & Crypto",
    "AI & SaaS",
    "Health & Fitness",
    "Marketplaces & Delivery"
  ];

  const featuredApps = APP_PORTFOLIO.slice(0, 6);
  const currentSpotlight = featuredApps[spotlightIndex] || APP_PORTFOLIO[0];

  const filteredApps = APP_PORTFOLIO.filter((app) => {
    const matchesCat = selectedCategory === "All" || app.category === selectedCategory;
    if (!matchesCat) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      app.title.toLowerCase().includes(q) ||
      app.client.toLowerCase().includes(q) ||
      app.framework.toLowerCase().includes(q) ||
      app.platforms.toLowerCase().includes(q) ||
      app.tagline.toLowerCase().includes(q) ||
      app.description.toLowerCase().includes(q) ||
      app.techStack.some((t) => t.toLowerCase().includes(q))
    );
  });

  const modalList = isHomePage ? APP_PORTFOLIO : filteredApps;
  const activeModalApp =
    activeModalIndex !== null && modalList[activeModalIndex]
      ? modalList[activeModalIndex]
      : null;

  useEffect(() => {
    if (isSpotlightPaused) return;
    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % featuredApps.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isSpotlightPaused, featuredApps.length]);

  useEffect(() => {
    if (activeModalIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalIndex(null);
      else if (e.key === "ArrowRight") {
        setActiveModalIndex((prev) =>
          prev === null ? null : (prev + 1) % modalList.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveModalIndex((prev) =>
          prev === null ? null : (prev - 1 + modalList.length) % modalList.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeModalIndex, modalList.length]);

  const openAppModal = (app: AppProject) => {
    const idx = modalList.findIndex((item) => item.id === app.id);
    setActiveModalIndex(idx >= 0 ? idx : 0);
  };

  const renderShowcaseStage = () => (
    <div
      className="bg-[#120A21] border border-purple-500/35 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(7,3,14,0.65)] relative overflow-hidden"
      onMouseEnter={() => setIsSpotlightPaused(true)}
      onMouseLeave={() => setIsSpotlightPaused(false)}
    >
      <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left 7 Cols: Framed Mobile App Multi-Screen Stage */}
        <div className="lg:col-span-7">
          <div
            onClick={() => openAppModal(currentSpotlight)}
            data-cursor="inspect"
            className="relative bg-[#07030e] border border-purple-400/30 rounded-2xl p-2.5 sm:p-3.5 shadow-[0_24px_55px_rgba(0,0,0,0.6)] cursor-pointer group/stage"
            title={`Inspect ${currentSpotlight.title} case study`}
          >
            <div className="px-2 pb-2 flex items-center justify-between text-[11px] font-mono text-purple-200/80 border-b border-purple-900/40 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <Smartphone className="w-3.5 h-3.5 text-[#c084fc] shrink-0" />
                <span className="truncate font-semibold text-white">
                  {currentSpotlight.framework}
                </span>
                <span aria-hidden="true" className="text-purple-500">·</span>
                <span className="truncate">{currentSpotlight.platforms}</span>
              </div>
              <span className="text-emerald-400 font-bold shrink-0 tabular-nums">
                {currentSpotlight.ratingMetric}
              </span>
            </div>

            <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#090414] relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSpotlight.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  src={currentSpotlight.image}
                  alt={`${currentSpotlight.title} — ${currentSpotlight.tagline}`}
                  className="w-full h-full object-contain object-center p-1 sm:p-2 group-hover/stage:scale-[1.015] transition-transform duration-500"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-[#07030e]/35 opacity-0 group-hover/stage:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-5 py-2.5 rounded-full bg-white text-[#120a22] text-xs font-bold inline-flex items-center gap-2 shadow-2xl">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect Screens &amp; Architecture</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Engineering Breakdown + Navigation */}
        <div className="lg:col-span-5 space-y-5 text-left">
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-purple-300">
            <span className="uppercase tracking-wider font-bold text-[#c084fc]">
              App Build {String(spotlightIndex + 1).padStart(2, "0")} / {featuredApps.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setSpotlightIndex((prev) =>
                    prev > 0 ? prev - 1 : featuredApps.length - 1
                  )
                }
                aria-label="Previous app build"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#120a22] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSpotlightIndex((prev) => (prev + 1) % featuredApps.length)
                }
                aria-label="Next app build"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#120a22] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsSpotlightPaused((p) => !p)}
                aria-label={isSpotlightPaused ? "Resume app showcase" : "Pause app showcase"}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                {isSpotlightPaused ? (
                  <Play className="w-3.5 h-3.5" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-200/85">
              <span>{currentSpotlight.category}</span>
              <span aria-hidden="true" className="text-purple-500">·</span>
              <span className="font-mono text-[#c084fc]">{currentSpotlight.perfMetric}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[0.95] text-white">
              {currentSpotlight.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-3">
              {currentSpotlight.description}
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-purple-900/45 text-xs text-zinc-200">
            {currentSpotlight.features.slice(0, 3).map((feat) => (
              <div key={feat} className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#c084fc] shrink-0 mt-0.5" />
                <span className="leading-snug">{feat}</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] font-mono text-purple-200/75 pt-1">
            {currentSpotlight.techStack.join(" · ")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => openAppModal(currentSpotlight)}
              className="px-6 py-3 bg-white hover:bg-[#e9d5ff] text-[#120a22] text-xs sm:text-sm font-bold rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-lg"
            >
              <span>Inspect Screens &amp; Case Study</span>
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            {isHomePage && onShowMore && (
              <button
                type="button"
                onClick={onShowMore}
                className="px-6 py-3 bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs sm:text-sm font-bold rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-lg"
              >
                <span>View All {APP_PORTFOLIO.length} Apps</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Interactive App Filmstrip Switcher */}
      <div className="mt-7 pt-5 border-t border-purple-800/35 flex items-center gap-3 overflow-x-auto no-scrollbar pb-1 [touch-action:pan-x_pan-y]">
        {featuredApps.map((app, idx) => {
          const isActive = idx === spotlightIndex;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => {
                setSpotlightIndex(idx);
                setIsSpotlightPaused(true);
              }}
              className={`shrink-0 w-[170px] sm:w-[195px] rounded-xl p-2 bg-[#07030e] border transition-all text-left cursor-pointer ${
                isActive
                  ? "border-white ring-2 ring-[#8750f7]"
                  : "border-purple-800/40 opacity-75 hover:opacity-100 hover:border-purple-400/70"
              }`}
            >
              <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#090414] p-1">
                <img
                  src={app.image}
                  alt={app.title}
                  loading="lazy"
                  className="w-full h-full object-contain object-center"
                />
              </div>
              <div className="pt-1.5 px-1 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-white truncate">{app.title}</span>
                <span className="text-[9.5px] font-mono text-[#c084fc] shrink-0">
                  {app.framework}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="app-portfolio-section"
      className="py-14 sm:py-24 text-white text-left scroll-mt-20 relative overflow-x-clip"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-12">
        {isHomePage ? (
          <>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <motion.span
                  initial={{ opacity: 0, y: 18, rotate: -10, scale: 0.85 }}
                  whileInView={{ opacity: 1, y: 0, rotate: -2.2, scale: 1 }}
                  whileHover={{ rotate: 1.5, scale: 1.05, y: -2 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ type: "spring", stiffness: 300, damping: 16, mass: 0.7 }}
                  className="font-hand text-xl sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block shadow-sm cursor-default"
                >
                  ios, android &amp; cross-platform
                </motion.span>
                <h2 className="font-display text-[38px] sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white text-balance">
                  App Development Portfolio
                </h2>
                <p className="text-zinc-300 text-xs sm:text-base leading-relaxed">
                  {APP_PORTFOLIO.length}+ native iOS, Android, React Native, and Flutter mobile applications — spanning fintech wallets, AI copilots, IoT hardware controllers, and real-time marketplaces.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 py-3 px-4 sm:px-5 bg-[#120A21] border border-purple-800/40 rounded-2xl shrink-0">
                <div>
                  <span className="text-[11px] text-purple-300 font-semibold uppercase tracking-wider block">
                    Mobile Stack
                  </span>
                  <span className="text-white font-mono font-bold text-sm tabular-nums">
                    React Native · Flutter · Swift
                  </span>
                </div>
                <div className="hidden sm:block w-px h-8 bg-purple-800/40" />
                <div>
                  <span className="text-[11px] text-purple-300 font-semibold uppercase tracking-wider block">
                    Shipped Builds
                  </span>
                  <span className="text-[#c084fc] font-mono font-bold text-sm tabular-nums">
                    {APP_PORTFOLIO.length}+ Mobile Apps
                  </span>
                </div>
              </div>
            </div>

            {renderShowcaseStage()}

            {onShowMore && (
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={onShowMore}
                  className="px-8 py-4 bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white rounded-full text-xs sm:text-sm font-bold tracking-wide transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_10px_30px_rgba(135,80,247,0.3)] whitespace-nowrap"
                >
                  <span>Explore All {APP_PORTFOLIO.length} App Case Studies</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {renderShowcaseStage()}

            {/* Full Searchable & Filterable App Archive Grid */}
            <div className="space-y-8 pt-6 border-t border-purple-900/40">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <span className="font-hand text-xl sm:text-2xl font-bold px-3.5 py-0.5 rounded bg-[#e9d5ff] text-[#120a22] inline-block -rotate-2 shadow-sm cursor-default">
                    production mobile builds
                  </span>
                  <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.95] text-white text-balance">
                    All {APP_PORTFOLIO.length} App Builds
                  </h2>
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    Click any mobile application card to inspect full-resolution app flows, architecture decisions, and measurable product results.
                  </p>
                </div>

                <div className="relative w-full md:w-[300px] shrink-0">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-300" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by stack, Flutter, AI..."
                    aria-label="Filter app development projects"
                    className="w-full min-h-[42px] pl-10 pr-8 py-2 text-xs bg-[#120A21] border border-purple-900/50 rounded-full focus:border-[#8750f7] focus:outline-none text-white placeholder:text-zinc-400"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear app filter"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white text-sm font-bold cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-nowrap sm:flex-wrap gap-2 border-b border-purple-900/40 pb-5 overflow-x-auto no-scrollbar -mx-1 px-1 [touch-action:pan-x_pan-y]">
                {categories.map((cat) => {
                  const count =
                    cat === "All"
                      ? APP_PORTFOLIO.length
                      : APP_PORTFOLIO.filter((a) => a.category === cat).length;
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer shrink-0 whitespace-nowrap border tabular-nums ${
                        isActive
                          ? "bg-gradient-to-r from-[#8750f7] to-purple-600 text-white border-purple-400/50"
                          : "bg-[#120A21] text-zinc-300 hover:text-white border-purple-900/45 hover:border-purple-500/70"
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>

              {filteredApps.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredApps.map((app, idx) => (
                    <motion.article
                      key={app.id}
                      initial={{ opacity: 0, y: 16 }}
                      {...(idx < 6
                        ? { animate: { opacity: 1, y: 0 } }
                        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: "some" } })}
                      transition={{ duration: 0.36, delay: (idx % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => openAppModal(app)}
                      data-cursor="inspect"
                      className="bg-[#120A21] border border-purple-900/45 hover:border-purple-400/75 rounded-2xl transition-all duration-200 flex flex-col justify-between group overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_36px_rgba(135,80,247,0.2)] cursor-pointer text-left"
                    >
                      <div>
                        {/* Device & Framework Top Bar */}
                        <div className="px-3.5 py-2.5 bg-[#07030e] border-b border-purple-900/40 flex items-center justify-between text-[10.5px] font-mono gap-2">
                          <div className="flex items-center gap-1.5 min-w-0 text-purple-200">
                            <Smartphone className="w-3.5 h-3.5 text-[#c084fc] shrink-0" />
                            <span className="font-bold text-white truncate">{app.framework}</span>
                            <span aria-hidden="true" className="text-purple-500">·</span>
                            <span className="truncate text-zinc-400">{app.platforms}</span>
                          </div>
                          <span className="text-emerald-400 font-bold shrink-0 tabular-nums">
                            {app.ratingMetric}
                          </span>
                        </div>

                        {/* App UI Showcase Frame */}
                        <div className="relative aspect-[16/10] bg-[#090414] border-b border-purple-900/40 overflow-hidden p-2 sm:p-3 flex items-center justify-center">
                          <img
                            src={app.image}
                            alt={`${app.title} mobile app screens`}
                            loading={idx < 9 ? "eager" : "lazy"}
                            decoding="async"
                            className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>

                        <div className="p-5 sm:p-6 space-y-3">
                          <div className="flex items-center flex-wrap gap-x-2 text-[11px] font-semibold">
                            <span className="text-[#c084fc] uppercase tracking-wider">
                              {app.category}
                            </span>
                            <span aria-hidden="true" className="text-purple-400/60">·</span>
                            <span className="text-[#34d399] font-mono tabular-nums">
                              {app.perfMetric}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-xl sm:text-2xl font-display font-black uppercase tracking-tight text-white group-hover:text-purple-300 transition-colors flex items-center justify-between gap-2">
                              <span>{app.title}</span>
                              <ArrowUpRight className="w-4 h-4 text-[#a855f7] opacity-80 group-hover:opacity-100 transition-all shrink-0" />
                            </h3>
                            <p className="text-xs text-purple-200/80 font-medium line-clamp-1 mt-0.5">
                              {app.tagline}
                            </p>
                          </div>

                          <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed line-clamp-3 min-h-[54px]">
                            {app.description}
                          </p>

                          <p className="text-[11px] font-mono text-zinc-400 pt-2 border-t border-purple-900/40 line-clamp-1">
                            {app.techStack.slice(0, 4).join(" · ")}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                        <span className="w-full py-2.5 px-4 bg-gradient-to-r from-[#8750f7] to-purple-600 group-hover:from-purple-500 group-hover:to-[#8750f7] text-white text-xs font-bold tracking-wide transition-colors rounded-full flex items-center justify-center gap-1.5 whitespace-nowrap">
                          <span>Inspect Screens &amp; Specs</span>
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center bg-[#120A21] border border-purple-900/40 rounded-2xl space-y-4">
                  <p className="text-sm text-zinc-300">
                    No mobile app builds matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#8750f7] hover:bg-purple-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Show All {APP_PORTFOLIO.length} Apps
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* App Screen Flow & Architecture Case Study Modal */}
      {activeModalApp && activeModalIndex !== null && typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#07030e]/95 backdrop-blur-2xl overflow-hidden select-none text-white">
            {/* Top Toolbar */}
            <div className="px-4 sm:px-8 py-3.5 bg-[#120a22] border-b border-purple-900/50 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8750f7] to-purple-700 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white truncate">
                      {activeModalApp.title}
                    </span>
                    <span className="text-[11px] font-mono text-purple-300 shrink-0">
                      · {activeModalApp.framework}
                    </span>
                  </div>
                  <span className="text-[11px] text-zinc-400 block truncate">
                    {activeModalApp.client} · {activeModalApp.platforms}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#180e2f] border border-purple-800/40 font-mono text-xs tabular-nums">
                  {activeModalIndex + 1} / {modalList.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveModalIndex(null)}
                  aria-label="Close app case study"
                  className="p-2 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-700/40 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body: Full Screen Showcase + Architecture Drawer */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8">
              <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Screen Flow Preview */}
                <div className="lg:col-span-7 bg-[#090414] border border-purple-500/35 rounded-2xl p-3 sm:p-5 relative">
                  <img
                    src={activeModalApp.image}
                    alt={activeModalApp.title}
                    className="w-full max-h-[62vh] object-contain mx-auto rounded-xl"
                  />

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModalIndex(
                          (activeModalIndex - 1 + modalList.length) % modalList.length
                        )
                      }
                      className="px-4 py-2 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-700/40 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev App</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveModalIndex((activeModalIndex + 1) % modalList.length)
                      }
                      className="px-4 py-2 rounded-full bg-[#180e2f] hover:bg-purple-900/60 border border-purple-700/40 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>Next App</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Engineering Specs & Case Study */}
                <div className="lg:col-span-5 bg-[#120a22] border border-purple-800/45 rounded-2xl p-5 sm:p-6 space-y-5 text-left">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#c084fc]">
                      <span>{activeModalApp.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-400">{activeModalApp.ratingMetric}</span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-black uppercase text-white mt-1">
                      {activeModalApp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mt-2">
                      {activeModalApp.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-purple-900/45 text-xs">
                    <div>
                      <span className="font-mono uppercase tracking-wider text-[10px] text-[#c084fc] font-bold block">
                        Product Challenge
                      </span>
                      <p className="text-zinc-300 leading-relaxed mt-0.5">
                        {activeModalApp.caseStudy.challenge}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono uppercase tracking-wider text-[10px] text-[#c084fc] font-bold block">
                        Architecture &amp; Engineering
                      </span>
                      <p className="text-zinc-300 leading-relaxed mt-0.5">
                        {activeModalApp.caseStudy.solution}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono uppercase tracking-wider text-[10px] text-emerald-400 font-bold block">
                        Measured Impact
                      </span>
                      <p className="text-white font-semibold leading-relaxed mt-0.5">
                        {activeModalApp.caseStudy.impact}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-purple-900/45">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-purple-300 font-bold">
                      <Layers className="w-3.5 h-3.5 text-[#c084fc]" />
                      <span>Tech Stack</span>
                    </div>
                    <p className="text-xs font-mono text-zinc-200">
                      {activeModalApp.techStack.join(" · ")}
                    </p>
                  </div>

                  {onRequestBuild && (
                    <button
                      type="button"
                      onClick={() => {
                        const targetApp = activeModalApp;
                        setActiveModalIndex(null);
                        onRequestBuild(
                          `Mobile App Build (${targetApp.framework})`,
                          `Hi Shakeeb, I'd like to discuss building an iOS/Android app similar to ${targetApp.title} (${targetApp.platforms}).`
                        );
                      }}
                      className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#8750f7] to-purple-600 hover:from-purple-500 hover:to-[#8750f7] text-white text-xs font-bold tracking-wide inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <span>Build a Similar App</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
