"use client"
import Image from 'next/image'
import React, { useEffect, useMemo, useState } from 'react'
import GithubCorner from './GithubCorner'

export type Tech = "React" | "Vue" | "Flutter" | "Kotlin" | "Typescript" | "NextJS" | "CSS" | "Laravel" | "Go" | "Python"
const techs: Tech[] = ["React", "Vue", "Flutter", "Kotlin", "Typescript", "NextJS", "CSS", "Laravel", "Go", "Python"]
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
  }
}

export type Project = {
  image: string
  title: string
  tech: Tech[]
  description: string
  highlights?: string[]
  url?: string
  githubUrl: string,
  urlImagesDrive?: string
}
const initialProjects: Project[] = [
  {
    image: "/images/projects/nakama/1.png",
    title: "Nakama HRIS",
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
    image: "/images/projects/lokakavling/1.png",
    title: "LokaKavling",
    tech: ["React", "Typescript", "CSS"],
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
    tech: ["React", "CSS", "Typescript"],
    description: "Payment Gateway Integration for Lithium Fire Killer",
    url: "https://www.lithiumfirekiller.com/lfk-x-arkiv",
    githubUrl: "https://github.com/edo6661/Lithium-Fire-Killer-Feature",
    urlImagesDrive: "https://www.lithiumfirekiller.com/lfk-x-arkiv",
  },
  {
    image: "/images/projects/edawg/famindo/1.png",
    title: "Famindo",
    tech: ["React", "CSS", "Typescript"],
    description: "Landing Page for Famindo",
    url: "https://pt-fast-famindo-alfa-spektrum-tekno.vercel.app/",
    githubUrl: "https://github.com/edo6661/PT-FAST-Famindo-Alfa-Spektrum-Teknologi",
    urlImagesDrive: "https://pt-fast-famindo-alfa-spektrum-tekno.vercel.app/",
  },
  {
    image: "/images/projects/edawg/xr/1.png",
    title: "XR",
    tech: ["React", "CSS", "Typescript"],
    description: "Landing Page for XR",
    url: "https://xr-ruddy.vercel.app/",
    githubUrl: "https://github.com/edo6661/XR",
    urlImagesDrive: "https://xr-ruddy.vercel.app/",
  },
  {
    image: "/images/projects/edawg/twinly/1.jpeg",
    title: "Twinly",
    tech: ["React", "CSS", "Typescript"],
    description: "Landing Page for Twinly",
    url: "https://twinly-tech-lp.vercel.app/",
    githubUrl: "https://github.com/edo6661/Twinly-Tech-LP",
    urlImagesDrive: "https://twinly-tech-lp.vercel.app/",
  },
  {
    image: "/images/projects/edawg/chat/1.jpg",
    title: "Consultant Landing Page",
    tech: ["CSS"],
    description: "Landing Page for Chat Consultant",
    url: "https://chat-app-vanilla.vercel.app/",
    githubUrl: "https://github.com/edo6661/chat-app-vanilla",
    urlImagesDrive: "https://drive.google.com/drive/folders/1jHC4WpqMK-uXcAdyEgAQ-haWY0V5olZ7",
  },


  {
    image: "/images/projects/edawg/film-kotlin/1.png",
    title: "App TMDB Movies",
    tech: ["Kotlin"],
    description: "A movie app using the TMDB API",
    url: "https://github.com/edo6661/Movies_Android",
    githubUrl: "https://github.com/edo6661/Movies_Android",
    urlImagesDrive: "https://drive.google.com/drive/folders/1PdC3TsjJ9Nl_yGLbLAid5SZcCJNFW6Cn",
  },
  {
    image: "/images/projects/edawg/reoncy/1.png",
    title: "E-Commerce Palm Sugar",
    tech: ["Flutter"],
    description: "Palm Sugar E-commerce",
    url: "https://github.com/edo6661/Palmers",
    githubUrl: "https://github.com/edo6661/Palmers",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/193SO99v8lhy2pLI8CIAL-eEgIv2MRJWd",
  },
  {
    image: "/images/projects/drawing.png",
    title: "Drawing",
    tech: ["React", "CSS", "Typescript", "NextJS"],
    description: "A drawing app",
    url: "https://mugi-canva.vercel.app/",
    githubUrl: "https://github.com/edo6661/MugiCanva",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/1Q8wEHI_5xImu-s670pS_XgBjEwy6LsUK",
  },
  {
    image: "/images/projects/tasks.png",
    title: "Tasks",
    tech: ["React", "CSS", "Typescript", "NextJS"],
    description: "A task management app",
    url: "https://task-assesment.vercel.app/",
    githubUrl: "https://github.com/edo6661/task-assesment",
    urlImagesDrive: "https://drive.google.com/drive/folders/1-Hd2hA9yXyP1l7Mi544FUSrWCPkaUks0",
  },
  {
    image: "/images/projects/edawg/bcf/1.jpg",
    title: "Lead Indonesia",
    tech: ["Kotlin"],
    description: "Bangkit Capstone Project, Bakrie Center Foundation",
    url: "https://github.com/edo6661/bcf",
    githubUrl: "https://github.com/edo6661/bcf",
    urlImagesDrive: "https://drive.google.com/drive/folders/1W-wPTX5ASvQ7yHk1EIgY7hrHuUlaJb_y",
  },
  {
    image: "/images/projects/edawg/nike-clone/1.jpg",
    title: "Nike Clone",
    tech: ["React", "CSS", "Typescript", "NextJS"],
    description: "A static clone of the Nike website",
    url: "https://nike-clone-static.vercel.app/",
    githubUrl: "https://github.com/edo6661/nike-clone-static",
    urlImagesDrive: "https://drive.google.com/drive/folders/1NmTYghLkBuWG_exuR3lVoSBxj4cGTw0q",
  },
  {
    image: "/images/projects/edawg/anime/1.jpg",
    title: "Anime",
    tech: ["React", "CSS", "Typescript"],
    description: "An anime app using the Jikan API",
    url: "https://animebyaku-v1.vercel.app/",
    githubUrl: "https://github.com/edo6661/animebyaku-v1-verceled",
    urlImagesDrive: "https://drive.google.com/drive/folders/1cMyA6MFTTHeZTaZ3yetVmvSFCZ7EAtpG",
  },

  {
    image: "/images/projects/kawan-gym.png",
    title: "Gym Landing Page",
    tech: ["CSS"],
    description: "A static landing page for a gym",
    url: "https://kawan-gym.vercel.app/",
    githubUrl: "https://github.com/edo6661/kawangym",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/1qQVN83ev2joGszYL2CC6jhcvcrom5RY3",
  },
  {
    image: "/images/projects/elemes.png",
    title: "Cookie Page",
    tech: ["CSS"],
    description: "A static landing page for a cookie",
    url: "https://elemes-assesment.vercel.app/",
    githubUrl: "https://github.com/edo6661/elemes-assesment",
    urlImagesDrive: "https://drive.google.com/drive/u/1/folders/1tloVdE69egRrhs8uAw_9m2EkBFYTK8fR",
  },
  {
    image: "/images/projects/edawg/country/1.jpg",
    title: "Find Country",
    tech: ["CSS", "NextJS", "React", "Typescript"],
    description: "A simple country app using the Rest Countries API",
    url: "https://country-ruby.vercel.app/",
    githubUrl: "https://github.com/edo6661/country",
    urlImagesDrive: "https://drive.google.com/drive/folders/1xnJ_KF3L3UHrbSerUptETO3dCcnC2qbh",
  },

  {
    image: "/images/projects/edawg/film-web/1.jpg",
    title: "Web TMDB Movies",
    tech: ["CSS", "React", "Typescript"],
    description: "A movie web using the TMDB API",
    url: "https://moviebyaku-v1.vercel.app/",
    githubUrl: "https://github.com/edo6661/animebyaku-v1-verceled",
    urlImagesDrive: "https://drive.google.com/drive/folders/1hxEVQIm-0tIiJCKRyTsKEclBYC18W3oN",
  },
  {
    image: "/images/projects/edawg/herbs/1.jpg",
    title: "Palm Sugar Landing Page",
    tech: ["CSS"],
    description: "A static landing page for a palm Sugar",
    url: "https://reoncy.com",
    githubUrl: "https://github.com/edo6661/herbs",
    urlImagesDrive: "https://drive.google.com/drive/folders/1uiczCe9zc5hmeKNXUvJmAkfi3eVQNfWL",
  },
  {
    image: "/images/projects/edawg/wma/1.jpg",
    title: "Paint Car",
    tech: ["Flutter"],
    description: "Paint Car is a mobile application for painting cars",
    url: "https://github.com/Rizz404/car_paint_client",
    githubUrl: "https://github.com/Rizz404/car_paint_server",
    urlImagesDrive: "https://drive.google.com/drive/folders/1MhZjOzsiq0awdpb0zRQ2x6aw15qRHxvR",
  },
  {
    image: "/images/projects/edawg/e-surat/1.jpg",
    title: "E-Surat",
    tech: ["CSS", "NextJS", "React", "Typescript"],
    description: "E-Surat is a web application for managing incoming,outgoing mail and printing letters",
    url: "https://surat-woad.vercel.app/",
    githubUrl: "https://github.com/edo6661/surat",
    urlImagesDrive: "https://drive.google.com/drive/folders/1G1DdaOyQlnuF8xyzcG-p0dqeCEX6_9W-",
  },

  {
    image: "/images/projects/edawg/alquran/1.jpg",
    title: "Al-Quran",
    tech: ["Vue", "CSS", "Typescript"],
    description: "A simple Al-Quran app using the Al-Quran API",
    url: "https://alquran-vue-1.vercel.app/",
    githubUrl: "https://github.com/edo6661/alquran-vue-1",
    urlImagesDrive: "https://drive.google.com/drive/folders/14xFlclXRQC2g8j4zJl4WK-EisOaAIa4-/",
  },
];

const initialTechs: Tech[] = ["React", "Vue", "Flutter", "Kotlin", "Typescript", "NextJS", "CSS", "Laravel", "Go", "Python"]


const Projects = () => {
  const [selectedTech, setSelectedTech] = useState<Tech[]>(initialTechs)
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
      return project.tech.some((tech) => selectedTech.includes(tech))
    })
  }, [projects, selectedTech])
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
      />
      <RightSection
        filteredProjects={filteredProjects}

      />
    </div>
  )
}

const LeftSection = (
  { selectedTech, onChangeTech,
    allSelected, onAllSelected

  }: {
    selectedTech: Tech[]
    onChangeTech: (tech: Tech) => void,
    allSelected: boolean,
    onAllSelected: () => void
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

            return (
            <div key={i} className='border-line bg-primary-light border rounded-md relative flex flex-col w-full h-full'>
              <GithubCorner
                url={project.githubUrl}
              />
              <div className='absolute top-0 left-0 text-secondary-white px-2 py-1 space-y-4 rounded-tl-md rounded-br-md '
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.3)"
                }}
              >
                {project.tech.map((tech, i) => (
                  <Image
                    key={i}
                    src={projectTech[tech].imageFilled}
                    width={24}
                    height={24}
                    alt={projectTech[tech].title}
                    priority={i < 3}
                  />
                ))}
              </div>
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
              <div className='flex flex-col gap-4 py-6 px-4 flex-1'>
                <div className="flex flex-col gap-2 font-medium text-lg">
                  <span className='line-clamp-1'>
                    {project.title}
                  </span>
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
                <div className="mt-auto flex items-end justify-end">
                  <a target='_blank' href={project.url}
                    className='button block'
                  >
                    view-project
                  </a>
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
                <h2 id="project-desc-title" className='text-secondary-white font-medium text-xl'>
                  {modalProject.title}
                </h2>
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

              <div className='flex flex-wrap items-center justify-end gap-3 pt-2'>
                {modalProject.githubUrl && (
                  <a
                    target='_blank'
                    rel='noreferrer'
                    href={modalProject.githubUrl}
                    className='text-sm text-secondary underline underline-offset-2 hover:text-secondary-white transition-colors'
                  >
                    github
                  </a>
                )}
                {modalProject.url && (
                  <a
                    target='_blank'
                    rel='noreferrer'
                    href={modalProject.url}
                    className='button block'
                  >
                    view-project
                  </a>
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