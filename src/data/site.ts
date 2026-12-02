// Central place for client-editable site settings.
export const SITE = {
  name: 'Shravan Tiwari',
  roles: 'Writer · Director · Editor',
  tagline:
    'An Indian-American filmmaker making dark, atmospheric horror, thrillers, and crime noir for global cinema and streaming.',
  // TODO(client): replace with the real reel link when available.
  // Currently points to the Holy Father trailer from the content document.
  reelUrl: 'https://www.youtube.com/watch?v=qZQBUop20QA',
  // TODO(client): replace with the exact profile URLs.
  wikipediaUrl: 'https://en.wikipedia.org/w/index.php?search=Shravan+Tiwari',
  imdbUrl: 'https://www.imdb.com/find/?q=Shravan+Tiwari',
  contactEmail: 'shravan@shravantiwari.com',
  phone: '+91 - 98792 07129',
  phoneHref: 'tel:+919879207129',
  instagramUrl: 'https://www.instagram.com/shravan.mov',
  facebookUrl: 'https://www.facebook.com/people/Shravan-Tiwari/',
  productionCompany: 'SRHP Films',
}

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'films', label: 'Films' },
  { id: 'press', label: 'Press' },
  { id: 'news', label: 'News' },
  { id: 'contact', label: 'Contact' },
] as const

/** Menu link target: "Films" and "News" open their own pages, the rest scroll on the home page. */
const PAGES: Record<string, string> = { films: '#/films', news: '#/news' }
export const navHref = (id: string) => PAGES[id] ?? `#${id}`
