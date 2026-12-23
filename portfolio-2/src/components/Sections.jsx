import { about, contact as t, profile } from '../data.js'
import { filled, reachable } from '../links.js'
import { useCopy } from '../useCopy.js'

export function About() {
  return (
    <section id="haqimda" aria-labelledby="haqimda-sarlavha" className="section split bg-forest text-mint">
      <h2 id="haqimda-sarlavha" className="title text-sage">
        {about.title}
      </h2>
      <div>
        <p className="max-w-[44ch] font-display text-[clamp(1.45rem,2vw,2.3rem)] leading-[1.4]">{about.text}</p>
        <p className="mt-6 border-l-3 border-apricot pl-5 text-lg">{profile.role}</p>
      </div>
    </section>
  )
}

export function Contact() {
  const [status, copy] = useCopy()
  return (
    <footer id="aloqa" className="bg-mist">
      <div className="section split">
        <h2 className="title">{t.title}</h2>
        <div>
          {!reachable && <p className="mb-6 max-w-[30ch] font-display text-[clamp(1.45rem,2vw,2.3rem)] leading-snug">{t.empty}</p>}
          {filled.length > 0 && (
            <dl className="border-t border-forest">
              {filled.map(({ key, value, url }) => (
                <div key={key} className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-forest py-5">
                  <dt className="w-28 font-bold">{t.labels[key]}</dt>
                  <dd className="mr-auto min-w-0 text-xl [overflow-wrap:anywhere] lg:text-2xl">
                    {key === 'email' ? (
                      <a href={url} className="link">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                  {key === 'email' && (
                    <dd className="flex flex-wrap items-center gap-3">
                      <p role="status" className="text-sm font-bold text-clay">
                        {status === 'ok' ? t.copied : status === 'fail' ? t.copyFail : ''}
                      </p>
                      <button type="button" onClick={() => copy(value)} className="btn btn-line">
                        {t.copy}
                      </button>
                    </dd>
                  )}
                  {key !== 'email' && url && (
                    <dd>
                      <a href={url} target="_blank" rel="noreferrer" aria-label={`${t.labels[key]}: ${t.open}`} className="btn btn-primary">
                        {t.open}
                      </a>
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-[var(--pad)] py-4 text-sm font-semibold">
        <p>{profile.name}</p>
        <a href="#" className="link py-2">
          {t.top}
        </a>
      </div>
    </footer>
  )
}
