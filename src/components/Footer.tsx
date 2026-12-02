import { NAV, SITE, navHref } from '../data/site'
import { ExternalIcon, FacebookIcon, InstagramIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">{SITE.name}</p>
          <p className="mt-1 text-sm text-muted">{SITE.roles}</p>
          <ul className="mt-5 flex items-center gap-3">
            {[
              { name: 'Instagram', href: SITE.instagramUrl, Icon: InstagramIcon },
              { name: 'Facebook', href: SITE.facebookUrl, Icon: FacebookIcon },
            ].map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${SITE.name} on ${name}`}
                  title={name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-brass hover:text-accent-text"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={navHref(n.id)} className="text-muted transition-colors hover:text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2 text-sm">
          <li>
            <a
              href={SITE.wikipediaUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
            >
              Wikipedia <ExternalIcon />
            </a>
          </li>
          <li>
            <a
              href={SITE.imdbUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
            >
              IMDb <ExternalIcon />
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-line">
        <p className="container-page py-5 text-xs text-muted">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}