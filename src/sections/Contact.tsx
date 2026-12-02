import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowIcon, CheckIcon, CopyIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon } from '../components/Icons'
import { SITE } from '../data/site'

const TOPICS = ['Press & interviews', 'Distribution & licensing', 'Collaboration', 'Something else']

interface FormState {
  name: string
  email: string
  topic: string
  message: string
}

const field =
  'mt-2 w-full rounded-lg border border-line bg-bg px-4 py-3 text-base font-normal normal-case tracking-normal text-ink placeholder:text-muted/60 transition-colors hover:border-ink/30 focus:border-accent-text focus:outline-none focus:ring-2 focus:ring-accent-text/25'

const label = 'block text-xs font-semibold uppercase tracking-[0.16em] text-muted'

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', topic: TOPICS[0], message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null)

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${form.topic} — ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`)
    window.location.href = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const copy = async (key: 'email' | 'phone', text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 2000)
    } catch {
      /* clipboard unavailable: the links still work */
    }
  }

  const rows = [
    { key: 'email' as const, label: 'Email', value: SITE.contactEmail, href: `mailto:${SITE.contactEmail}`, copyText: SITE.contactEmail, Icon: MailIcon },
    { key: 'phone' as const, label: 'Phone', value: SITE.phone, href: SITE.phoneHref, copyText: SITE.phone.replace(/[^\d+]/g, ''), Icon: PhoneIcon },
  ]

  return (
    <section id="contact" aria-labelledby="contact-h" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <div className="mb-14 max-w-3xl">
          <p className="font-title text-xs font-semibold uppercase tracking-[0.45em] text-accent-text">Contact</p>
          <h2 id="contact-h" className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Contact
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            For press, distribution, screenings, or collaboration, send a message below.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-line bg-surface/60 lg:grid-cols-[2fr_3fr]">
          {/* Info panel — soft gradient */}
          <aside className="relative isolate flex flex-col justify-between gap-10 overflow-hidden border-b border-line p-8 sm:p-10 lg:border-b-0 lg:border-r">
            {/* Soft gradient */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,rgb(var(--brass)/0.16)_0%,rgb(var(--brass)/0.04)_45%,transparent_100%)]"
            />

            <div>
              <p className="flex items-center gap-3 font-title text-[11px] font-semibold uppercase tracking-[0.4em] text-accent-text">
                <span aria-hidden className="h-px w-8 bg-brass/70" /> Let’s connect
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">Get in touch</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                Press, distribution, screenings or collaboration — reach {SITE.name} directly.
              </p>

              <ul className="mt-7 space-y-3">
                {rows.map(({ key, label, value, href, copyText, Icon }) => (
                  <li
                    key={key}
                    className="flex items-center gap-3 rounded-xl border border-line bg-bg/70 p-3.5 transition-colors hover:border-brass/60 sm:gap-4 sm:p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-bg text-accent-text sm:h-11 sm:w-11">
                      <Icon width={20} height={20} />
                    </span>
                    <a href={href} className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</span>
                      <span className="mt-0.5 block text-[13px] font-semibold hover:text-accent-text min-[400px]:text-sm sm:text-base">{value}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copy(key, copyText)}
                      aria-label={`Copy ${label.toLowerCase()}`}
                      title={copied === key ? 'Copied' : `Copy ${label.toLowerCase()}`}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink/50 hover:text-ink"
                    >
                      {copied === key ? <CheckIcon /> : <CopyIcon />}
                    </button>
                  </li>
                ))}
              </ul>
              <span role="status" className="sr-only">
                {copied ? `${copied === 'email' ? 'Email address' : 'Phone number'} copied` : ''}
              </span>
            </div>

            <div className="border-t border-line pt-6">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Production company</p>
                  <p className="mt-1 font-medium">{SITE.productionCompany}, Georgia, USA</p>
                </div>
                <ul className="flex items-center gap-2.5">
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
            </div>
          </aside>

          {/* Form */}
          <form onSubmit={onSubmit} className="space-y-6 p-8 sm:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className={label}>
                Name
                <input required name="name" value={form.name} onChange={update} autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className={label}>
                Email
                <input required type="email" name="email" value={form.email} onChange={update} autoComplete="email" placeholder="you@example.com" className={field} />
              </label>
            </div>

            <fieldset>
              <legend className={label}>Topic</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <label key={t} className="cursor-pointer">
                    <input
                      type="radio"
                      name="topic"
                      value={t}
                      checked={form.topic === t}
                      onChange={() => setForm((f) => ({ ...f, topic: t }))}
                      className="peer sr-only"
                    />
                    <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-semibold normal-case tracking-normal text-muted transition-colors hover:border-ink/40 hover:text-ink peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-text">
                      {t}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className={label}>
              Message
              <textarea required name="message" rows={6} value={form.message} onChange={update} placeholder="How can we help?" className={field} />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary">
                Send message <ArrowIcon />
              </button>
              <p className="text-xs text-muted">Opens your email app with the message ready to send.</p>
            </div>
            {sent && (
              <p role="status" className="rounded-lg border border-line bg-bg px-4 py-3 text-sm text-muted">
                Your email app should open with the message ready to send. If it doesn’t, write to{' '}
                <a className="link-quiet" href={`mailto:${SITE.contactEmail}`}>
                  {SITE.contactEmail}
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}