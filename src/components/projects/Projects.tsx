"use client"
import Image from 'next/image'
import React, { useEffect, useMemo, useState } from 'react'
import { Smartphone, Star, WifiOff } from 'lucide-react'
import GithubCorner from './GithubCorner'

export type Tech = "React" | "Vue" | "Flutter" | "Kotlin" | "Typescript" | "NextJS" | "CSS" | "Laravel" | "Go" | "Python" | "Java" | "SpringBoot" | "Express"
const techs: Tech[] = ["React", "Vue", "Flutter", "Kotlin", "Typescript", "NextJS", "CSS", "Laravel", "Go", "Python", "Java", "SpringBoot", "Express"]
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
  }
}

export type FeaturedRank = 1 | 2 | 3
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
    title: "Nakama HRIS",
    category: "Fullstack",
    featuredRank: 1,
    tech: ["Go", "Python", "React", "Typescript", "CSS"],
    description: "Multi-tenant Indonesian HRIS covering end-to-end recruitment, attendance, payroll, and performance, paired with a dedicated Python AI service routed through a Go API gateway.",
    highlights: [
      "Recruitment lifecycle: manpower request → public careers portal & CV apply → Kanban hiring pipeline → offering letter PDF → employee onboarding",
      "Master data & RBAC: company, branch, department, and position management with strict tenant isolation and role-based access (including payroll restrictions)",
      "Attendance & leave: face recognition + GPS geofencing, automated ALPHA cron (23:59 WIB), leave ledger, and attendance correction requests",
      "Payroll & compliance: PPh 21 TER (PP 58/2023), BPJS caps, formula snapshot per period, and payslip PDF generation",
      "Analytics & performance: workforce, attendance, and payroll reports/exports, plus quarterly team KPIs",
      "AI for HR (Python / FastAPI, LangChain / LangGraph via Go gateway): CV auto-fill, document RAG, and an RBAC-aware guarded HR chatbot",
    ],
    url: "https://hris.edawg.my.id",
    githubUrl: "https://github.com/edo6661/nakama",
    urlImagesDrive: "https://hris.edawg.my.id",
  },
  {
    image: "/images/projects/kopinusa/1.png",
    title: "KopiNusa POS",
    category: "Fullstack",
    featuredRank: 2,
    tech: ["Java", "SpringBoot", "Vue", "Typescript", "Python", "CSS"],
    description: "Multi-branch Indonesian F&B Point of Sale and AI Back-Office Copilot powered by a Java 25 / Spring Boot 4.2 core and a LangGraph read-only SQL analytics service.",
    highlights: [
      "POS counter & table map: modifier modal, SQL cross-sell, OPEN_BILL table management, Cash & simulated QRIS checkout, and 58mm/80mm thermal receipts",
      "Financial integrity: whole-integer IDR math (Math.round per step), Dine-In 5% Service Charge, PB1 10%, and Supervisor PIN-gated discounts (>15%) & voids",
      "Shift & inventory ledger: blind shift cash reconciliation blocking OPEN_BILL close, immutable stock mutation ledger, opname variance, and HMAC-SHA256 webhook logs",
      "Owner analytics (Asia/Jakarta WIB): 30-day revenue, HPP/COGS, gross profit, anomaly signals, and Excel/PDF exports",
      "AI Store Manager Copilot (Python / FastAPI + LangGraph + sqlglot): read-only SELECT-only SQL analytics with automatic branch_id scoping via Spring Boot gateway",
    ],
    url: "https://pos.edawg.my.id/",
    githubUrl: "https://github.com/edo6661/fnb-pos",
    urlImagesDrive: "https://pos.edawg.my.id/",
  },
  {
    image: "/images/projects/lokakavling/1.png",
    title: "LokaKavling",
    category: "Fullstack",
    featuredRank: 3,
    tech: ["Express", "React", "Typescript", "CSS"],
    description: "End-to-end Indonesian property developer ERP covering kavling inventory, sales, SPK construction, tax, and dedicated Agent, Bank, and Customer portals.",
    highlights: [
      "Kavling & sales: cluster site plan, unit booking, and cash / installment / KPR payment schemes",
      "SPK & construction: mandor and pengawas workflows, termin disbursement, kasbon, and worker payroll",
      "Finance & tax: payment approval, PPh Final, PPN, agent commissions, notary fees, and KPR bank disbursement",
      "Multi-portal RBAC: 9 roles across internal ERP, agent portal, bank view, and customer self-service",
      "Documents & demo: SPR/PDF with QR verification, bilingual ID/EN UI, and 1-click role switcher",
    ],
    url: "https://kavling.edawg.my.id/",
    githubUrl: "https://github.com/edo6661/lokakavling",
    urlImagesDrive: "https://kavling.edawg.my.id/",
  },
  {
    image: "/images/projects/edawg/lfk/1.png",
    title: "Lithium Fire Killer",
    category: "Fullstack",
    tech: ["React", "CSS", "Typescript"],
    description: "Payment Gateway Integration for Lithium Fire Killer",
    url: "https://www.lithiumfirekiller.com/lfk-x-arkiv",
    githubUrl: "https://github.com/edo6661/Lithium-Fire-Killer-Feature",
    urlImagesDrive: "https://www.lithiumfirekiller.com/lfk-x-arkiv",
  },
  {
    image: "/images/projects/edawg/famindo/1.png",
    title: "Famindo",
    category: "Frontend",
    tech: ["React", "CSS", "Typescript"],
    description: "Landing Page for Famindo",
    url: "https://pt-fast-famindo-alfa-spektrum-tekno.vercel.app/",
    githubUrl: "https://github.com/edo6661/PT-FAST-Famindo-Alfa-Spektrum-Teknologi",
    urlImagesDrive: "https://pt-fast-famindo-alfa-spektrum-tekno.vercel.app/",
  },
  {
    image: "/images/projects/edawg/xr/1.png",
    title: "XR",
    category: "Frontend",
    tech: ["React", "CSS", "Typescript"],
    description: "Landing Page for XR",
    url: "https://xr-ruddy.vercel.app/",
    githubUrl: "https://github.com/edo6661/XR",
    urlImagesDrive: "https://xr-ruddy.vercel.app/",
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
    githubUrl: "https://github.com/edo6661/animebyaku-v1-verceled",
    urlImagesDrive: "https://drive.google.com/drive/folders/1hxEVQIm-0tIiJCKRyTsKEclBYC18W3oN",
  },
  {
    image: "/images/projects/edawg/herbs/1.jpg",
    title: "Palm Sugar Landing Page",
    category: "Frontend",
    tech: ["CSS"],
    description: "A static landing page for a palm Sugar",
    url: "https://reoncy.com",
    githubUrl: "https://github.com/edo6661/herbs",
    urlImagesDrive: "https://drive.google.com/drive/folders/1uiczCe9zc5hmeKNXUvJmAkfi3eVQNfWL",
  },
  {
    image: "/images/projects/edawg/wma/1.jpg",
    title: "Paint Car",
    category: "Fullstack",
    demoStatus: "mobile",
    tech: ["Flutter"],
    description: "Paint Car is a mobile application for painting cars",
    url: "https://github.com/Rizz404/car_paint_client",
    githubUrl: "https://github.com/Rizz404/car_paint_server",
    urlImagesDrive: "https://drive.google.com/drive/folders/1MhZjOzsiq0awdpb0zRQ2x6aw15qRHxvR",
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

const initialTechs: Tech[] = ["React", "Vue", "Flutter", "Kotlin", "Typescript", "NextJS", "CSS", "Laravel", "Go", "Python", "Java", "SpringBoot", "Express"]
const categories: ("All" | ProjectCategory)[] = ["All", "Fullstack", "Frontend"]

const Projects = () => {
  const [selectedTech, setSelectedTech] = useState<Tech[]>(initialTechs)
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All")
  const [projects] = useState<Project[]>(initialProjects)

  const onChangeTech = (tech: Tech) => {
    if (selectedTech.includes(tech)) {
      setSelectedTech(selectedTech.filter((t) => t !== tech))
    } else {
      setSelectedTech([...selectedTech, tech])
    }
  }
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory
      const matchesTech = project.tech.some((tech) => selectedTech.includes(tech))
      return matchesCategory && matchesTech
    })
  }, [projects, selectedTech, selectedCategory])
  const allSelected = useMemo(() => selectedTech.length === techs.length, [selectedTech])
  const onAllSelected = () => {
    if (allSelected) {
      setSelectedTech([])
    } else {
      setSelectedTech(techs)
    }
  }


  return (
    <div className='text-secondary flex md:flex-row flex-col md:flex-1 min-h-[620px] items-stretch'>
      <LeftSection
        selectedTech={selectedTech}
        onChangeTech={onChangeTech}
        allSelected={allSelected}
        onAllSelected={onAllSelected}
        selectedCategory={selectedCategory}
        onChangeCategory={setSelectedCategory}
      />
      <RightSection
        filteredProjects={filteredProjects}

      />
    </div>
  )
}

const LeftSection = (
  { selectedTech, onChangeTech,
    allSelected, onAllSelected,
    selectedCategory, onChangeCategory
  }: {
    selectedTech: Tech[]
    onChangeTech: (tech: Tech) => void,
    allSelected: boolean,
    onAllSelected: () => void,
    selectedCategory: "All" | ProjectCategory,
    onChangeCategory: (category: "All" | ProjectCategory) => void
  }
) => {
  const isActive = (tech: Tech) => selectedTech.includes(tech)
  return (
    <div className='flex flex-col min-w-[200px] border-r border-line '>
      <div className='flex gap-2 items-center px-4 py-2 border-b border-line w-full'>
        <Image
          src="icons/arrow.svg"
          alt="Arrow"
          width={12}
          height={12}
          style={{
            width: 12,
            height: 12,
          }}
        />
        <span className='text-secondary-white'>
          type
        </span>
      </div>
      <div className='space-y-3 px-4 py-3 border-b border-line'>
        {categories.map((category) => {
          const active = selectedCategory === category
          return (
            <label
              key={category}
              htmlFor={`cat-${category}`}
              className={`flex items-center gap-3 cursor-pointer text-sm ${active ? 'text-secondary-white' : 'text-secondary'}`}
            >
              <input
                type='radio'
                name='project-category'
                id={`cat-${category}`}
                checked={active}
                onChange={() => onChangeCategory(category)}
              />
              <span>{category}</span>
            </label>
          )
        })}
      </div>
      <div className='flex gap-2 items-center px-4 py-2 border-b border-line w-full'>
        <Image
          src="icons/arrow.svg"
          alt="Arrow"
          width={12}
          height={12}
          style={{
            width: 12,
            height: 12,
          }}
        />
        <span className='text-secondary-white'>
          projects
        </span>
      </div>
      <div className='space-y-4 px-4 py-2 md:border-none border-b border-line'>
        <div className='flex items-center gap-2'>
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <input type='checkbox'
                checked={allSelected}
                onChange={onAllSelected}
                id='all'
              />


            </div>
            <label
              htmlFor='all'
              className={`text-sm ${allSelected ? 'text-secondary-white' : 'text-secondary'}`}>
              All
            </label>

          </div>
        </div>
        {techs.map((tech, i) => (
          <TechCheckbox
            key={i}
            image={projectTech[tech].image}
            isActive={isActive}
            onChangeTech={onChangeTech}
            tech={tech}

          />

        ))}
      </div>
    </div>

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
  return <div className='flex items-center gap-2'>
    <div className="flex gap-4 items-center">
      <div className="flex items-center gap-2">
        <input type='checkbox'
          id={tech}
          checked={isActive(tech)}
          onChange={() => onChangeTech(tech)}
        />
        <Image
          src={image}
          alt={tech}
          width={20}
          height={20}
        />
      </div>
      <label
        htmlFor={tech}
        className={`text-sm ${isActive(tech) ? 'text-secondary-white' : 'text-secondary'}`}>
        {tech}
      </label>

    </div>
  </div>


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
      "border-accent-orange/80 ring-1 ring-accent-orange/30 bg-gradient-to-b from-accent-orange/[0.07] via-primary-light to-primary-light shadow-[0_0_28px_-6px_rgba(254,165,95,0.42)]",
    topBarClass:
      "h-[3px] bg-gradient-to-r from-accent-orange via-[#ffd584] to-accent-orange",
    badgeClass:
      "border-accent-orange/70 bg-[#011627]/90 text-accent-orange shadow-[0_0_12px_rgba(254,165,95,0.28)]",
    starClass: "fill-accent-orange text-accent-orange",
  },
  2: {
    label: "#2 featured",
    stars: 2,
    cardClass:
      "border-accent-green/60 bg-gradient-to-b from-accent-green/[0.04] via-primary-light to-primary-light shadow-[0_0_20px_-8px_rgba(67,217,173,0.28)]",
    topBarClass:
      "h-[2px] bg-gradient-to-r from-accent-green/90 via-accent-green/50 to-accent-green/20",
    badgeClass:
      "border-accent-green/60 bg-[#011627]/90 text-accent-green",
    starClass: "fill-accent-green text-accent-green",
  },
  3: {
    label: "#3 featured",
    stars: 1,
    cardClass:
      "border-accent-purple/45 shadow-[0_0_16px_-8px_rgba(201,139,223,0.2)]",
    topBarClass:
      "h-[2px] bg-gradient-to-r from-accent-purple/75 to-accent-purple/20",
    badgeClass:
      "border-accent-purple/50 bg-[#011627]/90 text-accent-purple",
    starClass: "fill-accent-purple text-accent-purple",
  },
}

const CategoryBadge = ({ category }: { category: ProjectCategory }) => {
  const isFullstack = category === "Fullstack"
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-[11px] font-normal tracking-wide shrink-0 ${
        isFullstack
          ? "border-secondary-blue/50 bg-secondary-blue/15 text-[#9aa8ff]"
          : "border-line bg-[#011627]/75 text-secondary-green"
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
    badgeClass: "border-secondary/60 text-secondary-white",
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
      className={`inline-flex items-center gap-1.5 rounded-full border bg-[#011627]/90 px-2.5 py-0.5 text-[11px] font-medium tracking-wide backdrop-blur-sm ${meta.badgeClass} ${className}`}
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
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide backdrop-blur-sm ${style.badgeClass} ${className}`}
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

const RightSection = (
  { filteredProjects }: {
    filteredProjects: Project[]
  }
) => {
  const isNotEmpty = filteredProjects.length > 0;
  const [modalProject, setModalProject] = useState<Project | null>(null)

  useEffect(() => {
    if (!modalProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProject(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [modalProject])

  return (
    <div className='flex flex-col flex-1 min-h-full '>
      {/* <div className='md:flex hidden gap-2 items-center border-b border-line'>
        <span className='px-4 py-2 border-r border-line'>
          all;
        </span>
      </div> */}

      {isNotEmpty && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 auto-rows-fr'
        >
          {filteredProjects.map((project, i) => {
            const hasDetails =
              Boolean(project.highlights?.length) ||
              project.description.length > DESC_PREVIEW_LENGTH
            const featured = project.featuredRank
              ? FEATURED_STYLES[project.featuredRank]
              : null

            return (
              <div
                key={i}
                className={`border rounded-md relative flex flex-col w-full h-full overflow-hidden transition-shadow ${featured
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
                <GithubCorner
                  url={project.githubUrl}
                />
                <div className='absolute top-2.5 left-2.5 z-10 flex flex-wrap items-center gap-1.5 max-w-[calc(100%-84px)] rounded-md border border-[#1e2d3d]/80 bg-[#011627]/80 px-2 py-1.5 backdrop-blur-sm pointer-events-none'>
                  {project.tech.map((tech, idx) => (
                    <Image
                      key={idx}
                      src={projectTech[tech].imageFilled}
                      width={20}
                      height={20}
                      className='size-5 object-contain'
                      alt={projectTech[tech].title}
                      priority={i < 3}
                    />
                  ))}
                </div>
                <div className='relative'>
                  <a target='_blank' href={project.urlImagesDrive}>
                    <Image
                      src={project.image}
                      width={200}
                      height={200}
                      className='object-cover w-full max-h-[200px] min-h-[200px]'
                      alt={project.title}
                      priority={i < 3}
                      unoptimized={project.image.endsWith('.svg')}
                    />
                  </a>
                  {project.featuredRank && (
                    <div className='absolute bottom-2.5 left-2.5 z-10 pointer-events-none'>
                      <FeaturedBadge rank={project.featuredRank} />
                    </div>
                  )}
                  {project.demoStatus && (
                    <div className='absolute bottom-2.5 right-2.5 z-10 pointer-events-none'>
                      <DemoStatusBadge status={project.demoStatus} />
                    </div>
                  )}
                </div>
                <div className='flex flex-col gap-4 py-6 px-4 flex-1'>
                  <div className="flex flex-col gap-2 font-medium text-lg">
                    <div className='flex items-center justify-between gap-2'>
                      <span className={`line-clamp-1 ${featured ? 'text-secondary-white' : ''}`}>
                        {project.title}
                      </span>
                      <CategoryBadge category={project.category} />
                    </div>
                    <div className='min-h-[5.25rem]'>
                      <p className='font-thin text-base leading-relaxed line-clamp-3'>
                        {project.description}
                      </p>
                      {hasDetails && (
                        <button
                          type="button"
                          onClick={() => setModalProject(project)}
                          className='mt-1 text-sm text-secondary-white underline underline-offset-2 hover:opacity-80 transition-opacity'
                        >
                          show more
                        </button>
                      )}
                    </div>
                  </div>
                  <div className={`mt-auto flex items-center gap-2 ${project.demoStatus ? 'justify-between' : 'justify-end'}`}>
                    {project.demoStatus ? (
                      <>
                        <span className={`text-xs ${project.demoStatus === 'offline' ? 'text-accent-pink/90' : 'text-secondary'}`}>
                          {DEMO_STATUS_META[project.demoStatus].footerNote}
                        </span>
                        <div className='flex items-center gap-2'>
                          {project.urlImagesDrive && project.urlImagesDrive !== project.url && (
                            <a
                              target='_blank'
                              rel='noreferrer'
                              href={project.urlImagesDrive}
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
                              className='button text-xs py-1.5 px-3'
                            >
                              github
                            </a>
                          )}
                        </div>
                      </>
                    ) : (
                      <a target='_blank' rel='noreferrer' href={project.url}
                        className='button block'
                      >
                        view-project
                      </a>
                    )}
                  </div>

                </div>


              </div>
            )
          })}
        </div>

      )}

      {!isNotEmpty && (
        <div className='flex flex-col items-center justify-center flex-1 '

        >
          <span className='text-secondary'>
            No projects found
          </span>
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
            className='absolute inset-0 bg-black/60'
            onClick={() => setModalProject(null)}
          />
          <div className='relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col border border-line bg-primary-light rounded-md shadow-xl overflow-hidden'>
            <div className='relative shrink-0'>
              <Image
                src={modalProject.image}
                width={800}
                height={400}
                className='object-cover w-full h-[200px]'
                alt={modalProject.title}
                unoptimized={modalProject.image.endsWith('.svg')}
              />
              <button
                type="button"
                onClick={() => setModalProject(null)}
                className='absolute top-3 right-3 size-8 rounded-sm bg-primary-dark/80 border border-line text-secondary hover:text-secondary-white transition-colors leading-none'
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className='p-6 flex flex-col gap-4 overflow-y-auto min-h-0 bg-primary-light'>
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
                <div className='flex flex-wrap gap-2'>
                  {modalProject.tech.map((tech) => (
                    <div
                      key={tech}
                      className='flex items-center gap-2 border border-line rounded-sm px-2 py-1'
                    >
                      <Image
                        src={projectTech[tech].imageFilled}
                        width={20}
                        height={20}
                        alt={projectTech[tech].title}
                      />
                      <span className='text-sm text-secondary'>{projectTech[tech].title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className='font-thin text-base leading-relaxed text-secondary'>
                {modalProject.description}
              </p>

              {modalProject.highlights && modalProject.highlights.length > 0 && (
                <ul className='space-y-2 text-secondary text-sm leading-relaxed list-disc pl-5'>
                  {modalProject.highlights.map((item) => (
                    <li key={item} className='font-thin marker:text-secondary-white/50'>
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
                    className={modalProject.demoStatus ? 'button block' : 'text-sm text-secondary underline underline-offset-2 hover:text-secondary-white transition-colors'}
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