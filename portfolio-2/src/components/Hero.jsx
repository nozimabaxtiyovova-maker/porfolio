import { profile, hero } from '../data.js'
import Scene from './Scene.jsx'

export default function Hero() {
  return (
    <div className="hero relative grid overflow-hidden bg-sage lg:h-[calc(100svh-var(--head))] lg:min-h-[34rem] lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[minmax(0,1fr)]">
      <div className="relative z-10 flex items-center px-[var(--pad)] pt-10 pb-4 lg:py-10">
        <div className="w-full max-w-[32rem]">
          <h1 className="text-[clamp(2.75rem,11vw,4.5rem)] leading-[1.02] font-extrabold tracking-tight lg:text-[clamp(2.75rem,4.5vw,6.5rem)]">{hero.title}</h1>
          <p className="mt-5 max-w-[32ch] text-lg leading-relaxed lg:text-xl">{hero.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#mavzular" className="btn btn-primary">
              {hero.topics}
            </a>
            <a href="#loyiha" className="link py-2 font-bold">
              {hero.project}
            </a>
          </div>
        </div>
      </div>

      {profile.photo ? (
        <img src={profile.photo} alt={profile.name} className="h-full min-h-0 w-full object-cover lg:w-[44vw]" />
      ) : (
        <Scene label={hero.art} className="aspect-[956/724] w-full self-end lg:h-full lg:w-auto lg:max-w-[67vw]" />
      )}
    </div>
  )
}
