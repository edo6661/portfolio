import Projects from '@/components/projects/Projects'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse Muhammad Ridho’s web, fullstack, and mobile engineering projects with interactive technology stack filters and implementation highlights.',
}


const ProjectsPage = () => {
  return <Projects />
}

export default ProjectsPage