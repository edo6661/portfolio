"use client"
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { aboutItems, AboutItems, AllItems, hobbiesItemsValues, imagesItem, personalInfoItemsValues, professionalInfoItemsValues, } from '@/constants/about';
import { AnimatePresence, motion } from 'framer-motion';

const yVariants = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
};
const yTransition = {
  duration: 0.2,
};

const SECTION_LABELS: Record<AboutItems, string> = {
  'professional-info': 'Professional info',
  'personal-info': 'Personal info',
  hobbies: 'Hobbies',
};

const About = () => {
  const [activeItem, setActiveItem] = useState<AboutItems>("professional-info")
  const [activeItemValue, setActiveItemValue] = useState<AllItems>("experience")

  useEffect(() => {
    switch (activeItem) {
      case 'professional-info':
        setActiveItemValue('experience')
        break;
      case 'personal-info':
        setActiveItemValue('bio')
        break;
      case 'hobbies':
        setActiveItemValue('films')
        break;
    }
  }, [activeItem])

  return (
    <div className='text-secondary flex md:flex-row flex-col flex-1 md:min-h-[620px] items-stretch'>
      <h1 className="sr-only">About Muhammad Ridho</h1>
      <FirstSectionAbout
        activeItem={activeItem}
        setActiveItem={setActiveItem}
      />
      <SecondSectionAbout
        activeItem={activeItem}
        setActiveItemValue={setActiveItemValue}
        activeItemValue={activeItemValue}
      />
      <ThirdSectionAbout
        activeItemValue={activeItemValue}
      />

    </div>
  )
}

export default About

export const ThirdSectionAbout = (
  { activeItemValue }: {
    activeItemValue: AllItems
  }
) => {
  const codeLines = getCodeLines(activeItemValue);
  return (
    <div className='flex flex-col flex-1 min-w-0 min-h-full'>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`tab-${activeItemValue}`}
          variants={yVariants}
          initial='initial'
          animate='animate'
          exit='exit'
          transition={yTransition}
          className='border-b border-line md:block hidden'>
          <div className='text-[#9bb3cb] px-4 py-2 text-sm flex items-center gap-2'>
            <span>{activeItemValue}</span>
          </div>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`code-${activeItemValue}`}
          variants={yVariants}
          initial='initial'
          animate='animate'
          exit='exit'
          transition={yTransition}
          className='flex flex-col gap-1 px-4 sm:px-6 py-4 flex-1 overflow-y-auto'>
          {codeLines.map((item, index) => (
            <LineOfCode
              key={index}
              line={item.line}
              prefix={item.prefix}
              code={item.code}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export const LineOfCode = ({
  line,
  prefix,
  code
}: {
  line: number,
  prefix: string,
  code?: string
}) => {
  return (
    <div className='flex items-start gap-3 sm:gap-4 text-xs sm:text-sm leading-6'>
      <span className='w-6 text-right select-none shrink-0 text-secondary tabular-nums'>{line}</span>
      <span className='select-none shrink-0 text-secondary'>{prefix}</span>
      {code && code.startsWith("https") ? (
        <a
          href={code}
          target='_blank'
          rel='noreferrer'
          className='text-accent-pink border-b border-accent-pink/50 hover:text-secondary-white hover:border-secondary-white break-all transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange rounded-sm'
        >
          {code}
        </a>
      ) : (
        <span className='text-[#8ba6c1] break-words min-w-0'>{code}</span>
      )}
    </div>
  )
}

export const FirstSectionAbout = (
  { activeItem, setActiveItem }: {
    activeItem: AboutItems,
    setActiveItem: (item: AboutItems) => void
  }
) => {
  const handleClick = (item: AboutItems) => {
    setActiveItem(item)
  }
  return (
    <div
      role="toolbar"
      aria-label="About categories"
      className="px-4 sm:px-5 py-3 md:py-4 border-line md:border-r border-b md:border-b-0 md:w-fit w-full shrink-0 flex md:flex-col justify-around md:justify-start items-center gap-4"
    >
      {aboutItems.map((item) => {
        const isActive = activeItem === item;
        const label = SECTION_LABELS[item];
        return (
          <motion.button
            key={item}
            type="button"
            aria-label={label}
            title={label}
            aria-pressed={isActive}
            onClick={() => handleClick(item)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center justify-center p-1.5 rounded-sm transition-opacity duration-200 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange ${
              isActive ? 'opacity-100' : 'opacity-50'
            }`}
          >
            <Image
              src={imagesItem[item]}
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
            />
          </motion.button>
        );
      })}
    </div>
  )
}

export const SecondSectionAbout = (
  { activeItem, setActiveItemValue, activeItemValue }: {
    activeItem: AboutItems,
    setActiveItemValue: (item: AllItems) => void,
    activeItemValue: AllItems
  }
) => {
  const items = activeItem === 'professional-info' ? professionalInfoItemsValues :
    activeItem === 'personal-info' ? personalInfoItemsValues :
      hobbiesItemsValues

  return (
    <div className='border-line md:border-r w-full md:w-fit md:flex md:flex-col shrink-0 md:min-w-[220px] md:justify-start'>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`header-${activeItem}`}
          variants={yVariants}
          initial='initial'
          animate='animate'
          exit='exit'
          transition={yTransition}
          className='border-line text-secondary-white px-4 py-2 text-sm flex items-center gap-2 border-b'>
          <Image
            src="icons/arrow.svg"
            alt=""
            aria-hidden="true"
            width={12}
            height={12}
            style={{
              width: 12,
              height: 12,
            }}
          />
          <span>{activeItem}</span>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence mode='wait' initial={false}>
        <motion.div
          key={`list-${activeItem}`}
          variants={yVariants}
          initial='initial'
          animate='animate'
          exit='exit'
          transition={yTransition}
          className='px-4 py-3 space-y-2 border-b border-line'>
          {items.map((item, i) => {
            const isActive = activeItemValue === item;
            return (
              <motion.button
                key={item}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveItemValue(item)}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                className='w-full text-left flex items-center gap-2 rounded-sm px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange'
              >
                <IconFolderText
                  icon='icons/diple.svg'
                  folder={`icons/folder${i + 1}.svg`}
                  text={item}
                  isActive={isActive}
                />
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export const IconFolderText = ({ icon, folder, text, isActive = false }: {
  icon: string,
  folder: string,
  text: string,
  isActive?: boolean
}) => (
  <div className="flex items-center gap-2 text-sm">
    <Image
      src={icon}
      alt=""
      aria-hidden="true"
      width={12}
      height={12}
      style={{
        width: 12,
        height: 12,
        rotate: isActive ? '90deg' : '0deg',
        transition: 'rotate 0.25s ease'
      }}
    />
    <Image
      src={folder}
      alt=""
      aria-hidden="true"
      width={16}
      height={16}
    />
    <span className={`transition-colors duration-200 ease-in-out hover:text-secondary-white ${
      isActive ? 'text-secondary-white' : 'text-[#8ba6c1]'
    }`}>
      {text}
    </span>
  </div>
)

const getCodeLines = (activeItemValue: AllItems) => {
  switch (activeItemValue) {
    case 'experience': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Sari Asih Group (Fullstack Developer) - Feb 2026 to Present' },
        { line: 3, prefix: '*', code: '- Engineered scalable system (Flutter & Node.js) with Clean Architecture, AWS Rekognition & Google ML Kit.' },
        { line: 4, prefix: '*', code: '- Implemented TDD (Unit, Integration, E2E) using Vitest and Supertest.' },
        { line: 5, prefix: '*', code: '- Architected automated CI/CD via GitHub Actions and Docker deployments.' },
        { line: 6, prefix: '*', code: '- Provisioned VPS (Nginx, Netdata, Cloudflare, Rclone).' },
        { line: 7, prefix: '*', code: '' },
        { line: 8, prefix: '*', code: 'PT Asoka Indonesia (Fullstack Developer) - Jul 2025 to Feb 2026' },
        { line: 9, prefix: '*', code: '- Built Meta WhatsApp Business bot handling 500+ daily interactions.' },
        { line: 10, prefix: '*', code: '- Engineered Shopee Open Platform integration for real-time stock sync.' },
        { line: 11, prefix: '*', code: '- Managed Debian VPS, hardened security, optimized Redis/MySQL.' },
        { line: 12, prefix: '*', code: '- Built WebSocket-based Live Chat system bridging web & Meta WA API.' },
        { line: 13, prefix: '*', code: '' },
        { line: 14, prefix: '*', code: 'PT Fujiyama (Fullstack Developer) - Dec 2024 to May 2025' },
        { line: 15, prefix: '*', code: '- Built Laravel & Livewire web apps deployed via Railway & Cloudflare.' },
        { line: 16, prefix: '*', code: '- Managed efficient asset storage using Cloudflare R2.' },
        { line: 17, prefix: '*', code: '' },
        { line: 18, prefix: '*', code: 'Bakrie Center Foundation (Leader Mobile Developer) - Sep 2024 to Dec 2024' },
        { line: 19, prefix: '*', code: '- Led mobile dev team using Agile Scrum (sprint planning, retros).' },
        { line: 20, prefix: '*', code: '- Developed Kotlin app with Jetpack Compose, Dagger Hilt, Room, Retrofit.' },
        { line: 21, prefix: '*', code: '' },
        { line: 22, prefix: '*', code: 'SoarX (Internship Junior Fullstack) - Aug 2023 to Feb 2024' },
        { line: 23, prefix: '*', code: '- Rebuilt legacy projects using Next.js 14 and TailwindCSS.' },
        { line: 24, prefix: '*', code: '- Improved SEO, integrated analytics, implemented SSR.' },
        { line: 25, prefix: '*', code: '' },
        { line: 26, prefix: '*', code: 'PROJECTS:' },
        { line: 27, prefix: '*', code: 'PT Warna Makmur Abadi (Mobile Developer) - Feb 2025 to Feb 2026' },
        { line: 28, prefix: '*', code: '- Engineered Flutter-based app with Midtrans Payment Gateway.' },
        { line: 29, prefix: '*', code: '' },
        { line: 30, prefix: '*', code: 'PT Reoncy Indo Abadi (Web Developer) - Dec 2024 to Feb 2025' },
        { line: 31, prefix: '*', code: '- Implemented SEO, configured Cloudflare, Vercel Analytics, DNS.' },
        { line: 32, prefix: '*/', code: '' },
      ];
    }
    case 'hard-skills': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Hard Skills & Tools:' },
        { line: 3, prefix: '*', code: 'Front-End: React, Vue, TailwindCSS' },
        { line: 4, prefix: '*', code: 'Fullstack: Next.js, Nuxt, Laravel' },
        { line: 5, prefix: '*', code: 'Mobile: Kotlin, Jetpack Compose, Flutter, React Native' },
        { line: 6, prefix: '*', code: 'Backend & DB: Node.js/Express, PostgreSQL, MySQL, MongoDB, GraphQL' },
        { line: 7, prefix: '*', code: 'DevOps & Architecture: Docker, CI/CD (GitHub Actions), Clean Architecture, TDD' },
        { line: 8, prefix: '*', code: 'Tools: Git, GitHub, Figma, Railway, Vercel, Cloudflare' },
        { line: 9, prefix: '*', code: '' },
        { line: 10, prefix: '*', code: 'Certifications:' },
        { line: 11, prefix: '*', code: 'Alibaba Cloud Certification (Oct 2025)' },
        { line: 12, prefix: '*', code: 'Dicoding: Frontend, Intermediate Android, ML for Android, Jetpack Compose' },
        { line: 13, prefix: '*/', code: '' },
      ];
    }
    case 'soft-skills': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Soft Skills:' },
        { line: 3, prefix: '*', code: 'Agile Scrum Leadership, Team Management, Problem-Solving,' },
        { line: 4, prefix: '*', code: 'Effective Communication, Time Management, Adaptability.' },
        { line: 5, prefix: '*/', code: '' },
      ];
    }
    case 'bio': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'SUMMARY:' },
        { line: 3, prefix: '*', code: 'Full Stack & Mobile Developer specializing in scalable apps & business workflows.' },
        { line: 4, prefix: '*', code: 'Proficient in Next.js, Laravel, Flutter, Node.js, and DevOps (Docker, CI/CD).' },
        { line: 5, prefix: '*', code: 'Experienced in Clean Architecture, TDD, and leading Agile Scrum teams.' },
        { line: 6, prefix: '*', code: 'Committed to delivering secure, high-performance software solutions.' },
        { line: 7, prefix: '*/', code: '' },
      ];
    }
    case 'education': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Education:' },
        { line: 3, prefix: '*', code: 'Global Institute Technology And Business (2022 - 2026)' },
        { line: 4, prefix: '*', code: 'Undergraduate in Software Engineering, GPA: 3.81/4.00' },
        { line: 5, prefix: '*', code: '' },
        { line: 6, prefix: '*', code: 'Achievements:' },
        { line: 7, prefix: '*', code: 'Best Team Award - Bangkit Capstone Project (Google x GoTo x Traveloka)' },
        { line: 8, prefix: '*/', code: '' },
      ];
    }
    case 'films': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Films & Anime:' },
        { line: 3, prefix: '*', code: 'Jujutsu Kaisen' },
        { line: 4, prefix: '*', code: 'https://www.anime-planet.com/users/Edooo/anime/watched' },
        { line: 5, prefix: '*/', code: '' },
      ];
    }
    case 'games': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Games:' },
        { line: 3, prefix: '*', code: 'Dota (Achievement: ex mmr 7.4)' },
        { line: 4, prefix: '*', code: 'Mobile Legend (Achievement: Immortal 156)' },
        { line: 5, prefix: '*', code: 'Yu Zhong Global' },
        { line: 6, prefix: '*', code: 'Arlot Indonesia' },
        { line: 7, prefix: '*/', code: '' },
      ];
    }
    case 'music': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Music:' },
        { line: 3, prefix: '*', code: 'Rapper, Old Music, Game, Japanese Old Pop' },
        { line: 4, prefix: '*/', code: '' },
      ];
    }
    case 'hobbies': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Hobbies & Interests:' },
        { line: 3, prefix: '*', code: 'Brewing Cold Brew Lattes (French Press)' },
        { line: 4, prefix: '*', code: 'Gym & Fitness (Body Recomposition)' },
        { line: 5, prefix: '*', code: 'Anime, Films, Music' },
        { line: 6, prefix: '*/', code: '' },
      ];
    }
    case 'interests': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Interests:' },
        { line: 3, prefix: '*', code: 'Technology, Fitness, Specialty Coffee, Anime' },
        { line: 4, prefix: '*/', code: '' },
      ];
    }
    case 'personal-info': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Personal Info:' },
        { line: 3, prefix: '*', code: 'Name: Muhammad Ridho (Edo)' },
        { line: 4, prefix: '*', code: 'Location: Tangerang, Banten' },
        { line: 5, prefix: '*', code: 'Email: muhammadridho5654@gmail.com' },
        { line: 6, prefix: '*/', code: '' },
      ];
    }
    case 'professional-info': {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: 'Professional Info:' },
        { line: 3, prefix: '*', code: 'Role: Software Engineer / Fullstack Developer' },
        { line: 4, prefix: '*', code: 'Current: Head of IT & Fullstack Developer @ Sari Asih Group' },
        { line: 5, prefix: '*/', code: '' },
      ];
    }
    default: {
      return [
        { line: 1, prefix: '/**', code: '' },
        { line: 2, prefix: '*', code: '-' },
        { line: 3, prefix: '*/', code: '' },
      ];
    }
  }
};