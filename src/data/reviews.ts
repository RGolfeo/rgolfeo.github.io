/**
 * CLIENT REVIEWS.
 *
 * Only real reviews, in the client's own words, with their permission. Clients
 * write one at /review; it arrives by email. To publish it, add a row here:
 *
 *   {
 *     name: 'First Last',
 *     role: 'Role, Company',
 *     stars: 5,
 *     emoji: '...',            // optional
 *     text: 'Their words, unedited.',
 *     date: 'January 2027',
 *   },
 *
 * With the list empty the Reviews page says it is just getting started. From the
 * first row on, reviews show there and on Home.
 */
export type Review = {
  name: string
  role: string
  stars: 1 | 2 | 3 | 4 | 5
  emoji?: string
  text: string
  date?: string
}

export const REVIEWS: Review[] = [
  {
    name: 'Courtney',
    role: 'Founder, MailDay',
    stars: 5,
    emoji: '🤩',
    text: `Ryan was an absolute pleasure to work with! He is professional, organized, communicative, and receptive to feedback. He took the time to understand our business, learn our systems, and handled prospect research, outreach, follow-ups, and CRM management with care.

I particularly appreciated his positive attitude, willingness to learn, and detailed progress updates. He genuinely cares about doing good work and is always looking for ways to improve.

I would happily recommend Ryan to anyone looking for a dependable virtual assistant and would welcome the opportunity to work with him again in the future!`,
    date: 'December 2026',
  },
]
