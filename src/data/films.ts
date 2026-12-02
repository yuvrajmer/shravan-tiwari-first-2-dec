import sundowntown from '../assets/images/The-sundown-town.jpeg'
import holyFather from '../assets/images/holy-father.webp'
import holyGhost from '../assets/images/holy-ghost.webp'
import twoZero from '../assets/images/two-zero-one-four.webp'
import aazam from '../assets/images/aazam.webp'
import seven06 from '../assets/images/706.webp'
import murshid from '../assets/images/murshid.webp'
import kamathipura from '../assets/images/kamathipura.webp'
import cocaine from '../assets/images/cocaine.webp'
import theLastDon from '../assets/images/The_Last_Don.webp'
import theAdvocate from '../assets/images/The_Advocate.webp'


export type FilmKind = 'feature' | 'series'

export interface FilmLink {
  label: string
  url: string
}

export interface Film {
  slug: string
  title: string
  year: number
  kind: FilmKind
  genre: string
  credits: string
  starring?: string[]
  /** Label for the cast line; the docx uses "Featuring" for Sundown Town. */
  castLabel?: string
  synopsis: string
  /** One-line note shown on cards (awards, platforms, status). */
  note?: string
  /** Longer highlight line shown in the detail dialog. */
  highlight?: string
  poster?: string
  /** Streaming platform ids (see data/platforms.ts) — rendered as logos on cards and in the dialog. */
  platforms?: string[]
  links?: FilmLink[]
}

export const FILMS: Film[] = [
  {
    slug: 'sundown-town',
    title: 'Sundown Town',
    year: 2027,
    kind: 'feature',
    genre: 'Thriller',
    credits: 'Director',
    starring: ['Michael Paré'],
    castLabel: 'Featuring',
    synopsis:
      'Shot on location in the United States and showcased at Cannes 2026; slated for release in 2027.',
    note: 'Showcased at Cannes 2026',
    poster: sundowntown,
  },
  {
    slug: 'grace',
    title: 'Grace',
    year: 2026,
    kind: 'feature',
    genre: 'Supernatural Thriller',
    credits: 'Writer · Director · Editor · Cinematographer',
    starring: ['Jason Pierce (as Hank)'],
    synopsis:
      'An intimate supernatural thriller bringing together a family and a priest whose beliefs are put to the test, exploring human emotion, family tension, and spiritual uncertainty.',
    note: 'Production complete',
  },
  {
    slug: 'holy-father',
    title: 'Holy Father',
    year: 2026,
    kind: 'feature',
    genre: 'Supernatural Crime Thriller',
    credits: 'Writer · Director · Editor',
    starring: ['Eric Roberts', 'Mary Lirette', 'Robert Gunton'],
    synopsis:
      'Battle-tested exorcist Father Isaac Wales investigates a string of disturbing, violent crimes where spiritual evil and criminal mystery collide.',
    note: 'Best Director, Toronto Alternative Film Festival',
    highlight:
      'Winner of Best Director at the Toronto Alternative Film Festival alongside multiple international awards.',
    poster: holyFather,
    links: [
      { label: 'Official site', url: 'https://holyfathermovie.com/' },
      { label: 'Watch trailer', url: 'https://www.youtube.com/watch?v=qZQBUop20QA' },
    ],
  },
  {
    slug: 'holy-ghost',
    title: 'Holy Ghost',
    year: 2025,
    kind: 'feature',
    genre: 'Supernatural Mystery',
    credits: 'Writer · Director · Editor',
    starring: ['Jenn Osborne', 'Cleve Langdale', 'Maya Adler'],
    synopsis:
      "Set in a quiet US town, a young girl rescued from a kidnapper's remote farm insists she was saved by a police officer who died a year earlier, pulling Detective Madison Wells into a dark mystery that blurs real-world crime and the supernatural.",
    note: 'Released in 39 countries',
    platforms: ['prime', 'tubi', 'appletv'],
    poster: holyGhost,
    links: [{ label: 'Watch trailer', url: 'https://www.youtube.com/watch?v=7Fv7jBCgGXU' }],
  },
  {
    slug: 'cocaine',
    title: 'Cocaine',
    year: 2024,
    kind: 'feature',
    genre: 'Crime Thriller',
    credits: 'Writer · Director · Editor',
    synopsis:
      'Set against the perilous backdrop of Mumbai, a crime thriller delving into the murky intersection of law enforcement, politics, and a powerful drug cartel.',
    poster: cocaine,
    links: [{ label: 'Watch trailer', url: 'https://youtu.be/ApOjRqnDR3g?si=H008jAAiMvC2wxGG' }],
  },
  {
    slug: 'two-zero-one-four',
    title: 'Two Zero One Four',
    year: 2024,
    kind: 'feature',
    genre: 'Spy / Action Thriller',
    credits: 'Writer · Director · Editor',
    starring: ['Jackie Shroff', 'Akshay Oberoi'],
    synopsis:
      'Former army and intelligence officer Captain Khanna interrogates a captured terrorist, uncovering a wider conspiracy involving Indian and foreign secret agents.',
    poster: twoZero,
  },
  {
    slug: 'aazam',
    title: 'Aazam',
    year: 2023,
    kind: 'feature',
    genre: 'Crime / Gangster Thriller',
    credits: 'Writer · Director · Editor',
    starring: ['Jimmy Shergill', 'Abhimanyu Singh', 'Indraneil Sengupta'],
    synopsis:
      "A gritty crime thriller centered on the high-stakes succession battles within Mumbai's underworld.",
    note: 'Over 10 million views on YouTube',
    highlight: 'Over 10 million views on YouTube.',
    poster: aazam,
  },
  {
    slug: '706',
    title: '706',
    year: 2019,
    kind: 'feature',
    genre: 'Supernatural Crime Thriller',
    credits: 'Writer · Director · Editor',
    starring: ['Divya Dutta', 'Atul Kulkarni', 'Mohan Agashe'],
    synopsis:
      'Shot on location in Mumbai, Ahmedabad, and Varanasi, following psychiatrist Dr. Suman Asthana and an investigating officer after her husband vanishes.',
    platforms: ['netflix'],
    poster: seven06,
    links: [{ label: 'Watch trailer', url: 'https://youtu.be/Iz7cNvFY3w0?si=ib_IgTwqN2ETnlpm' }],
  },
  {
    slug: 'the-last-don',
    title: 'The Last Don',
    year: 2014,
    kind: 'feature',
    genre: 'Crime Thriller',
    credits: 'Writer · Director · Editor',
    synopsis:
      'A theatrical crime thriller inspired by real-life gangsters, exploring the gritty underworld.',
    poster: theLastDon,
  },
  {
    slug: 'the-advocate',
    title: 'The Advocate',
    year: 2013,
    kind: 'feature',
    genre: 'Supernatural Thriller',
    credits: 'Writer · Director · Editor',
    synopsis:
      'A feature-length supernatural thriller exploring the ancient black-magic practice of Karn-Pisachi, a method used to read minds.',
    poster: theAdvocate,
  },
  {
    slug: 'murshid',
    title: 'Murshid',
    year: 2024,
    kind: 'series',
    genre: 'Crime Thriller Series',
    credits: 'Director',
    starring: ['Kay Kay Menon', 'Tanuj Virwani'],
    synopsis:
      'Murshid Pathan is forced to return to his criminal roots when his family is threatened, in a raw, critically acclaimed gangster drama.',
    note: 'Original series',
    platforms: ['zee5'],
    poster: murshid,
    links: [{ label: 'Watch trailer', url: 'https://www.youtube.com/watch?v=Gc44u7ePbfg' }],
  },
  {
    slug: 'kamathipura',
    title: 'Kamathipura / The Tattoo Murders',
    year: 2021,
    kind: 'series',
    genre: 'Mystery Crime Thriller Series',
    credits: 'Director',
    starring: ['Meera Chopra', 'Kulbhushan Kharbanda', 'Tanuj Virwani'],
    synopsis:
      'A seven-episode mystery crime thriller revolving around a dark investigation and the mysterious use of LSD.',
    platforms: ['hotstar', 'prime'],
    poster: kamathipura,
  },
]

export const bySlug = (slug: string) => FILMS.find((f) => f.slug === slug)

/** Titles shown on the home page (the rest live on the Films page). */
export const HOME_FEATURE_SLUGS = ['holy-father', 'grace', 'sundown-town', 'holy-ghost']
export const HOME_SERIES_SLUGS = ['murshid', 'kamathipura']

/** First genre label, e.g. "Supernatural Crime Thriller". */
export const mainGenre = (f: Film) => f.genre.split(' · ')[0]
