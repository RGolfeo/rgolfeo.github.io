import type React from 'react'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  FolderOpen,
  User,
  Robot,
  Medal,
  Stack,
  Quotes,
  FunnelSimple,
  Gear,
  AddressBook,
  Globe,
  AppWindow,
  ShareNetwork,
  SealCheck,
} from '@/components/slab'
import { gymFunnel, bookingFunnel, websiteFunnel, type Funnel } from '@/data/funnels'
import { aiStack, type StackNode } from '@/data/ai-stack'
import { REVIEWS } from '@/data/reviews'
import { Stars } from './ReviewCard'
import { profile } from '@/data/profile'

/**
 * Home's showcase: one card per rail view, each an index of what that view
 * holds, each built from content the portfolio already ships. Every card is
 * a link. Nothing here invents a fact - the funnels, the tools, the clients
 * and the credentials are the same records the views render in full.
 *
 * Motion is transform-only on a clipped inner track, so a card never adds
 * height and Home stays a single viewport.
 */

/* The four tracker pages show their crisp redraw directly; anything else
   falls back to its small page thumbnail. */
const SHOT_SVG: Record<string, string> = {
  'gallery-01.html': '/proof/dashboard.svg',
  'gallery-02.html': '/proof/pipeline.svg',
  'gallery-03.html': '/proof/linkedin.svg',
  'gallery-04.html': '/proof/sales-navigator.svg',
}
const thumbSrc = (f: Funnel) =>
  SHOT_SVG[f.file] ?? `/home/${f.dir ?? 'funnels'}-${f.file.replace('.html', '.jpeg')}`

const PROJECT_SHOTS = [gymFunnel[0], bookingFunnel[0], websiteFunnel[0], gymFunnel[1]].filter(
  Boolean,
)

const OFFERS = [
  { Icon: FunnelSimple, title: 'Lead generation', note: 'Verified, fit-checked prospect lists' },
  { Icon: Gear, title: 'Outreach', note: 'LinkedIn and email that gets replies' },
  { Icon: ShareNetwork, title: 'Social & video', note: 'Posting, captions, short edits' },
  { Icon: AddressBook, title: 'CRM & reporting', note: 'Clean records, clear next steps' },
  { Icon: Globe, title: 'Healthcare admin', note: 'Credentialing records and follow-ups' },
  { Icon: AppWindow, title: 'Admin & support', note: 'Inbox, calendar, customer replies' },
] as const

const CLIENTS: { name: string; role: string; work: string; logo?: string }[] = [
  {
    name: 'Healthcare credentialing firm',
    role: 'Lead generation VA, 2026 to now',
    work: 'Prospect research, outreach, credentialing support',
  },
  {
    name: 'Growth & outreach projects',
    role: 'Outreach specialist, 2026',
    work: 'Lead generation, CRM, follow-up',
  },
  {
    name: 'Cognizant',
    role: 'Senior process executive, 2024 to 2025',
    work: 'Financial operations and documentation',
  },
  {
    name: 'TaskUs, Verizon, Sutherland',
    role: 'Customer support, 2018 to 2024',
    work: 'Billing, accounts, refunds, tech support',
  },
]

// Three photos of you, fanned. Small copies are fine - the fan shows them under 100px.
const PHOTOS = [profile.avatarSrc, '/proof/dashboard.svg', '/proof/linkedin.svg']

/** The AI systems as a flat list: every leaf of the Projects tree, in order. */
const leaves = (n: StackNode): StackNode[] =>
  n.children?.length ? n.children.flatMap(leaves) : [n]
const AI_BUILDS = leaves(aiStack)

function CardHead({ Icon, title, desc }: { Icon: typeof FolderOpen; title: string; desc: string }) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon">
          <Icon size={20} weight="fill" aria-hidden="true" />
        </span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {
  const half = Math.ceil(AI_BUILDS.length / 2)
  const toolRows = [AI_BUILDS.slice(0, half), AI_BUILDS.slice(half)]

  return (
    <nav className="bento" aria-label="Explore the portfolio">
      {/* Projects: the funnel thumbnails drift upward on a looped track. */}
      <Link to="/projects" className="bento__card bento__card--projects">
        <CardHead
          Icon={FolderOpen}
          title="Projects"
          desc="Real client systems, with private details hidden."
        />
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...PROJECT_SHOTS, ...PROJECT_SHOTS].map((f, i) => (
              <span key={i} className="bento__shot">
                <img src={thumbSrc(f)} alt="" loading="lazy" decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* About: a fanned stack of photos. */}
      <Link to="/about" className="bento__card bento__card--about">
        <CardHead
          Icon={User}
          title="About"
          desc="Seven years of US client work, now freelance. Works US hours."
        />
        <div className="bento__media bento__fan" aria-hidden="true">
          {PHOTOS.map((src, i) => (
            <span key={src} className="bento__photo" style={{ ['--i' as string]: i }}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </Link>

      {/* AI builds: the systems from the Projects tree, two chip rows
          scrolling against each other. */}
      <Link to="/projects" className="bento__card bento__card--ai">
        <CardHead
          Icon={Robot}
          title="Workflows"
          desc="The repeatable systems behind my outreach work."
        />
        <div className="bento__media bento__chips" aria-hidden="true">
          {toolRows.map((row, r) => (
            <div key={r} className="bento__chip-row" data-dir={r ? 'right' : 'left'}>
              <div className="bento__chip-track">
                {[...row, ...row].map((n, i) => (
                  <span key={`${n.id}-${i}`} className="bento__chip" data-status={n.status}>
                    <n.Icon size={15} weight="duotone" />
                    {n.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Link>

      {/* Credentials: the badge that matters, on its plate. */}
      <Link to="/about" className="bento__card bento__card--creds">
        <CardHead
          Icon={Medal}
          title="Experience"
          desc="7+ years of US client-facing work across four BPO and ops roles."
        />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring">
            <img src="/badge-experience.svg" alt="" width={72} height={72} />
          </span>
          <span className="bento__badge-tag">
            <SealCheck size={14} weight="fill" />
            7+ Years Experience
          </span>
        </div>
      </Link>

      {/* Services: the six offers as a compact index. */}
      <Link to="/services" className="bento__card bento__card--services">
        <CardHead
          Icon={Stack}
          title="Services"
          desc="Growth work and day-to-day support for lean US teams."
        />
        <ul className="bento__media bento__offers" role="list">
          {OFFERS.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile">
                <Icon size={15} weight="duotone" aria-hidden="true" />
              </span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </Link>

      {/* Track record: where the work happened, drifting up a clipped column. */}
      <Link to={REVIEWS.length ? '/reviews' : '/track-record'} className="bento__card bento__card--quotes">
        <CardHead
          Icon={Quotes}
          title={REVIEWS.length ? 'Reviews' : 'Track record'}
          desc={
            REVIEWS.length
              ? 'What clients say, and where I have done the work.'
              : 'Where I have done the work, and what I did there.'
          }
        />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            {/* Twice, so the drift loops without a seam. */}
            {[0, 1].map((copy) => (
              <Fragment key={copy}>
                {REVIEWS.slice(0, 3).map((r, i) => (
                  <span key={`r${i}`} className="bento__review bento__review--quote">
                    <span className="bento__review-top">
                      <Stars value={r.stars} size={13} />
                    </span>
                    <span className="bento__review-work">{r.text}</span>
                    <span className="bento__review-role">
                      {r.name}
                      {r.role && `, ${r.role}`}
                    </span>
                  </span>
                ))}
                {CLIENTS.map((c, i) => (
                  <span key={i} className="bento__review">
                    <span className="bento__review-top">
                      {c.logo ? (
                        <img src={c.logo} alt="" width={18} height={18} />
                      ) : (
                        <Quotes size={14} weight="fill" />
                      )}
                      <b>{c.name}</b>
                    </span>
                    <span className="bento__review-role">{c.role}</span>
                    <span className="bento__review-work">{c.work}</span>
                  </span>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </Link>
    </nav>
  )
}
