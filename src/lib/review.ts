import { RECIPIENT, sanitize } from '@/lib/contact'

/**
 * Review submission. The site has no server, so a review travels as an email
 * from the client to Ryan, who publishes it in src/data/reviews.ts. That step
 * also keeps spam and fake reviews off the page.
 */

// Long enough for a real paragraph, short enough for every mail link.
export const MAX_REVIEW = 900

export type ReviewDraft = {
  stars: number
  emoji: string
  text: string
  name: string
  role: string
  publish: boolean
}

export function reviewMail(d: ReviewDraft) {
  const name = sanitize(d.name).trim()
  const subject = `Review for Ryan from ${name}`
  const body = [
    `Rating: ${d.stars} out of 5 stars`,
    ...(d.emoji ? [`Mood: ${d.emoji}`] : []),
    '',
    sanitize(d.text, true).trim(),
    '',
    `Name: ${name}`,
    `Role / company: ${sanitize(d.role).trim() || '-'}`,
    `OK to show on Ryan's website: ${d.publish ? 'Yes' : 'No, private feedback only'}`,
  ].join('\n')
  const s = encodeURIComponent(subject)
  return {
    text: body,
    // CRLF is what mail clients expect in a mailto body.
    mailto: `mailto:${encodeURIComponent(RECIPIENT)}?subject=${s}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RECIPIENT)}&su=${s}&body=${encodeURIComponent(body)}`,
  }
}

/** /review?stars=5 arrives from the Reviews page with the rating picked. */
export function presetStars(search: string): number {
  const n = Number(new URLSearchParams(search).get('stars'))
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 0
}

/** /review?for=Courtney greets the client by first name. Letters only. */
export function guestName(search: string): string {
  const raw = new URLSearchParams(search).get('for') ?? ''
  return /^[\p{L}][\p{L} .'-]{0,29}$/u.test(raw) ? raw.trim() : ''
}
