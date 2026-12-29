import { Star } from '@/components/slab'
import type { Review } from '@/data/reviews'

export function Stars({ value, size = 18 }: { value: number; size?: number }) {
  return (
    <span className="rv-stars" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} weight={n <= value ? 'fill' : 'regular'} aria-hidden="true" />
      ))}
    </span>
  )
}

/** One published review, on the Track record page. */
export default function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="rv-card">
      <div className="rv-card__top">
        <Stars value={review.stars} />
        {review.emoji && <span className="rv-card__emoji" aria-hidden="true">{review.emoji}</span>}
      </div>
      <blockquote className="rv-card__text">{review.text}</blockquote>
      <figcaption className="rv-card__by">
        <span className="rv-card__initial" aria-hidden="true">{review.name.charAt(0).toUpperCase()}</span>
        <span>
          <b>{review.name}</b>
          <span>{[review.role, review.date].filter(Boolean).join(' · ')}</span>
        </span>
      </figcaption>
    </figure>
  )
}
