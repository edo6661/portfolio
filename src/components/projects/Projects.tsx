"use client"
import Image from 'next/image'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, ImageOff, RotateCcw, SearchX, SlidersHorizontal, Smartphone, Star, WifiOff, X } from 'lucide-react'
import GithubCorner from './GithubCorner'

export type Tech = "React" | "Vue" | "Flutter" | "Kotlin" | "Typescript" | "NextJS" | "CSS" | "Laravel" | "Go" | "Python" | "Java" | "SpringBoot" | "Express" | "PostgreSQL" | "MySQL" | "Docker" | "RabbitMQ" | "Prometheus"
const techs: Tech[] = ["React", "Vue", "Flutter", "Kotlin", "Typescript", "NextJS", "CSS", "Laravel", "Go", "Python", "Java", "SpringBoot", "Express", "PostgreSQL", "MySQL", "Docker", "RabbitMQ", "Prometheus"]
export type ProjectTech = {
  image: string
  title: string
  imageFilled: string
}

const projectTech: Record<Tech, ProjectTech> = {
  React: {
    image: "icons/techs/react.svg",
    imageFilled: "icons/techs/filled/react.svg",
    title: "React"
  },

  Vue: {
    image: "icons/techs/vue.svg",
    imageFilled: "icons/techs/filled/vue.svg",
    title: "Vue"
  },
  Flutter: {
    image: "icons/techs/flutter.svg",
    imageFilled: "icons/techs/filled/flutter.svg",
    title: "Flutter"
  },
  Kotlin: {
    image: "icons/techs/kotlin.svg",
    imageFilled: "icons/techs/filled/kotlin.svg",
    title: "Kotlin"
  },
  Typescript: {
    image: "icons/techs/typescript.svg",
    imageFilled: "icons/techs/filled/typescript.svg",
    title: "Typescript"
  },
  NextJS: {
    image: "icons/techs/nextjs.svg",
    imageFilled: "icons/techs/filled/nextjs.svg",
    title: "NextJS"
  },
  CSS: {
    image: "icons/techs/css.svg",
    imageFilled: "icons/techs/filled/css.svg",
    title: "CSS"
  },
  Laravel: {
    image: "icons/techs/laravel.svg",
    imageFilled: "icons/techs/filled/laravel.svg",
    title: "Laravel"
  },
  Go: {
    image: "icons/techs/go.svg",
    imageFilled: "/icons/techs/filled/go.png",
    title: "Go"
  },
  Python: {
    image: "icons/techs/python.svg",
    imageFilled: "/icons/techs/filled/python.png",
    title: "Python"
  },
  Java: {
    image: "icons/techs/java.svg",
    imageFilled: "/icons/techs/filled/java.png",
    title: "Java"
  },
  SpringBoot: {
    image: "icons/techs/springboot.svg",
    imageFilled: "/icons/techs/filled/springboot.png",
    title: "Spring Boot"
  },
  Express: {
    image: "icons/techs/express.svg",
    imageFilled: "/icons/techs/filled/express.svg",
    title: "Express"
  },
  PostgreSQL: {
    image: "icons/techs/postgresql.svg",
    imageFilled: "/icons/techs/filled/postgresql.svg",
    title: "PostgreSQL"
  },
  MySQL: {
    image: "icons/techs/mysql.svg",
    imageFilled: "/icons/techs/filled/mysql.svg",
    title: "MySQL"
  },
  Docker: {
    image: "icons/techs/docker.svg",
    imageFilled: "/icons/techs/filled/docker.svg",
    title: "Docker"
  },
  RabbitMQ: {
    image: "icons/techs/rabbitmq.svg",
    imageFilled: "/icons/techs/filled/rabbitmq.svg",
    title: "RabbitMQ"
  },
  Prometheus: {
    image: "icons/techs/prometheus.svg",
    imageFilled: "/icons/techs/filled/prometheus.svg",
    title: "Prometheus"
  }
}

export type FeaturedRank = 1 | 2 | 3 | 4
export type ProjectCategory = "Fullstack" | "Frontend"
export type DemoStatus = "offline" | "mobile"

export type Project = {
  image: string
  title: string
  category: ProjectCategory
  tech: Tech[]
  description: string
  highlights?: string[]
  featuredRank?: FeaturedRank
  demoStatus?: DemoStatus
  url?: string
  githubUrl: string,
  urlImagesDrive?: string
}
const initialProjects: Project[] = [
  {
    image: "/images/projects/nakama/1.png",
    title: "HRIS Nakama",
    category: "Fullstack",
    featuredRank: 1,
    tech: ["Go", "Python", "React", "Typescript", "CSS", "PostgreSQL", "Docker"],
    description: "Multi-tenant HRIS covering PPh 21 TER & BPJS payroll, geofenced biometric attendance, leave/KPI workflows, recruitment onboarding, and AI HR services.",
    highlights: [
      "Engineered a multi-tenant HRIS covering payroll (PPh 21 TER & BPJS), geofenced biometric attendance, leave/KPI workflows, and recruitment-to-employee onboarding.",
      "Implemented on-device TensorFlow.js face embeddings with backend cosine similarity matching, plus SSE for real-time updates.",
      "Applied Go Clean Architecture with PostgreSQL (pgvector) tenant isolation and Cloudflare R2 for secure document and media storage.",
      "Integrated Python FastAPI AI services (LangChain, LangGraph, RAG, Gemini) for CV parsing, document Q&A, and HR assistance.",
    ],
    url: "https://hris.edawg.my.id",
    githubUrl: "https://github.com/edo6661/nakama",
    urlImagesDrive: "https://hris.edawg.my.id",
  },
  {
    image: "/images/projects/kopinusa/1.png",
    title: "POS Kopi Nusa",
    category: "Fullstack",
    featuredRank: 2,
    tech: ["Java", "SpringBoot", "Vue", "Typescript", "Python", "CSS", "PostgreSQL", "Docker"],
    description: "Multi-branch F&B POS with visual table map, menu modifiers, Cash & QRIS checkout, thermal receipt printing, and an AI Store Manager Copilot.",
    highlights: [
      "Built a multi-branch F&B POS (Spring Boot 4, Vue 3.5, TypeScript, Pinia) with visual table map, menu modifiers, Cash & QRIS checkout, and thermal receipt printing.",
      "Enforced financial integrity via Rupiah tax/service charge math, blind shift reconciliation, Supervisor PIN-gated voids, and immutable stock mutation ledgers.",
      "Delivered an owner AI Store Manager Copilot (Python, FastAPI, LangGraph, LangChain, Gemini) with read-only SQL guardrails for safe analytics queries.",
    ],
    url: "https://pos.edawg.my.id/",
    githubUrl: "https://github.com/edo6661/fnb-pos",
    urlImagesDrive: "https://pos.edawg.my.id/",
  },
  {
    image: "/images/projects/lokakavling/1.png",
    title: "Property & Kavling Management Platform",
    category: "Fullstack",
    featuredRank: 3,
    tech: ["Express", "React", "Typescript", "CSS", "MySQL", "Docker"],
    description: "End-to-end property & kavling platform (LokaKavling) spanning unit inventory, sales pipelines, SPK construction payroll, tax compliance, and multi-portal RBAC.",
    highlights: [
      "Built an end-to-end property & kavling platform spanning unit inventory, sales pipelines, SPK construction/contractor payroll, and PPh Final & PPN compliance.",
      "Designed multi-portal access (internal, agent, bank, customer) with dynamic RBAC and real-time Socket.IO notifications.",
      "Automated document workflows including PDF generation, QR verification, and Excel exports for sales and construction operations.",
    ],
    url: "https://kavling.edawg.my.id/",
    githubUrl: "https://github.com/edo6661/lokakavling",
    urlImagesDrive: "https://kavling.edawg.my.id/",
  },
  {
    image: "/images/projects/nusawms/1.png",
    title: "NusaWMS",
    category: "Fullstack",
    featuredRank: 4,
    tech: ["Go", "React", "Typescript", "CSS", "PostgreSQL", "RabbitMQ", "Prometheus", "Docker"],
    description: "High-concurrency warehouse management system with a visual rack map, FEFO stock allocation, event-driven fulfillment, and an interactive Chaos Lab.",
    highlights: [
      "Built a warehouse management system (Go, PostgreSQL, React 19) with a visual rack map, inbound putaway, cycle counts, FEFO outbound orders, and an append-only stock ledger.",
      "Prevented overselling and deadlocks under concurrent orders using ordered row locks, capacity guards, and optimistic locking, verified with k6 and race-enabled integration tests.",
      "Implemented reliable messaging on RabbitMQ with a transactional outbox, idempotent inbox, publisher confirms, and dead-letter queue replay.",
      "Added a circuit breaker, structured logs with trace IDs, and Prometheus metrics, plus a Chaos Lab for running concurrency and failure scenarios live.",
    ],
    url: "https://wms.edawg.my.id/",
    githubUrl: "https://github.com/edo6661/nusawms",
    urlImagesDrive: "https://wms.edawg.my.id/",
  },
  {
    image: "/images/projects/edawg/xr/1.png",
    title: "XR Summit",
    category: "Frontend",
    tech: ["React", "CSS", "Typescript"],
    description: "Interactive event website built with React, Framer Motion, and Sanity Headless CMS for dynamic event content management.",
    highlights: [
      "Built a highly interactive event website utilizing React and Framer Motion.",
      "Integrated Sanity as a Headless CMS to enable dynamic and seamless content management for event details.",
    ],
    url: "https://xr-ruddy.vercel.app/",
    githubUrl: "https://github.com/edo6661/XR",
    urlImagesDrive: "https://xr-ruddy.vercel.app/",
  },
  {
    image: "/images/projects/edawg/lfk/1.png",
    title: "Lithium Fire Killer",
    category: "Fullstack",
    tech: ["React", "CSS", "Typescript"],
    description: "Modern interactive product website built with React and Framer Motion, integrated with YUKK Payment Gateway for online transactions.",
    highlights: [
      "Engineered a modern, interactive product website using React and Framer Motion for smooth UI animations.",
      "Integrated a secure Payment Gateway (YUKK) system to facilitate online transactions seamlessly.",
    ],
    url: "https://www.lithiumfirekiller.com/lfk-x-arkiv",
    githubUrl: "https://github.com/edo6661/Lithium-Fire-Killer-Feature",
    urlImagesDrive: "https://www.lithiumfirekiller.com/lfk-x-arkiv",
  },
  {
    image: "/images/projects/edawg/famindo/1.png",
    title: "PT. Famindo Alfa Spektrum Teknologi",
    category: "Fullstack",
    tech: ["React", "CSS", "Typescript"],
    description: "Responsive corporate website built with React and Framer Motion, integrated with Firebase backend services and a CMS platform.",
    highlights: [
      "Developed a responsive corporate website utilizing React and Framer Motion to highlight company services and portfolios.",
      "Integrated Firebase for backend services and a CMS platform to streamline content updates and data management.",
    ],
    url: "https://pt-fast-famindo-alfa-spektrum-tekno.vercel.app/",
    githubUrl: "https://github.com/edo6661/PT-FAST-Famindo-Alfa-Spektrum-Teknologi",
    urlImagesDrive: "https://pt-fast-famindo-alfa-spektrum-tekno.vercel.app/",
  },
  {
    image: "/images/projects/edawg/wma/1.jpg",
    title: "PT Warna Makmur Abadi",
    category: "Fullstack",
    demoStatus: "mobile",
    tech: ["Flutter"],
    description: "Flutter-based mobile application with Midtrans Payment Gateway integration, delivered according to MoU milestones.",
    highlights: [
      "Engineered a Flutter-based mobile application with Midtrans Payment Gateway integration.",
      "Managed project deliverables according to the MoU, ensuring timely delivery of high-value features.",
    ],
    url: "https://github.com/Rizz404/car_paint_client",
    githubUrl: "https://github.com/Rizz404/car_paint_server",
    urlImagesDrive: "https://drive.google.com/drive/folders/1MhZjOzsiq0awdpb0zRQ2x6aw15qRHxvR",
  },
  {
    image: "/images/projects/edawg/herbs/1.jpg",
    title: "PT Reoncy Indo Abadi",
    category: "Frontend",
    tech: ["CSS"],
    description: "Corporate web presence with SEO optimization, Google/Cloudflare/Vercel Analytics, and Cloudflare DNS & CDN management.",
    highlights: [
      "Implemented SEO strategies and configured Google, Cloudflare, & Vercel Analytics to track user behavior and traffic growth.",
      "Managed domain registration and DNS configuration via Cloudflare, ensuring security and fast content delivery (CDN).",
    ],
    url: "https://reoncy.com",
    githubUrl: "https://github.com/edo6661/herbs",
    urlImagesDrive: "https://drive.google.com/drive/folders/1uiczCe9zc5hmeKNXUvJmAkfi3eVQNfWL",
  },
  {
    image: "/images/projects/edawg/twinly/1.jpeg",
    title: "Twinly",
    category: "Frontend",
    tech: ["React", "CSS", "Typescript"],
    description: "Landing Page for Twinly",
    url: "https://twinly-tech-lp.vercel.app/",
    githubUrl: "https://github.com/edo6661/Twinly-Tech-LP",
    urlImagesDrive: "https://twinly-tech-lp.vercel.app/",
  },
  {
    image: "/images/projects/edawg/chat/1.jpg",
    title: "Consultant Landing Page",
    category: "Frontend",
    tech: ["CSS"],
    description: "Landing Page for Chat Consultant",
    url: "https://chat-app-vanilla.vercel.app/",
    githubUrl: "https://github.com/edo6661/chat-app-vanilla",
    urlImagesDrive: "https://drive.google.com/drive/folders/1jHC4WpqMK-uXcAdyEgAQ-haWY0V5olZ7",
  },


  {
    image: "/images/projects/edawg/film-kotlin/1.png",
    title: "App TMDB Movies",
    category: "Frontend",
    demoStatus: "mobile",
    tech: ["Kotlin"],
    description: "A movie app using the TMDB API",
    url: "https://github.com/edo6661/Movies_Android",
    githubUrl: "https://github.com/edo6661/Movies_Android",
    urlImagesDrive: "https://drive.google.com/drive/folders/1PdC3TsjJ9Nl_yGLbLAid5SZcCJNFW6Cn",
  },
  {
    image: "/images/projects/edawg/reoncy/1.png",
    title: "E-Commerce Palm Sugar",
    category: "Frontend",
    demoStatus: "mobile",
    tech: ["Flutter"],
    description: "Palm Sugar E-commerce",
    url: "https://github.com/edo6661/Palmers",
    githubUrl: "https://github.com/edo6661/Palmers",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/193SO99v8lhy2pLI8CIAL-eEgIv2MRJWd",
  },
  {
    image: "/images/projects/drawing.png",
    title: "Drawing",
    category: "Frontend",
    demoStatus: "offline",
    tech: ["React", "CSS", "Typescript", "NextJS"],
    description: "A drawing app",
    url: "https://mugi-canva.vercel.app/",
    githubUrl: "https://github.com/edo6661/MugiCanva",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/1Q8wEHI_5xImu-s670pS_XgBjEwy6LsUK",
  },
  {
    image: "/images/projects/tasks.png",
    title: "Tasks",
    category: "Frontend",
    tech: ["React", "CSS", "Typescript", "NextJS"],
    description: "A task management app",
    url: "https://task-assesment.vercel.app/",
    githubUrl: "https://github.com/edo6661/task-assesment",
    urlImagesDrive: "https://drive.google.com/drive/folders/1-Hd2hA9yXyP1l7Mi544FUSrWCPkaUks0",
  },
  {
    image: "/images/projects/edawg/bcf/1.jpg",
    title: "Lead Indonesia",
    category: "Frontend",
    demoStatus: "mobile",
    tech: ["Kotlin"],
    description: "Bangkit Capstone Project, Bakrie Center Foundation",
    url: "https://github.com/edo6661/bcf",
    githubUrl: "https://github.com/edo6661/bcf",
    urlImagesDrive: "https://drive.google.com/drive/folders/1W-wPTX5ASvQ7yHk1EIgY7hrHuUlaJb_y",
  },
  {
    image: "/images/projects/edawg/nike-clone/1.jpg",
    title: "Nike Clone",
    category: "Frontend",
    demoStatus: "offline",
    tech: ["React", "CSS", "Typescript", "NextJS"],
    description: "A static clone of the Nike website",
    url: "https://nike-clone-static.vercel.app/",
    githubUrl: "https://github.com/edo6661/nike-clone-static",
    urlImagesDrive: "https://drive.google.com/drive/folders/1NmTYghLkBuWG_exuR3lVoSBxj4cGTw0q",
  },
  {
    image: "/images/projects/edawg/anime/1.jpg",
    title: "Anime",
    category: "Frontend",
    tech: ["React", "CSS", "Typescript"],
    description: "An anime app using the Jikan API",
    url: "https://animebyaku-v1.vercel.app/",
    githubUrl: "https://github.com/edo6661/animebyaku-v1-verceled",
    urlImagesDrive: "https://drive.google.com/drive/folders/1cMyA6MFTTHeZTaZ3yetVmvSFCZ7EAtpG",
  },

  {
    image: "/images/projects/kawan-gym.png",
    title: "Gym Landing Page",
    category: "Frontend",
    tech: ["CSS"],
    description: "A static landing page for a gym",
    url: "https://kawan-gym.vercel.app/",
    githubUrl: "https://github.com/edo6661/kawangym",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/1qQVN83ev2joGszYL2CC6jhcvcrom5RY3",
  },
  {
    image: "/images/projects/elemes.png",
    title: "Cookie Page",
    category: "Frontend",
    tech: ["CSS"],
    description: "A static landing page for a cookie",
    url: "https://elemes-assesment.vercel.app/",
    githubUrl: "https://github.com/edo6661/elemes-assesment",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/1tloVdE69egRrhs8uAw_9m2EkBFYTK8fR",
  },
  {
    image: "/images/projects/edawg/country/1.jpg",
    title: "Find Country",
    category: "Frontend",
    tech: ["CSS", "NextJS", "React", "Typescript"],
    description: "A simple country app using the Rest Countries API",
    url: "https://country-ruby.vercel.app/",
    githubUrl: "https://github.com/edo6661/country",
    urlImagesDrive: "https://drive.google.com/drive/folders/1xnJ_KF3L3UHrbSerUptETO3dCcnC2qbh",
  },

  {
    image: "/images/projects/edawg/film-web/1.jpg",
    title: "Web TMDB Movies",
    category: "Frontend",
    tech: ["CSS", "React", "Typescript"],
    description: "A movie web using the TMDB API",
    url: "https://moviebyaku-v1.vercel.app/",
    githubUrl: "https://github.com/edo6661/moviebyaku-v1-verceled",
    urlImagesDrive: "https://drive.google.com/drive/folders/1hxEVQIm-0tIiJCKRyTsKEclBYC18W3oN",
  },
  {
    image: "/images/projects/edawg/e-surat/1.jpg",
    title: "E-Surat",
    category: "Fullstack",
    demoStatus: "offline",
    tech: ["CSS", "NextJS", "React", "Typescript"],
    description: "E-Surat is a web application for managing incoming,outgoing mail and printing letters",
    url: "https://surat-woad.vercel.app/",
    githubUrl: "https://github.com/edo6661/surat",
    urlImagesDrive: "https://drive.google.com/drive/folders/1G1DdaOyQlnuF8xyzcG-p0dqeCEX6_9W-",
  },

  {
    image: "/images/projects/edawg/alquran/1.jpg",
    title: "Al-Quran",
    category: "Frontend",
    tech: ["Vue", "CSS", "Typescript"],
    description: "A simple Al-Quran app using the Al-Quran API",
    url: "https://alquran-vue-1.vercel.app/",
    githubUrl: "https://github.com/edo6661/alquran-vue-1",
    urlImagesDrive: "https://drive.google.com/drive/folders/14xFlclXRQC2g8j4zJl4WK-EisOaAIa4-/",
  },
];

const initialTechs: Tech[] = [...techs]
const categories: ("All" | ProjectCategory)[] = ["All", "Fullstack", "Frontend"]

const TECH_GROUPS: { label: string; items: Tech[] }[] = [
  { label: "frontend", items: ["React", "Vue", "Typescript", "NextJS", "CSS"] },
  { label: "backend", items: ["Go", "Python", "Java", "SpringBoot", "Express", "Laravel"] },
  { label: "mobile", items: ["Flutter", "Kotlin"] },
  { label: "database", items: ["PostgreSQL", "MySQL"] },
  { label: "infra", items: ["Docker", "RabbitMQ", "Prometheus"] },
]

// Readable secondary text on dark panels (>= 4.5:1 on #011221), see DESIGN.md contrast notes.
const SOFT_TEXT = "text-[#8ba6c1]"
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange"

const assetSrc = (path: string) => (path.startsWith("/") ? path : `/${path}`)

const Projects = () => {
  const [selectedTech, setSelectedTech] = useState<Tech[]>(initialTechs)
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All")
  const [projects] = useState<Project[]>(initialProjects)

  const onChangeTech = (tech: Tech) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    )
  }
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory
      const matchesTech = project.tech.some((tech) => selectedTech.includes(tech))
      return matchesCategory && matchesTech
    })
  }, [projects, selectedTech, selectedCategory])
  const allSelected = selectedTech.length === techs.length
  const onAllSelected = () => {
    setSelectedTech(allSelected ? [] : [...techs])
  }
  const hasActiveFilters = !allSelected || selectedCategory !== "All"
  const onResetFilters = () => {
    setSelectedTech([...techs])
    setSelectedCategory("All")
  }

  return (
    <div className='text-secondary flex md:flex-row flex-col md:flex-1 min-h-[620px] items-stretch'>
      <h1 className='sr-only'>Projects by Muhammad Ridho</h1>
      <LeftSection
        selectedTech={selectedTech}
        onChangeTech={onChangeTech}
        allSelected={allSelected}
        onAllSelected={onAllSelected}
        selectedCategory={selectedCategory}
        onChangeCategory={setSelectedCategory}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={onResetFilters}
      />
      <RightSection
        filteredProjects={filteredProjects}
        totalProjects={projects.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={onResetFilters}
      />
    </div>
  )
}

const SectionHeader = ({ title }: { title: string }) => (
  <div className='flex gap-2 items-center px-4 py-2 border-b border-line w-full'>
    <Image
      src="/icons/arrow.svg"
      alt=""
      aria-hidden="true"
      width={12}
      height={12}
      style={{ width: 12, height: 12 }}
    />
    <span className='text-secondary-white'>{title}</span>
  </div>
)

const rowClass =
  "flex items-center gap-2.5 px-2 py-1.5 -mx-2 rounded-sm cursor-pointer text-sm transition-colors hover:bg-line/50 focus-within:ring-2 focus-within:ring-accent-orange"
const inputClass = "size-4 shrink-0 cursor-pointer accent-accent-green focus:outline-none"

const LeftSection = (
  { selectedTech, onChangeTech,
    allSelected, onAllSelected,
    selectedCategory, onChangeCategory,
    hasActiveFilters, onResetFilters
  }: {
    selectedTech: Tech[]
    onChangeTech: (tech: Tech) => void,
    allSelected: boolean,
    onAllSelected: () => void,
    selectedCategory: "All" | ProjectCategory,
    onChangeCategory: (category: "All" | ProjectCategory) => void
    hasActiveFilters: boolean
    onResetFilters: () => void
  }
) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isActive = (tech: Tech) => selectedTech.includes(tech)
  const activeCount =
    (allSelected ? 0 : selectedTech.length) + (selectedCategory !== "All" ? 1 : 0)

  return (
    <aside
      aria-label="Project filters"
      className='flex flex-col md:w-[220px] md:min-w-[220px] md:shrink-0 border-b md:border-b-0 md:border-r border-line'
    >
      <button
        type="button"
        onClick={() => setMobileOpen((v) => !v)}
        aria-expanded={mobileOpen}
        aria-controls="project-filter-panel"
        className={`md:hidden flex items-center justify-between gap-2 px-4 py-3 text-secondary-white hover:bg-line/40 transition-colors ${FOCUS_RING}`}
      >
        <span className='flex items-center gap-2'>
          <SlidersHorizontal className='size-4' aria-hidden="true" />
          filters{activeCount > 0 ? ` (${activeCount})` : ''}
        </span>
        <ChevronDown
          className={`size-4 transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <div
        id="project-filter-panel"
        className={`${mobileOpen ? 'flex' : 'hidden'} md:flex flex-col border-t md:border-t-0 border-line`}
      >
        <SectionHeader title="type" />
        <fieldset className='px-4 py-3 border-b border-line'>
          <legend className='sr-only'>Project type</legend>
          <div className='space-y-0.5'>
            {categories.map((category) => {
              const active = selectedCategory === category
              return (
                <label
                  key={category}
                  htmlFor={`cat-${category}`}
                  className={`${rowClass} ${active ? 'text-secondary-white' : SOFT_TEXT}`}
                >
                  <input
                    type='radio'
                    name='project-category'
                    id={`cat-${category}`}
                    checked={active}
                    onChange={() => onChangeCategory(category)}
                    className={inputClass}
                  />
                  <span>{category}</span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <SectionHeader title="tech-stack" />
        <fieldset className='px-4 py-3 space-y-4'>
          <legend className='sr-only'>Technology stack</legend>
          <label htmlFor='all' className={`${rowClass} ${allSelected ? 'text-secondary-white' : SOFT_TEXT}`}>
            <input
              type='checkbox'
              checked={allSelected}
              onChange={onAllSelected}
              id='all'
              className={inputClass}
            />
            <span>All</span>
          </label>
          {TECH_GROUPS.map((group) => (
            <div key={group.label} role="group" aria-label={group.label} className='space-y-0.5'>
              <p className='text-xs uppercase tracking-wider text-[#6f8aa5] mb-1' aria-hidden="true">
                {`// ${group.label}`}
              </p>
              {group.items.map((tech) => (
                <TechCheckbox
                  key={tech}
                  image={projectTech[tech].image}
                  isActive={isActive}
                  onChangeTech={onChangeTech}
                  tech={tech}
                />
              ))}
            </div>
          ))}
        </fieldset>

        {hasActiveFilters && (
          <div className='px-4 pb-4'>
            <button
              type="button"
              onClick={onResetFilters}
              className={`button text-xs py-1.5 px-3 flex items-center gap-1.5 ${FOCUS_RING}`}
            >
              <RotateCcw className='size-3' aria-hidden="true" />
              reset-filters
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}

export const TechCheckbox = (
  { image, tech, isActive, onChangeTech }: {
    image: string,
    tech: Tech,
    isActive: (tech: Tech) => boolean,
    onChangeTech: (tech: Tech) => void
  }
) => {
  const active = isActive(tech)
  return (
    <label
      htmlFor={tech}
      className={`${rowClass} ${active ? 'text-secondary-white' : SOFT_TEXT}`}
    >
      <input
        type='checkbox'
        id={tech}
        checked={active}
        onChange={() => onChangeTech(tech)}
        className={inputClass}
      />
      <Image
        src={assetSrc(image)}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        className={`size-5 object-contain transition-opacity ${active ? 'opacity-100' : 'opacity-60'}`}
      />
      <span>{tech}</span>
    </label>
  )
}

const DESC_PREVIEW_LENGTH = 100

const FEATURED_STYLES: Record<
  FeaturedRank,
  {
    label: string
    stars: number
    cardClass: string
    topBarClass: string
    badgeClass: string
    starClass: string
  }
> = {
  1: {
    label: "#1 flagship",
    stars: 3,
    cardClass:
      "border-accent-orange/70 ring-1 ring-accent-orange/25 bg-gradient-to-b from-accent-orange/[0.06] via-primary-light to-primary-light",
    topBarClass:
      "h-[3px] bg-gradient-to-r from-accent-orange via-[#ffd584] to-accent-orange",
    badgeClass: "border-accent-orange/70 bg-[#011627]/90 text-accent-orange",
    starClass: "fill-accent-orange text-accent-orange",
  },
  2: {
    label: "#2 featured",
    stars: 2,
    cardClass:
      "border-accent-green/55 bg-gradient-to-b from-accent-green/[0.04] via-primary-light to-primary-light",
    topBarClass:
      "h-[2px] bg-gradient-to-r from-accent-green/90 via-accent-green/50 to-accent-green/20",
    badgeClass: "border-accent-green/60 bg-[#011627]/90 text-accent-green",
    starClass: "fill-accent-green text-accent-green",
  },
  3: {
    label: "#3 featured",
    stars: 1,
    cardClass: "border-accent-purple/45 bg-primary-light",
    topBarClass:
      "h-[2px] bg-gradient-to-r from-accent-purple/75 to-accent-purple/20",
    badgeClass: "border-accent-purple/50 bg-[#011627]/90 text-accent-purple",
    starClass: "fill-accent-purple text-accent-purple",
  },
  4: {
    label: "#4 featured",
    stars: 1,
    cardClass: "border-secondary-blue/60 bg-primary-light",
    topBarClass:
      "h-[2px] bg-gradient-to-r from-[#9aa8ff]/75 to-[#9aa8ff]/20",
    badgeClass: "border-[#9aa8ff]/50 bg-[#011627]/90 text-[#9aa8ff]",
    starClass: "fill-[#9aa8ff] text-[#9aa8ff]",
  },
}

const CategoryBadge = ({ category }: { category: ProjectCategory }) => {
  const isFullstack = category === "Fullstack"
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-normal tracking-wide shrink-0 ${
        isFullstack
          ? "border-secondary-blue/50 bg-secondary-blue/15 text-[#9aa8ff]"
          : "border-line bg-[#011627]/75 text-[#5fc0c3]"
      }`}
    >
      {category.toLowerCase()}
    </span>
  )
}

const DEMO_STATUS_META: Record<
  DemoStatus,
  {
    badgeLabel: string
    footerNote: string
    modalNote: string
    badgeClass: string
    noticeClass: string
  }
> = {
  offline: {
    badgeLabel: "prod offline",
    footerNote: "live demo unavailable",
    modalNote:
      "Live deployment is unavailable — view source on GitHub or preview assets on Google Drive.",
    badgeClass: "border-accent-pink/60 text-accent-pink",
    noticeClass: "border-accent-pink/40 bg-accent-pink/10 text-accent-pink",
  },
  mobile: {
    badgeLabel: "mobile app",
    footerNote: "no web demo",
    modalNote:
      "Mobile application — view source on GitHub or screenshots on Google Drive.",
    badgeClass: "border-[#8ba6c1]/60 text-secondary-white",
    noticeClass: "border-line bg-[#011627]/60 text-secondary-white",
  },
}

const DemoStatusBadge = ({
  status,
  className = "",
}: {
  status: DemoStatus
  className?: string
}) => {
  const meta = DEMO_STATUS_META[status]
  const Icon = status === "offline" ? WifiOff : Smartphone
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border bg-[#011627]/90 px-2.5 py-0.5 text-xs font-medium tracking-wide ${meta.badgeClass} ${className}`}
    >
      <Icon className="size-3" aria-hidden="true" />
      <span>{meta.badgeLabel}</span>
    </span>
  )
}

const FeaturedBadge = ({
  rank,
  className = "",
}: {
  rank: FeaturedRank
  className?: string
}) => {
  const style = FEATURED_STYLES[rank]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide backdrop-blur-sm ${style.badgeClass} ${className}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: style.stars }).map((_, idx) => (
          <Star key={idx} className={`size-3 ${style.starClass}`} />
        ))}
      </span>
      <span>{style.label}</span>
    </span>
  )
}

/** Thumbnail with a generated SVG-style fallback if the image fails to load. */
const ProjectThumb = ({
  project,
  className,
  width,
  height,
  priority = false,
}: {
  project: Project
  className: string
  width: number
  height: number
  priority?: boolean
}) => {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${project.title} preview unavailable`}
        className={`${className} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#011627] to-[#010C15] border-b border-line`}
      >
        <ImageOff className="size-8 text-[#6f8aa5]" aria-hidden="true" />
        <span className={`text-xs ${SOFT_TEXT}`}>{`// preview unavailable`}</span>
      </div>
    )
  }
  return (
    <Image
      src={project.image}
      width={width}
      height={height}
      className={className}
      alt={`${project.title} screenshot`}
      priority={priority}
      unoptimized={project.image.endsWith('.svg')}
      onError={() => setFailed(true)}
    />
  )
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

const RightSection = (
  { filteredProjects, totalProjects, hasActiveFilters, onResetFilters }: {
    filteredProjects: Project[]
    totalProjects: number
    hasActiveFilters: boolean
    onResetFilters: () => void
  }
) => {
  const isNotEmpty = filteredProjects.length > 0;
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const openModal = (project: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger
    setModalProject(project)
  }

  useEffect(() => {
    if (!modalProject) return
    const trigger = triggerRef.current
    closeRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProject(null)
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      trigger?.focus()
    }
  }, [modalProject])

  return (
    <div className='flex flex-col flex-1 min-w-0 min-h-full'>
      <div className='flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2 border-b border-line text-sm'>
        <p role="status" aria-live="polite" className={SOFT_TEXT}>
          showing <span className='text-secondary-white'>{filteredProjects.length}</span> of {totalProjects} projects
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className={`hidden md:inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs text-secondary-white underline underline-offset-2 hover:opacity-80 transition-opacity ${FOCUS_RING}`}
          >
            <RotateCcw className='size-3' aria-hidden="true" />
            reset-filters
          </button>
        )}
      </div>

      {isNotEmpty && (
        <ul className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 p-4 sm:p-6 auto-rows-fr list-none'>
          {filteredProjects.map((project, i) => {
            const hasDetails =
              Boolean(project.highlights?.length) ||
              project.description.length > DESC_PREVIEW_LENGTH
            const featured = project.featuredRank
              ? FEATURED_STYLES[project.featuredRank]
              : null
            const highlightCount = project.highlights?.length ?? 0

            return (
              <li
                key={project.title}
                className={`border rounded-md relative flex flex-col w-full h-full overflow-hidden ${featured
                    ? featured.cardClass
                    : 'border-line bg-primary-light'
                  }`}
              >
                {featured && (
                  <div
                    className={`absolute top-0 inset-x-0 z-10 pointer-events-none ${featured.topBarClass}`}
                    aria-hidden="true"
                  />
                )}
                <div className='relative'>
                  <a
                    target='_blank'
                    rel='noreferrer'
                    href={project.urlImagesDrive}
                    aria-label={`Open ${project.title} preview (opens in new tab)`}
                    className={`block ${FOCUS_RING}`}
                  >
                    <ProjectThumb
                      project={project}
                      width={400}
                      height={200}
                      className='object-cover w-full h-[180px] sm:h-[200px]'
                      priority={i < 3}
                    />
                  </a>
                  <GithubCorner url={project.githubUrl} label={project.title} />
                  {project.featuredRank && (
                    <div className='absolute bottom-2.5 left-2.5 z-10 pointer-events-none'>
                      <FeaturedBadge rank={project.featuredRank} />
                    </div>
                  )}
                </div>
                <div className='flex flex-col gap-4 py-5 px-4 sm:px-5 flex-1'>
                  <div className="flex flex-col gap-3">
                    <div className='flex items-center justify-between gap-2'>
                      <h2 className='line-clamp-1 text-lg font-medium text-secondary-white'>
                        {project.title}
                      </h2>
                      <CategoryBadge category={project.category} />
                    </div>
                    <ul aria-label="Tech stack" className='flex flex-wrap items-center gap-2 list-none'>
                      {project.tech.map((tech) => (
                        <li key={tech} title={projectTech[tech].title}>
                          <Image
                            src={assetSrc(projectTech[tech].imageFilled)}
                            width={20}
                            height={20}
                            className='size-5 object-contain'
                            alt={projectTech[tech].title}
                          />
                        </li>
                      ))}
                    </ul>
                    <div className='min-h-[5.25rem]'>
                      <p className={`font-light text-base leading-relaxed line-clamp-3 ${SOFT_TEXT}`}>
                        {project.description}
                      </p>
                      {hasDetails && (
                        <button
                          type="button"
                          onClick={(e) => openModal(project, e.currentTarget)}
                          aria-label={`Show details for ${project.title}`}
                          aria-haspopup="dialog"
                          className={`mt-1.5 rounded-sm text-sm text-secondary-white underline underline-offset-2 hover:opacity-80 transition-opacity ${FOCUS_RING}`}
                        >
                          {highlightCount > 0 ? `show more · ${highlightCount} highlights` : 'show more'}
                        </button>
                      )}
                    </div>
                  </div>
                  <div className={`mt-auto flex flex-wrap items-center gap-2 ${project.demoStatus ? 'justify-between' : 'justify-end'}`}>
                    {project.demoStatus ? (
                      <>
                        <DemoStatusBadge status={project.demoStatus} />
                        <div className='flex items-center gap-2'>
                          {project.urlImagesDrive && project.urlImagesDrive !== project.url && (
                            <a
                              target='_blank'
                              rel='noreferrer'
                              href={project.urlImagesDrive}
                              aria-label={`${project.title} preview on Google Drive (opens in new tab)`}
                              className='button text-xs py-1.5 px-3'
                            >
                              drive
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              target='_blank'
                              rel='noreferrer'
                              href={project.githubUrl}
                              aria-label={`${project.title} source on GitHub (opens in new tab)`}
                              className='button text-xs py-1.5 px-3'
                            >
                              github
                            </a>
                          )}
                        </div>
                      </>
                    ) : (
                      <a target='_blank' rel='noreferrer' href={project.url}
                        aria-label={`View ${project.title} live (opens in new tab)`}
                        className='button block'
                      >
                        view-project
                      </a>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {!isNotEmpty && (
        <div className='flex flex-col items-center justify-center text-center gap-3 flex-1 px-6 py-16'>
          <SearchX className='size-10 text-[#6f8aa5]' aria-hidden="true" />
          <p className='text-secondary-white text-lg'>No projects match these filters</p>
          <p className={`text-sm max-w-xs ${SOFT_TEXT}`}>
            Try a different tech stack or project type, or reset the filters to see all {totalProjects} projects.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className={`button flex items-center gap-2 mt-1 ${FOCUS_RING}`}
          >
            <RotateCcw className='size-4' aria-hidden="true" />
            reset-filters
          </button>
        </div>
      )}

      {modalProject && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center p-4'
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-desc-title"
        >
          <button
            type="button"
            aria-label="Close description"
            tabIndex={-1}
            className='absolute inset-0 bg-black/60'
            onClick={() => setModalProject(null)}
          />
          <div
            ref={dialogRef}
            className='relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col border border-line bg-primary-light rounded-md shadow-xl overflow-hidden'
          >
            <div className='relative shrink-0'>
              <ProjectThumb
                project={modalProject}
                width={800}
                height={400}
                className='object-cover w-full h-[160px] sm:h-[200px]'
              />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setModalProject(null)}
                className={`absolute top-3 right-3 size-8 flex items-center justify-center rounded-sm bg-primary-dark/90 border border-line text-[#8ba6c1] hover:text-secondary-white transition-colors ${FOCUS_RING}`}
                aria-label="Close"
              >
                <X className='size-4' aria-hidden="true" />
              </button>
            </div>

            <div className='p-4 sm:p-6 flex flex-col gap-4 overflow-y-auto min-h-0 bg-primary-light'>
              <div className='flex flex-col gap-3'>
                <div className='flex flex-wrap items-center gap-3'>
                  <h2 id="project-desc-title" className='text-secondary-white font-medium text-xl'>
                    {modalProject.title}
                  </h2>
                  <CategoryBadge category={modalProject.category} />
                  {modalProject.featuredRank && (
                    <FeaturedBadge rank={modalProject.featuredRank} />
                  )}
                  {modalProject.demoStatus && (
                    <DemoStatusBadge status={modalProject.demoStatus} />
                  )}
                </div>
                <ul className='flex flex-wrap gap-2 list-none' aria-label="Tech stack">
                  {modalProject.tech.map((tech) => (
                    <li
                      key={tech}
                      className='flex items-center gap-2 border border-line rounded-sm px-2 py-1'
                    >
                      <Image
                        src={assetSrc(projectTech[tech].imageFilled)}
                        width={20}
                        height={20}
                        alt=""
                        aria-hidden="true"
                      />
                      <span className={`text-sm ${SOFT_TEXT}`}>{projectTech[tech].title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className={`font-light text-base leading-relaxed ${SOFT_TEXT}`}>
                {modalProject.description}
              </p>

              {modalProject.highlights && modalProject.highlights.length > 0 && (
                <ul className={`space-y-2 text-sm leading-relaxed list-disc pl-5 ${SOFT_TEXT}`}>
                  {modalProject.highlights.map((item) => (
                    <li key={item} className='font-light marker:text-secondary-white/50'>
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {modalProject.demoStatus && (
                <div className={`rounded-sm border px-3 py-2 text-xs ${DEMO_STATUS_META[modalProject.demoStatus].noticeClass}`}>
                  {DEMO_STATUS_META[modalProject.demoStatus].modalNote}
                </div>
              )}

              <div className='flex flex-wrap items-center justify-end gap-3 pt-2'>
                {modalProject.githubUrl && (
                  <a
                    target='_blank'
                    rel='noreferrer'
                    href={modalProject.githubUrl}
                    className={modalProject.demoStatus ? 'button block' : `rounded-sm text-sm text-[#8ba6c1] underline underline-offset-2 hover:text-secondary-white transition-colors ${FOCUS_RING}`}
                  >
                    github
                  </a>
                )}
                {modalProject.demoStatus ? (
                  modalProject.urlImagesDrive && modalProject.urlImagesDrive !== modalProject.url && (
                    <a
                      target='_blank'
                      rel='noreferrer'
                      href={modalProject.urlImagesDrive}
                      className='button block'
                    >
                      drive
                    </a>
                  )
                ) : (
                  modalProject.url && (
                    <a
                      target='_blank'
                      rel='noreferrer'
                      href={modalProject.url}
                      className='button block'
                    >
                      view-project
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects
