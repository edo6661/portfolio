import Contact from '@/components/contact/Contact'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Contact Me',
  description:
    'Get in touch with Muhammad Ridho for software engineering roles, freelance collaborations, or technical inquiries.',
}

const ContactPage = () => {
  return <Contact />
}


export default ContactPage