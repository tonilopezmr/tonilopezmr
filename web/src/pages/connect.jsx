import { useEffect, useState } from 'react'
import Head from 'next/head'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { InstagramIcon, LinkedInIcon, XIcon } from '@/components/SocialIcons'

const STORAGE_KEY = 'connect:v1'

const STEPS = [
  {
    id: 'x',
    name: 'X',
    handle: '@tonilopezmr',
    href: 'https://x.com/tonilopezmr',
    cta: 'Follow on X',
    doneLabel: 'Following',
    icon: XIcon,
    iconClassName: 'h-5 w-5',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/tonilopezmr',
    href: 'https://www.linkedin.com/in/tonilopezmr',
    cta: 'Follow on LinkedIn',
    doneLabel: 'Following',
    icon: LinkedInIcon,
    iconClassName: 'h-6 w-6',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@tonilopezmr',
    href: 'https://www.instagram.com/tonilopezmr',
    cta: 'Follow on Instagram',
    doneLabel: 'Following',
    icon: InstagramIcon,
    iconClassName: 'h-6 w-6',
  },
]

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five']

function formatList(items) {
  return new Intl.ListFormat('en', { type: 'conjunction' }).format(items)
}

function readProgress() {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

function writeProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {}
}

function CheckIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6.75 5.75 9.25 8l-2.5 2.25"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function getCopy(done) {
  const allNames = formatList(STEPS.map((step) => step.name))
  const completed = STEPS.filter((step) => done[step.id])
  const pending = STEPS.filter((step) => !done[step.id])

  if (completed.length === 0) {
    return {
      eyebrow: `${STEPS.length} quick follows`,
      title: 'Let’s connect.',
      intro: `I share what I’m building, lessons from startups and AI engineering. Follow me on ${allNames} so we stay in touch.`,
    }
  }

  if (pending.length === 0) {
    return {
      eyebrow: 'All done',
      title: 'We’re connected.',
      intro: `Thanks for following me on ${allNames}. See you in the feed, and feel free to say hi in my DMs.`,
    }
  }

  const remaining = NUMBER_WORDS[pending.length] ?? pending.length
  return {
    eyebrow: `${completed.length} of ${STEPS.length} done`,
    title: `${remaining} more step${pending.length === 1 ? '' : 's'}.`,
    intro: `Thanks for following me on ${formatList(
      completed.map((step) => step.name),
    )}! Let’s connect on ${pending[0].name} too.`,
  }
}

function Step({ step, number, done, highlighted, onFollow }) {
  const Icon = step.icon

  return (
    <li>
      <a
        href={step.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onFollow(step.id)}
        className={clsx(
          'group flex items-center gap-4 rounded-2xl border p-4 transition sm:gap-6 sm:p-6',
          highlighted
            ? 'border-transparent bg-zinc-50 ring-2 ring-teal-500 dark:bg-zinc-800/50 dark:ring-[#FEDE00]/80'
            : 'border-zinc-100 hover:bg-zinc-50 dark:border-zinc-700/40 dark:hover:bg-zinc-800/50',
        )}
      >
        <div className="relative flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10">
          <Icon
            className={clsx(
              step.iconClassName,
              'fill-zinc-800 dark:fill-zinc-100',
            )}
          />
          {done && (
            <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-teal-500 text-white ring-2 ring-white dark:bg-[#FEDE00] dark:text-zinc-900 dark:ring-zinc-900">
              <CheckIcon className="h-3.5 w-3.5" />
            </span>
          )}
        </div>

        <div className="min-w-0 flex-auto">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
            Step {number}
          </p>
          <p className="mt-1 text-base font-semibold text-zinc-800 dark:text-zinc-100">
            {step.name}
          </p>
          <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">
            {step.handle}
          </p>
        </div>

        {done ? (
          <span className="inline-flex flex-none items-center gap-1.5 rounded-md bg-teal-500/10 px-3 py-2 text-sm font-medium text-teal-600 dark:bg-[#FEDE00]/10 dark:text-[#FEDE00]">
            <CheckIcon className="h-4 w-4" />
            {step.doneLabel}
          </span>
        ) : (
          <span
            className={clsx(
              'inline-flex flex-none items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition',
              highlighted
                ? 'bg-zinc-800 text-yellow-100 group-hover:bg-zinc-700 dark:bg-[#FEDE00] dark:text-zinc-900 dark:group-hover:bg-[#FEDE00]/90'
                : 'bg-zinc-100 text-zinc-800 group-hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover:bg-zinc-700',
            )}
          >
            <span className="sm:hidden">Follow</span>
            <span className="hidden sm:inline">{step.cta}</span>
            <ArrowIcon className="h-4 w-4 stroke-current" />
          </span>
        )}
      </a>
    </li>
  )
}

export default function Connect() {
  const [done, setDone] = useState({})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setDone(readProgress())
    setReady(true)
  }, [])

  function follow(id) {
    setDone((current) => {
      const next = { ...current, [id]: true }
      writeProgress(next)
      return next
    })
  }

  function reset() {
    writeProgress({})
    setDone({})
  }

  const completedCount = STEPS.filter((step) => done[step.id]).length
  const nextStep = STEPS.find((step) => !done[step.id])
  const copy = getCopy(done)

  return (
    <>
      <Head>
        <title>Connect - Toni López</title>
        <meta
          name="description"
          content="Follow Toni López on X and LinkedIn."
        />
      </Head>
      <Container className="mt-16 sm:mt-32">
        <div
          className={clsx(
            'max-w-2xl transition-opacity duration-300',
            ready ? 'opacity-100' : 'opacity-0',
          )}
        >
          <header>
            <p className="text-sm font-medium text-teal-500 dark:text-[#FEDE00]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-6 text-base text-zinc-600 dark:text-zinc-300">
              {copy.intro}
            </p>
          </header>

          <div className="mt-12">
            <div
              className="h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={STEPS.length}
              aria-valuenow={completedCount}
              aria-label="Connection progress"
            >
              <div
                className="h-full rounded-full bg-teal-500 transition-all duration-500 dark:bg-[#FEDE00]"
                style={{ width: `${(completedCount / STEPS.length) * 100}%` }}
              />
            </div>

            <ol role="list" className="mt-6 space-y-4">
              {STEPS.map((step, index) => (
                <Step
                  key={step.id}
                  step={step}
                  number={index + 1}
                  done={Boolean(done[step.id])}
                  highlighted={nextStep?.id === step.id}
                  onFollow={follow}
                />
              ))}
            </ol>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={reset}
                className="mt-6 text-xs text-zinc-400 transition hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"
              >
                Clicked by mistake? Start over
              </button>
            )}
          </div>
        </div>
      </Container>

      <div className="sticky bottom-0 z-40 mt-16 sm:mt-24">
        <Container>
          <div className="max-w-2xl pb-[max(1rem,env(safe-area-inset-bottom))]">
            <a
              href="https://karumi.ai/careers"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl bg-white/90 px-5 py-4 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur transition hover:ring-zinc-900/10 dark:bg-zinc-800/90 dark:ring-white/10 dark:hover:ring-white/20"
            >
              <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                Want to join Karumi?
              </span>
              <span className="inline-flex flex-none items-center gap-1 text-sm font-medium text-teal-500 dark:text-[#FEDE00]">
                See careers
                <ArrowIcon className="h-4 w-4 stroke-current transition group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>
        </Container>
      </div>
    </>
  )
}
