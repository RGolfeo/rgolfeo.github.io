import { Link } from 'react-router-dom'
import { SealCheck, CaretRight, Stack, Coffee, Star } from '@/components/slab'
import { profile } from '@/data/profile'
import { REVIEWS } from '@/data/reviews'
import ReviewCard from './ReviewCard'
import QuickMenu from './QuickMenu'

/**
 * Home on a phone, the parts the rail and the bento used to carry:
 *
 *   HomeProfile  avatar, name, verified mark, handle and the QuickMenu
 *                (theme + accessibility) - the rail's identity block, laid flat
 *   HomeStats    three proof facts (profile.stats), each named by a glyph so
 *                it reads at a glance
 *   HomeExplore  one shelf card per rail view in a snap row, then the first
 *                testimonial as a video stage
 */

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">
          {profile.name}
          <SealCheck size={16} weight="fill" className="hprofile__verified" aria-label={profile.verifiedLabel} />
        </span>
        <span className="hprofile__handle">
          {profile.handle} · {profile.role}
        </span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const TILES = [
  { n: '01', label: 'Projects', to: '/projects', title: 'Work you can inspect.', desc: 'Real dashboards, pipelines, and SOPs, details hidden.', img: '/proof/dashboard.svg' },
  { n: '02', label: 'Services', to: '/services', title: 'Six ways I can help.', desc: 'Leads, outreach, social media, CRM, healthcare admin, and support.', Icon: Stack },
  { n: '03', label: 'Showcase', to: '/showcase', title: 'Spin through the work.', desc: 'A 3D reel of real client screens, details hidden.', Icon: Coffee, accent: true },
  { n: '04', label: 'Track record', to: '/track-record', title: 'New to freelance, not to clients.', desc: 'Where I have worked and what I did.', img: '/proof/linkedin.svg' },
  { n: '05', label: 'Reviews', to: '/reviews', title: 'What clients say.', desc: 'Read reviews, or leave your own.', Icon: Star },
  { n: '06', label: 'About', to: '/about', title: `Hi, I'm ${profile.firstName}.`, desc: 'Seven years of US client work, now freelance.', img: profile.avatarSrc },
] as const

export function HomeExplore() {
  return (
    <>
      <div className="hsec">
        <h2 className="hsec__title">Explore</h2>
      </div>
      <ul className="htiles" role="list">
        {TILES.map((t) => (
          <li key={t.to}>
            <Link to={t.to} className={`htile${'accent' in t && t.accent ? ' htile--accent' : ''}`}>
              {'img' in t ? (
                <span className="htile__media"><img className="htile__img" src={t.img} alt="" loading="lazy" /></span>
              ) : (
                <span className="htile__media htile__glyph"><t.Icon size={52} weight="duotone" aria-hidden="true" /></span>
              )}
              <span className="htile__body">
                <span className="htile__n">{t.n} {t.label}</span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="hreview" aria-label="Client reviews">
          <div className="hsec">
            <h2 className="hsec__title">
              <Link to="/reviews" className="hsec__link">
                {REVIEWS.length > 0 ? 'What clients say' : 'Reviews'}
                <CaretRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </h2>
          </div>
          {REVIEWS.length > 0 ? (
            <ReviewCard review={REVIEWS[0]} />
          ) : (
            <Link to="/reviews" className="hreview__row">
              <span className="rvs__check-icon" aria-hidden="true"><Star size={22} weight="duotone" /></span>
              <span><b>Worked with me?</b> Leave a quick review. It takes about a minute.</span>
            </Link>
          )}
        </section>

      {/* A header that links carries its chevron on the title itself. */}
      <div className="hsec">
        <h2 className="hsec__title">
          <Link to="/track-record" className="hsec__link">
            Proof of work
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </h2>
      </div>
      <Link to="/track-record" className="hproof" aria-label="Proof of work: healthcare outreach system">
        <span className="hproof__stage">
          <img src="/proof/dashboard.svg" alt="" loading="lazy" />
        </span>
        <span className="hproof__copy">
          <span className="hproof__title">287 leads tracked, 170 outreach-ready, 57 high-priority.</span>
          <span className="hproof__meta">Lead Generation VA · healthcare credentialing firm</span>
        </span>
      </Link>
    </>
  )
}
