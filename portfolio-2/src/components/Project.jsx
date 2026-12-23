import { useState } from 'react'
import { work, projects } from '../data.js'
import Modal from './Modal.jsx'

function Preview({ project }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(31,61,51,0.6)]">
      <div aria-hidden="true" className="flex items-center gap-1.5 bg-forest px-4 py-3">
        <span className="size-2.5 rounded-full bg-apricot" />
        <span className="size-2.5 rounded-full bg-butter" />
        <span className="size-2.5 rounded-full bg-sage" />
      </div>
      {project.image ? (
        <img src={project.image} alt={project.title} width="1344" height="840" loading="lazy" className="block aspect-[8/5] h-auto w-full object-cover object-top" />
      ) : (
        <div className="grid aspect-[8/5] place-items-center bg-sage p-6 text-center font-display text-2xl font-bold">{project.title}</div>
      )}
    </div>
  )
}

const tools = (list) => (
  <ul className="flex flex-wrap gap-2 font-bold">
    {list.map((t) => (
      <li key={t} className="rounded-full bg-mist px-4 py-1 text-sm">
        {t}
      </li>
    ))}
  </ul>
)

const link = (href) =>
  href && (
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-line">
      {work.linkLabel}
    </a>
  )

export default function Project() {
  const [open, setOpen] = useState(null)
  return (
    <section id="loyiha" aria-labelledby="loyiha-sarlavha" className="section bg-white">
      <h2 id="loyiha-sarlavha" className="title">
        {projects.length > 1 ? work.titleMany : work.title}
      </h2>
      {projects.map((p) => (
        <article key={p.title} className="mt-8 grid items-center gap-x-[4vw] gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="rounded-3xl bg-sage p-4 sm:p-[2.5vw]">
            <Preview project={p} />
          </div>
          <div>
            <h3 className="text-3xl leading-tight font-bold">{p.title}</h3>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">{p.text}</p>
            <dl className="mt-6 border-y border-line py-4">
              <dt className="mb-2 text-sm text-muted">{work.toolsLabel}</dt>
              <dd>{tools(p.tools)}</dd>
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="button" aria-haspopup="dialog" data-open onClick={() => setOpen(p)} className="btn btn-primary">
                {work.open}
              </button>
              {link(p.link)}
            </div>
          </div>
        </article>
      ))}

      {open && (
        <Modal title={open.title} closeLabel={work.close} onClose={() => setOpen(null)}>
          <Preview project={open} />
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {open.details.map((d) => (
              <div key={d.title} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-bold text-clay">{d.title}</dt>
                <dd>{d.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            {tools(open.tools)}
            {link(open.link)}
          </div>
        </Modal>
      )}
    </section>
  )
}
