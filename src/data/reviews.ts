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
 * With the list empty nothing about reviews shows except the link to the form.
 * From the first row on, Track record opens with them.
 */
export type Review = {
  name: string
  role: string
  stars: 1 | 2 | 3 | 4 | 5
  emoji?: string
  text: string
  date?: string
}

export const REVIEWS: Review[] = []
