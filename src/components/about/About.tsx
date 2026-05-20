"use client"
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { aboutItems, AboutItems, AllItems, hobbiesItemsValues, imagesItem, personalInfoItemsValues, professionalInfoItemsValues, } from '@/constants/about';
import { AnimatePresence, motion } from 'framer-motion';

const yVariants = {
  initial: { opacity: 0, y: -50 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 50 },
  transition: { duration: 0.5 },
}
const yTransition = {
  duration: 0.5
}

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
    <div className='text-secondary flex md:flex-row flex-col md:flex-1 min-h-[620px] items-stretch'>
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
    <div className='border-line border-r flex flex-col flex-1 min-h-full'>
      <AnimatePresence mode="wait"
        initial={false}
      >
        <motion.div
          key={activeItemValue}
          variants={yVariants}
          initial='initial'
          animate='animate'
          exit='exit'
          transition={yTransition}
          className='border-b border-line md:block hidden'>
          <div className='text-secondary px-4 py-2 gap-4'>
            <span>
              {activeItemValue}
            </span>

          </div>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence mode="wait"
        initial={false}
      >
        <motion.div
          key={activeItemValue}
          variants={yVariants}
          initial='initial'
          animate='animate'
          exit='exit'
          transition={yTransition}
          className='flex flex-col gap-2 pl-2 pr-8 py-2 relative flex-1 h-full'>
          <ScrollBarCode />
          <div

          >
            {codeLines.map((item, index) => (
              <LineOfCode
                key={index}
                line={item.line}
                prefix={item.prefix}
                code={item.code}
              />
            ))}
          </div>


        </motion.div>
      </AnimatePresence>

    </div>
  )
}


export const ScrollBarCode = () => {
  return (
    <>
      <div className='right-7 top-0 bg-line absolute z-10 w-[1px] h-full' />
      <div className='right-1 top-1 absolute z-10 w-5 h-2 bg-[#607B96]' />
    </>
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
    <div className='flex gap-4'>
      <span>{line}</span>
      <span>{prefix}</span>
      {code && code.startsWith("https") ? <a href={code} target='_blank' className='border-b border-secondary-white hover:text-secondary-white transition-colors duration-150'>
        {code}
      </a> : <span>{code}</span>}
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
  return <div

    className="px-6 py-4 border-line md:border-r border-b md:w-fit w-full shrink-0 flex md:flex-col justify-around md:justify-start items-center space-x-4 md:space-y-4 md:space-x-0"
  >
    {aboutItems.map((item) => (
      <motion.button
        key={item}
        onClick={() => handleClick(item)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`flex items-center gap-2 ${activeItem === item ? 'opacity-100' : 'opacity-50'} 
        transition-opacity duration-300 ease-in-out hover:opacity-100
      `}
      >
        <Image
          src={imagesItem[item]}
          alt={item}
          width={24}
          height={24}
        />
      </motion.button>
    ))}
  </div>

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


  return <div

    className='border-line border-r w-full md:w-fit md:flex md:flex-col shrink-0 md:min-w-[200px] md:justify-start'
  >
    <AnimatePresence mode="wait"
      initial={false}


    >
      <motion.div
        key={activeItem}
        variants={yVariants}
        initial='initial'
        animate='animate'
        exit='exit'
        transition={yTransition}
        className=' border-line text-secondary-white px-4 py-2 flex items-center gap-2 border-b '>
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
        <span>
          {activeItem}
        </span>
      </motion.div>
    </AnimatePresence>
    <AnimatePresence mode='wait'
      initial={false}
    >
      <motion.div
        key={activeItem}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        transition={{ duration: 0.5 }}
        className='px-4 py-2 space-y-2 md:border-b border-line border-b'>
        {items.map((item, i) => (
          <motion.button

            key={item}
            onClick={() => setActiveItemValue(item)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2`}
          >
            <IconFolderText
              icon='icons/diple.svg'
              altIcon={`Diple ${i + 1}`}
              folder={`icons/folder${i + 1}.svg`}
              altFolder={`Folder ${i + 1}`}
              text={item}
              isActive={activeItemValue === item}
            />
          </motion.button>
        ))}
      </motion.div>
    </AnimatePresence>
  </div>


}

export const IconFolderText = ({ icon, folder, text, altFolder, altIcon, isActive = false }: {
  icon: string,
  folder: string,
  altIcon: string,
  altFolder: string,
  text: string,
  isActive?: boolean
}) => (
  <div className="flex items-center gap-2">
    <Image
      src={icon}
      alt={altIcon}
      width={12}
      height={12}
      style={{
        width: 12,
        height: 12,
        rotate: isActive ? '90deg' : '0deg',
        transition: 'rotate 0.5s ease'
      }}
    />
    <Image
      src={folder}
      alt={altFolder}
      width={16}
      height={16}
    />
    <span className={`${isActive ? 'text-secondary-white' : 'text-secondary'} 
      transition-color duration-300 ease-in-out hover:text-secondary-white
      
    `}>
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