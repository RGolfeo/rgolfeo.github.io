// GitHub Pages serves /review from review.html. One HTML file per route means
// links open with a normal 200 answer (not the 404 fallback) and the right
// title in link previews. Also preloads the two fonts every page uses.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const ORIGIN = 'https://rgolfeo.github.io'
const fonts = readdirSync('dist/assets').filter((f) => /^(figtree|bricolage-grotesque)-latin-wght.*\.woff2$/.test(f))
if (fonts.length !== 2) throw new Error(`Expected 2 fonts to preload, found ${fonts.length}`)
const links = fonts.map((f) => `    <link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`).join('\n')
const html = readFileSync('dist/index.html', 'utf8').replace('</title>', `</title>\n${links}`)
writeFileSync('dist/index.html', html)

const ROUTES = {
  projects: 'Projects',
  services: 'Services',
  showcase: 'Showcase',
  'track-record': 'Track record',
  reviews: 'Reviews',
  testimonials: 'Reviews',
  about: 'About',
  contact: 'Contact',
  privacy: 'Privacy Policy',
  terms: 'Terms',
  'thank-you': 'Thank you',
  review: 'Leave a review',
}
for (const [route, label] of Object.entries(ROUTES)) {
  const url = `${ORIGIN}/${route === 'testimonials' ? 'reviews' : route}`
  let page = html
    .replace(/<title>.*?<\/title>/, `<title>${label} - Ryan Golfeo</title>`)
    .replace(/(rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(property="og:title" content=")[^"]*/, `$1${label} - Ryan Golfeo`)
  if (route === 'review') {
    const d = 'Worked with Ryan? Share a quick review. It takes about a minute.'
    page = page
      .replace(/(name="robots" content=")[^"]*/, '$1noindex')
      .replace(/(name="description" content=")[^"]*/, `$1${d}`)
      .replace(/(property="og:description" content=")[^"]*/, `$1${d}`)
  }
  writeFileSync(`dist/${route}.html`, page)
}
