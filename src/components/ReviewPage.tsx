import { useRef, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, CheckCircle, Copy, EnvelopeSimple, PaperPlaneTilt, Star, WarningCircle } from '@/components/slab'
import { profile } from '@/data/profile'
import { MAX_NAME, RECIPIENT } from '@/lib/contact'
import { MAX_REVIEW, guestName, presetStars, reviewMail, type ReviewDraft } from '@/lib/review'
import { Stars } from './ReviewCard'

/**
 * Leave a review (route /review). The link Ryan sends a client when a project
 * wraps up. Three taps and a few sentences: stars, a mood, their words. The
 * card on the dark plate builds itself as they go, so they see exactly what
 * will be shown.
 */

const STAR_WORDS = ['', 'Not great', 'Could be better', 'Good', 'Very good', 'Excellent']

const MOODS = [
  { emoji: '🤩', label: 'Loved it' },
  { emoji: '😊', label: 'Happy' },
  { emoji: '🙌', label: 'Big help' },
  { emoji: '🚀', label: 'Fast' },
  { emoji: '🤝', label: 'Reliable' },
]

const STARTERS = [
  { label: 'What he did', text: 'Ryan helped me with ' },
  { label: 'What stood out', text: 'What stood out was ' },
  { label: 'Who should hire him', text: 'I would recommend him to ' },
]

export default function ReviewPage() {
  const { search } = useLocation()
  const guest = guestName(search)
  const [d, setD] = useState<ReviewDraft>({ stars: presetStars(search), emoji: '', text: '', name: guest, role: '', publish: true })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState<'' | 'yes' | 'no'>('')
  const textRef = useRef<HTMLTextAreaElement>(null)
  const set = (patch: Partial<ReviewDraft>) => {
    setD((prev) => ({ ...prev, ...patch }))
    setError('')
  }

  const addStarter = (start: string) => {
    const lead = d.text.trim() ? `${d.text.trimEnd()} ` : ''
    const next = lead + start
    if (next.length > MAX_REVIEW) return
    set({ text: next })
    requestAnimationFrame(() => {
      textRef.current?.focus()
      textRef.current?.setSelectionRange(next.length, next.length)
    })
  }

  const mail = reviewMail(d)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!d.stars) return setError('Tap a star rating first.')
    if (!d.text.trim()) return setError('Add a sentence or two about the work.')
    if (!d.name.trim()) return setError('Add your name.')
    setSent(true)
    window.location.href = mail.mailto
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(mail.text)
      setCopied('yes')
    } catch {
      setCopied('no')
    }
  }

  return (
    <section className="pgrid cgrid rvw" aria-labelledby="review-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Client review</span>
        <h1 className="pgrid__title" id="review-title">
          {guest ? `Hi ${guest}, how was it?` : 'How was working with me?'}
        </h1>
        <p className="pgrid__lede">
          Thank you for trusting me with your work. This takes about a minute, and your honest words help the next client decide.
        </p>
      </header>

      <div className="home__glass cgrid__glass">
        <aside className="cgrid__aside rvw__aside" aria-label="Preview of your review">
          <span className="cgrid__eyebrow">Your review, live</span>
          <div className="rvw__preview">
            <div className="rv-card__top">
              <Stars value={d.stars} size={24} />
              {d.emoji && <span key={d.emoji} className="rvw__pop" aria-hidden="true">{d.emoji}</span>}
            </div>
            <p className={`rvw__quote${d.text.trim() ? '' : ' is-empty'}`}>
              {d.text.trim() || 'Your words will appear here as you type.'}
            </p>
            <div className="rv-card__by">
              <span className="rv-card__initial" aria-hidden="true">{(d.name.trim() || '?').charAt(0).toUpperCase()}</span>
              <span>
                <b>{d.name.trim() || 'Your name'}</b>
                <span>{d.role.trim() || 'Your role or company'}</span>
              </span>
            </div>
          </div>
          <div className="rvw__me">
            <img src={profile.avatarSrc} alt="" width={52} height={52} />
            <p>
              <b>Thank you, truly.</b>
              <span>I read every review myself. Good or bad, it makes me better.</span>
            </p>
          </div>
        </aside>

        <div className="cgrid__panel">
          {sent ? (
            <div className="cgrid__done" role="status">
              <span className="cgrid__done-mark" aria-hidden="true"><CheckCircle size={30} weight="fill" /></span>
              <h2 className="cgrid__done-title">One last tap: press Send.</h2>
              <p className="cgrid__done-body">
                Your email app should have opened with the review already written. Nothing opened? Use one of these instead.
              </p>
              <div className="rvw__ways">
                <a className="cgrid__again" href={mail.gmail} target="_blank" rel="noopener noreferrer">
                  <EnvelopeSimple size={15} weight="bold" aria-hidden="true" /> Open in Gmail
                </a>
                <button type="button" className="cgrid__again" onClick={copy}>
                  <Copy size={15} weight="bold" aria-hidden="true" /> {copied === 'yes' ? 'Copied' : 'Copy my review'}
                </button>
                <button type="button" className="cgrid__again" onClick={() => { setSent(false); setCopied('') }}>
                  Edit
                </button>
              </div>
              {copied && (
                <p className="cgrid__done-body">
                  {copied === 'yes' ? `Paste it in any message to me, or email ${RECIPIENT}.` : `Copying was blocked. Please email ${RECIPIENT}.`}
                </p>
              )}
              <Link className="rvw__see" to="/projects">
                See my recent work <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <form className="cgrid__form" onSubmit={onSubmit} noValidate>
              <fieldset className="rvw__set">
                <legend className="cgrid__label">Your rating</legend>
                <div className="rvw__stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} className={`rvw__star${n <= d.stars ? ' is-on' : ''}`}>
                      <input type="radio" name="stars" value={n} checked={d.stars === n} onChange={() => set({ stars: n })} />
                      <Star size={34} weight={n <= d.stars ? 'fill' : 'regular'} aria-hidden="true" />
                      <span className="rvw__sr">{n} star{n > 1 ? 's' : ''}, {STAR_WORDS[n]}</span>
                    </label>
                  ))}
                  <span className="rvw__word" aria-hidden="true">{STAR_WORDS[d.stars]}</span>
                </div>
              </fieldset>

              <div className="rvw__set" role="group" aria-label="In one emoji, optional">
                <span className="cgrid__label">In one emoji (optional)</span>
                <div className="rvw__chips">
                  {MOODS.map((m) => (
                    <button
                      key={m.emoji}
                      type="button"
                      className="rvw__mood"
                      aria-pressed={d.emoji === m.emoji}
                      onClick={() => set({ emoji: d.emoji === m.emoji ? '' : m.emoji })}
                    >
                      <span aria-hidden="true">{m.emoji}</span> {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cgrid__field cgrid__field--grow">
                <label className="cgrid__label" htmlFor="review-text">Your words</label>
                <div className="rvw__chips" role="group" aria-label="Not sure how to start? Tap one">
                  {STARTERS.map((s) => (
                    <button key={s.label} type="button" className="rvw__starter" onClick={() => addStarter(s.text)}>
                      + {s.label}
                    </button>
                  ))}
                </div>
                <textarea
                  id="review-text"
                  ref={textRef}
                  value={d.text}
                  maxLength={MAX_REVIEW}
                  onChange={(e) => set({ text: e.target.value })}
                  placeholder="Two or three sentences is plenty. Not sure how to start? Tap a line above."
                />
              </div>

              <div className="cgrid__row">
                <label className="cgrid__field">
                  <span className="cgrid__label">Name</span>
                  <input type="text" autoComplete="name" maxLength={MAX_NAME} value={d.name} onChange={(e) => set({ name: e.target.value })} placeholder="How it should appear" />
                </label>
                <label className="cgrid__field">
                  <span className="cgrid__label">Role or company (optional)</span>
                  <input type="text" autoComplete="organization" maxLength={MAX_NAME} value={d.role} onChange={(e) => set({ role: e.target.value })} placeholder="Founder, Your Company" />
                </label>
              </div>

              <label className="rvw__ok">
                <input type="checkbox" checked={d.publish} onChange={(e) => set({ publish: e.target.checked })} />
                <span>Ryan may show this review on his website with my name.</span>
              </label>

              <div className="cgrid__actions">
                <button type="submit" className="cgrid__submit">
                  <span className="cgrid__submit-plane" aria-hidden="true"><PaperPlaneTilt size={17} weight="fill" /></span>
                  <span className="cgrid__submit-label">Send my review</span>
                </button>
                {error ? (
                  <span className="cgrid__status" role="alert"><WarningCircle size={16} weight="fill" aria-hidden="true" />{error}</span>
                ) : (
                  <span className="cgrid__hint">Opens your email with the review filled in. Just press Send.</span>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
