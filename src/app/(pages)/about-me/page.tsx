import About from '@/components/about/About'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'Explore Muhammad Ridho’s software engineering background, technical skills, education, and personal interests in an interactive IDE file explorer.',
}



const AboutPage = () => {
  return <About />

}



export default AboutPage