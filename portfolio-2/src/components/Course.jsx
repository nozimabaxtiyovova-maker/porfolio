import { useRef, useState } from 'react'
import { topics, course as t } from '../data.js'
import { useCopy } from '../useCopy.js'
import Demo from './Demos.jsx'

export default function Course() {
  const [index, setIndex] = useState(0)
  const [status, copy] = useCopy()
  const [copied, setCopied] = useState(-1)
  const panel = useRef(null)
  const topic = topics[index]
  const state = copied === index ? status : ''

  function pick(i) {
    setIndex(i)
    // tor ekranda namuna ro‘yxat ostida: ko‘rinadigan joyga suramiz
    if (window.matchMedia('(max-width: 63.99rem)').matches) requestAnimationFrame(() => panel.current.scrollIntoView({ block: 'nearest' }))
  }

  return (
    <section id="mavzular" aria-labelledby="mavzular-sarlavha" className="section">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 id="mavzular-sarlavha" className="title">
          {t.title}
        </h2>
        <p className="text-muted">{t.hint}</p>
      </div>

      <div className="mt-8 grid items-start gap-x-[3vw] gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ul className="grid grid-cols-2 border-t border-forest sm:gap-x-6">
          {topics.map((item, i) => (
            <li key={item.name} className="border-b border-forest/40 py-1.5 max-sm:[&:nth-child(n+9)]:col-span-2">
              <button type="button" aria-pressed={i === index} aria-controls="namuna" onClick={() => pick(i)} className="topic group">
                <span className="w-12 shrink-0 sm:w-16">
                  <Demo name={item.name} />
                </span>
                <span className="min-w-0 leading-snug">
                  <span className="block font-bold sm:text-lg">{item.name}</span>
                  <span className="hidden text-[0.9rem] text-muted sm:block">{item.note}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div ref={panel} id="namuna" className="on-dark min-w-0 scroll-mb-4 overflow-hidden rounded-3xl bg-forest text-mint lg:sticky lg:top-[calc(var(--head)+1.5rem)]">
          <div className="flex items-center justify-between gap-3 border-b border-mint/20 py-3 pr-3 pl-5">
            <h3 aria-live="polite" className="min-w-0 text-base break-words">
              <span className="block text-lg font-bold">{topic.name}</span>
              <span className="block font-code text-[0.8rem] text-sage">
                {topic.file.endsWith('.txt') ? t.prompt : t.sample}: {topic.file}
              </span>
            </h3>
            <button
              type="button"
              data-copy
              onClick={() => {
                setCopied(index)
                copy(topic.code)
              }}
              className="btn shrink-0 bg-butter text-forest hover:bg-mint"
            >
              {state === 'ok' ? t.copied : t.copy}
            </button>
          </div>
          <pre tabIndex={0} aria-label={`${topic.name}: ${topic.file}`} className="min-h-[14rem] overflow-x-auto p-5 font-code text-[0.85rem] leading-[1.8]">
            <code>{topic.code}</code>
          </pre>
          <p className="border-t border-mint/20 px-5 py-4 text-[0.95rem]">{topic.note}</p>
          <p role="status" className={state === 'fail' ? 'px-5 pb-4 text-butter' : 'sr-only'}>
            {state === 'ok' ? t.copied : state === 'fail' ? t.copyFail : ''}
          </p>
        </div>
      </div>
    </section>
  )
}
