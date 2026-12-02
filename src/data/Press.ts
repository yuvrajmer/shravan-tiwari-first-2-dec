import aazamImg from '../assets/images/aazam.webp'
import twoZeroImg from '../assets/images/two-zero-one-four.webp'
import directorImg from '../assets/images/shravan-tiwari.webp'

/**
 * Single source of truth for press coverage.
 * To add a new article: add ONE entry at the TOP of PRESS (newest first). Nothing else to change.
 * Home page: the first entry is the large "Latest" story and the next few are listed beside it.
 * News page (#/news): lists every article with filters, search and "Show more", so any number fits.
 */
export type PressKind = 'Interview' | 'Review' | 'News'

export interface PressItem {
  outlet: string
  kind: PressKind
  title: string
  href: string
  /** Display date, e.g. "May 2023" or "2022". Optional. */
  date?: string
  /** Thumbnail / cover. Drop an image in src/assets/images and import it above. */
  image: string
}

export const PRESS_KINDS: readonly PressKind[] = ['Interview', 'Review', 'News']

export const PRESS: PressItem[] = [
  {
    outlet: 'The Times of India',
    kind: 'News',
    title: 'Jackie Shroff unveils his look as Captain Khanna from spy thriller Two Zero One Four',
    href: 'https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/jackie-shroff-unveils-his-look-as-captain-khanna-from-spy-thriller-two-zero-one-four/articleshow/107943050.cms',
    image: twoZeroImg,
  },
  {
    outlet: 'Film Companion',
    kind: 'News',
    title: 'Akshay Oberoi to star with Jackie Shroff in an action thriller',
    href: 'https://www.filmcompanion.in/news/akshay-oberoi-to-star-with-jackie-shroff-in-an-action-thriller',
    image: twoZeroImg,
  },
  {
    outlet: 'The Times of India',
    kind: 'Interview',
    title: 'Confident of Aazam’s prospects: Shravan Tiwari on how the pandemic and the declining star system changed the film industry',
    href: 'https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/director-shravan-tiwari-is-confident-of-his-film-aazams-prospects-says-pandemic-and-the-declining-star-system-have-changed-the-film-industry-exclusive/articleshow/100456403.cms',
    image: aazamImg,
  },
  {
    outlet: 'ThePrint',
    kind: 'Review',
    date: 'May 2023',
    title: 'Aazam review: “a killer script” and Jimmy Sheirgill',
    href: 'https://theprint.in/feature/deep-dive/shravan-tiwaris-aazam-has-a-killer-script-jimmy-sheirgill-everything-else-is-forgettable/1596470/',
    image: aazamImg,
  },
  {
    outlet: 'Pinkvilla',
    kind: 'Interview',
    date: 'May 2023',
    title: 'Jimmy Shergill on Aazam’s USP: “The moment film races against time, you get glued to your seat”',
    href: 'https://www.pinkvilla.com/entertainment/exclusives/exclusive-jimmy-shergill-on-aazams-usp-the-moment-film-races-against-time-you-get-glued-to-your-seat-1221945',
    image: aazamImg,
  },
  {
    outlet: 'Dainik Bhaskar',
    kind: 'Interview',
    title: 'Aazam director Shravan Tiwari: exclusive interview',
    href: 'https://www.bhaskar.com/entertainment/bollywood/news/aazam-film-director-shravan-tiwari-exclusive-interview-130565920.html',
    image: aazamImg,
  },
  {
    outlet: 'Hindustan Times',
    kind: 'Interview',
    date: '2022',
    title: 'Shravan Tiwari: “I want to make a horror film on the mystical city of Varanasi”',
    href: 'https://www.hindustantimes.com/entertainment/bollywood/shravan-tiwari-i-want-to-make-a-horror-film-on-mystical-city-of-varanasi-101666874210456.html',
    image: directorImg,
  },
]