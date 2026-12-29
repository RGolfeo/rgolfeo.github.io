import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase, FolderOpen, Handshake, PencilSimpleLine, Star } from '@/components/slab'
import { REVIEWS } from '@/data/reviews'
import ReviewCard, { Stars } from './ReviewCard'

/**
 * Reviews (route /reviews, the menu tab). Visitors read what clients wrote;
 * clients start their own by tapping a star, which carries into the form at
 * /review. With no reviews yet the page says so and points to work a visitor
 * can check today.
 */

const CHECK_NOW = [
  { Icon: FolderOpen, to: '/projects', title: 'See real client screens', note: 'Dashboards, trackers, and SOPs, with private details hidden.' },
  { Icon: Briefcase, to: '/track-record', title: 'See where I have worked', note: 'Current clients and seven years of US client support.' },
  { Icon: Handshake, to: '/contact', title: 'Start with a trial task', note: 'A short task, so you can judge the work yourself.' },
]

const STEPS = ['Tap your rating', 'Write a few words', 'Press Send in your email']

export default function ReviewsPage() {
  const [hover, setHover] = useState(0)
  const count = REVIEWS.length
  const average = REVIEWS.reduce((sum, r) => sum + r.stars, 0) / (count || 1)

  return (
    <section className="pgrid cgrid rvw rvs" aria-labelledby="reviews-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Reviews</span>
        <h1 className="pgrid__title" id="reviews-title">What clients say.</h1>
        <p className="pgrid__lede">Real clients, in their own words, shared with their permission.</p>
      </header>

      <div className="home__glass cgrid__glass">
        <aside className="cgrid__aside rvs__aside" aria-labelledby="reviews-write">
          <span className="cgrid__eyebrow">Worked with me?</span>
          <h2 className="cgrid__aside-title" id="reviews-write">
            Tell me how it went. <span>Tap a star to start.</span>
          </h2>
          <div className="rvs__stars" role="group" aria-label="Start your review with a rating" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Link
                key={n}
                to={`/review?stars=${n}`}
                className={`rvs__star${n <= hover ? ' is-on' : ''}`}
                aria-label={`Start a ${n} star review`}
                onMouseEnter={() => setHover(n)}
                onFocus={() => setHover(n)}
                onBlur={() => setHover(0)}
              >
                <Star size={38} weight={n <= hover ? 'fill' : 'duotone'} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <ol className="rvs__steps">
            {STEPS.map((s, i) => (
              <li key={s}><b aria-hidden="true">{i + 1}</b>{s}</li>
            ))}
          </ol>
          <div className="rvs__go">
            <Link className="trk__btn trk__btn--primary" to="/review">
              <PencilSimpleLine size={17} weight="bold" aria-hidden="true" />
              Write a review
            </Link>
            <span>About a minute. No login needed.</span>
          </div>
        </aside>

        <div className="rvs__main">
          {count > 0 ? (
            <>
              {/* An average says little on one or two reviews, so it waits for three. */}
              {count >= 3 && (
                <p className="rvs__sum">
                  <b>{average.toFixed(1)}</b> <Stars value={Math.round(average)} /> <span>from {count} client reviews</span>
                </p>
              )}
              <div className="rv-band__list">
                {REVIEWS.map((r, i) => <ReviewCard key={i} review={r} />)}
              </div>
            </>
          ) : (
            <div className="rvs__empty">
              <span className="rvs__empty-mark" aria-hidden="true"><Star size={30} weight="duotone" /></span>
              <h2>This page is just getting started.</h2>
              <p>I am new to freelancing, and I only post reviews real clients wrote. Until the first one is here, you can check the work itself.</p>
            </div>
          )}
          <ul className="rvs__check" role="list" aria-label="Check the work yourself">
            {CHECK_NOW.map(({ Icon, to, title, note }) => (
              <li key={to}>
                <Link to={to}>
                  <span className="rvs__check-icon" aria-hidden="true"><Icon size={22} weight="duotone" /></span>
                  <span className="rvs__check-copy"><b>{title}</b><span>{note}</span></span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
