"use client"
import Image from 'next/image'
import React, { useActionState, useEffect, useId, useState } from 'react'
import { Facebook, Github, Instagram, Linkedin, Mail, Phone, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { ContactField, ContactState, sendMail } from '@/lib/node-mailer'

const CONTACT_EMAIL = 'muhammadridho5654@gmail.com'
const CONTACT_PHONE_HREF = 'tel:+6289649762100'

type LeftSectionKey = 'contacts' | 'socials'
const initialIsOpens: Record<LeftSectionKey, boolean> = {
  contacts: true,
  socials: true
}

type Fields = Record<ContactField, string>
const emptyFields: Fields = { name: '', email: '', subject: '', message: '' }

const Contact = () => {
  const [state, send, isPending] = useActionState<ContactState, FormData>(sendMail, {})
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [isOpens, setIsOpens] = useState<Record<LeftSectionKey, boolean>>(initialIsOpens)

  // Inputs are controlled, so values survive a failed submit.
  // Only clear the form once the message has actually been sent.
  useEffect(() => {
    if (state.success) setFields(emptyFields)
  }, [state])

  const onChangeIsOpen = (key: LeftSectionKey) => {
    setIsOpens((prev) => ({ ...prev, [key]: !prev[key] }))
  }
  const onChangeField = (key: ContactField, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }))
  }
  return (
    <div className='text-secondary flex md:flex-row flex-col md:flex-1 min-h-[620px] items-stretch'>
      <h1 className='sr-only'>Contact Muhammad Ridho</h1>
      <LeftSection
        isOpens={isOpens}
        onChangeIsOpen={onChangeIsOpen}
      />
      <RightSection
        send={send}
        isPending={isPending}
        state={state}
        fields={fields}
        onChangeField={onChangeField}
      />
    </div>
  )
}

const RightSection = (
  { send, isPending, state, fields, onChangeField }: {
    send: (formData: FormData) => void,
    isPending: boolean,
    state: ContactState,
    fields: Fields,
    onChangeField: (key: ContactField, value: string) => void
  }
) => {
  const errors = state.errors ?? {}
  const showFallback = state.success === false && !state.errors
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(fields.message)}`
  return (
    <div className='flex flex-col flex-1 min-w-0'>
      <span className='py-2 px-4 border-r border-line w-fit'>
        contacts
      </span>
      <div className='border-t border-line p-4 w-full grid lg:grid-cols-2 items-start gap-8'>
        <form className='flex flex-col gap-4 w-full max-w-md mx-auto' action={send} noValidate>
          <FieldRight
            label='_name'
            name='name'
            type='text'
            autoComplete='name'
            value={fields.name}
            error={errors.name}
            onChange={onChangeField}
          />
          <FieldRight
            label='_email'
            name='email'
            type='email'
            autoComplete='email'
            value={fields.email}
            error={errors.email}
            onChange={onChangeField}
          />
          <FieldRight
            label='_subject'
            name='subject'
            type='text'
            value={fields.subject}
            error={errors.subject}
            onChange={onChangeField}
          />
          <FieldRight
            label='_message'
            name='message'
            type='text'
            isTextArea
            value={fields.message}
            error={errors.message}
            onChange={onChangeField}
          />
          <button
            type='submit'
            className='button w-full disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-white/60'
            disabled={isPending}
          >
            {isPending ? 'Sending...' : 'Send'}
          </button>
          <div role='status' aria-live='polite' className='empty:hidden'>
            {state.message && (
              <div
                className={`p-3 rounded-md ${state.success
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-red-500/20 text-red-300'
                  }`}
              >
                <p>{state.message}</p>
                {showFallback && (
                  <p className='mt-2'>
                    Your message is still in the form. You can also{' '}
                    <a
                      href={mailtoHref}
                      className='underline underline-offset-2 hover:text-secondary-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-white/60'
                    >
                      email me directly
                    </a>.
                  </p>
                )}
              </div>
            )}
          </div>
        </form>
        <CodePreview fields={fields} />
      </div>
    </div>
  )
}

const FieldRight = (
  { label, name, type, isTextArea = false, value, error, autoComplete, onChange }: {
    label: string,
    name: ContactField,
    type: string,
    isTextArea?: boolean,
    value: string,
    error?: string,
    autoComplete?: string,
    onChange: (key: ContactField, value: string) => void
  }
) => {
  const errorId = useId()
  const className = `w-full border ${error ? 'border-red-400' : 'border-line'} placeholder-slate-500 bg-[#011221] px-4 py-2 rounded-md
    focus:ring-2 focus:ring-secondary-white/50 focus:outline-none transition-colors duration-150`
  const common = {
    id: name,
    name,
    required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className,
  }
  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor={name}>{label}</label>
      {isTextArea ? (
        <textarea
          {...common}
          rows={4}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
        />
      ) : (
        <input
          {...common}
          type={type}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
        />
      )}
      {error && (
        <p id={errorId} className='text-sm text-red-300'>{error}</p>
      )}
    </div>
  )
}

const CodePreview = ({ fields }: { fields: Fields }) => {
  const entries: ContactField[] = ['name', 'email', 'subject', 'message']
  return (
    <div
      className='hidden lg:block border border-line rounded-lg bg-[#011221] overflow-hidden'
      aria-hidden='true'
    >
      <div className='border-b border-line px-4 py-2 text-sm'>message.ts</div>
      <pre className='p-4 text-sm leading-relaxed whitespace-pre-wrap break-words'>
        <code>
          <span className='text-gradient-blue'>const</span>{' '}
          <span className='text-[#43d9ad]'>message</span> = {'{'}
          {'\n'}
          {entries.map((key) => (
            <React.Fragment key={key}>
              {'  '}
              <span className='text-secondary-white'>{key}</span>:{' '}
              {fields[key]
                ? <span className='text-[#e99287]'>{JSON.stringify(fields[key])}</span>
                : <span className='text-[#8ba6c1]'>{'// ...'}</span>}
              ,{'\n'}
            </React.Fragment>
          ))}
          {'}'}
          {'\n\n'}
          <span className='text-[#8ba6c1]'>{'// send(message)'}</span>
        </code>
      </pre>
    </div>
  )
}

const LeftSection = (
  { isOpens, onChangeIsOpen }: {
    isOpens: Record<LeftSectionKey, boolean>,
    onChangeIsOpen: (key: LeftSectionKey) => void
  }
) => {
  const isActiveContacts = isOpens.contacts
  const isActiveSocials = isOpens.socials

  const variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  }
  const transition = {
    duration: 0.2
  }
  return (
    <motion.div layout className='md:border-r border-b md:border-b-0 border-line md:min-w-[200px]'>
      <HeaderLeft text='Contacts'
        controls='contacts-panel'
        onClick={() => onChangeIsOpen('contacts')}
        isActive={isActiveContacts}
      />
      <AnimatePresence>
        {isActiveContacts && (
          <motion.div
            id='contacts-panel'
            key='contacts'
            initial='initial'
            animate='animate'
            exit='exit'
            variants={variants}
            transition={transition}
            className='border-b border-line'
          >
            <LinkLeft text='Email' href={`mailto:${CONTACT_EMAIL}`} icon={Mail} external={false} />
            <LinkLeft text='Phone' href={CONTACT_PHONE_HREF} icon={Phone} external={false} />
          </motion.div>
        )}
      </AnimatePresence>
      <HeaderLeft text='Socials'
        controls='socials-panel'
        onClick={() => onChangeIsOpen('socials')}
        isActive={isActiveSocials}
      />
      <AnimatePresence>
        {isActiveSocials && (
          <motion.div
            id='socials-panel'
            key='socials'
            initial='initial'
            animate='animate'
            exit='exit'
            variants={variants}
            transition={transition}
            className='border-b border-line'
          >
            <LinkLeft text='LinkedIn' href='https://www.linkedin.com/in/muhammad-ridho-81890720a/' icon={Linkedin} />
            <LinkLeft text='Github' href='https://www.github.com/edo6661' icon={Github} />
            <LinkLeft text='Instagram' href='https://www.instagram.com/edawgz666/' icon={Instagram} />
            <LinkLeft text='Facebook' href='https://www.facebook.com/tembemzo' icon={Facebook} />
          </motion.div>

        )}
      </AnimatePresence>
    </motion.div>
  )
}
const HeaderLeft = ({ text, onClick, isActive, controls }: {
  text: string,
  onClick?: () => void,
  isActive: boolean,
  controls: string
}) => {
  const style = isActive ? 'text-secondary-white' : 'text-secondary'
  return (
    <button
      type='button'
      aria-expanded={isActive}
      aria-controls={controls}
      className={`items-center flex gap-2 ${style} transition-colors duration-200 hover:text-secondary-white px-4 py-2 w-full hover:bg-[#1e2d3d74] border-b border-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary-white/60`}
      onClick={onClick}
    >
      <Image
        src="/icons/arrow.svg"
        alt=""
        aria-hidden='true'
        width={12}
        height={12}
        className='motion-reduce:!transition-none'
        style={{
          width: 12,
          height: 12,
          transition: 'transform 0.2s',
          transform: isActive ? 'rotate(90deg)' : 'rotate(0deg)'
        }}
      />
      <span>{text}</span>
    </button>
  )
}
const LinkLeft = ({ text, href, icon: Icon, external = true }: { text: string, href: string, icon: LucideIcon, external?: boolean }) => {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className='flex items-center gap-2 px-8 py-2 transition-colors duration-150 hover:text-secondary-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary-white/60'
    >
      <Icon size={16} aria-hidden='true' />
      <span>{text}</span>
    </a>
  )
}

export default Contact
