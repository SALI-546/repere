import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowLeftRight, CalendarDays, Footprints, MapPin, Trophy } from 'lucide-react'
import { findMatch, findPlayer, playerName, type Compo, type Evenement, type Match } from '../data/demo'
import { Container, Crest, VerifiedBadge, usePageMeta } from '../components/ui'
import { NotFound } from './NotFound'

export function MatchPage() {
  const m = findMatch(useParams().id)
  if (!m) return <NotFound />
  return <Feuille m={m} />
}

function Feuille({ m }: { m: Match }) {
  usePageMeta(`${m.dom.court} ${m.score[0]}-${m.score[1]} ${m.ext.court}`, `Feuille de match ${m.dom.nom} contre ${m.ext.nom}, ${m.competition}, ${m.date}.`)
  const evts = [...m.evenements].sort((a, b) => a.minute - b.minute)
  return (
    <>
      <section className="pitch-lines bg-pitch-deep text-white">
        <Container className="pb-8 pt-4">
          <Link to="/matchs" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
            <ArrowLeft size={18} aria-hidden /> Matchs
          </Link>
          <p className="mt-2 text-center text-xs font-bold uppercase tracking-[0.14em] text-gold">
            {m.competition} · {m.journee}
          </p>
          <div className="mx-auto mt-5 grid max-w-2xl grid-cols-[1fr_auto_1fr] items-center gap-3">
            <Side nom={m.dom.nom} court={m.dom.court} couleur={m.dom.couleur} />
            <div className="text-center">
              <h1 className="sr-only">{m.dom.nom} {m.score[0]} – {m.score[1]} {m.ext.nom}</h1>
              <p aria-hidden className="font-display text-5xl font-black num sm:text-6xl">
                {m.score[0]}<span className="mx-2 text-white/40">–</span>{m.score[1]}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/60">Terminé</p>
            </div>
            <Side nom={m.ext.nom} court={m.ext.court} couleur={m.ext.couleur} />
          </div>
          <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/75">
            <li className="flex items-center gap-1.5"><CalendarDays size={15} aria-hidden /> {m.date}, {m.heure}</li>
            <li className="flex items-center gap-1.5"><MapPin size={15} aria-hidden /> {m.terrain}</li>
          </ul>
          <div className="mt-4 flex justify-center"><VerifiedBadge onDark long /></div>
        </Container>
      </section>

      <Container className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <section>
          <h2 className="mb-3 text-xl font-extrabold">Chronologie</h2>
          <ol className="card divide-y divide-line">
            {evts.map((e, i) => (
              <EventRow key={i} e={e} />
            ))}
            <li className="flex items-center justify-center gap-2 py-3 text-xs font-semibold uppercase tracking-wider text-muted">
              <Trophy size={14} aria-hidden /> Fin du match · {m.score[0]} – {m.score[1]}
            </li>
          </ol>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-extrabold">Compositions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Lineup titre={m.dom.court} couleur={m.dom.couleur} titulaires={m.compoDom} banc={m.bancDom} />
            <Lineup titre={m.ext.court} couleur={m.ext.couleur} titulaires={m.compoExt} banc={m.bancExt} />
          </div>
        </section>
      </Container>
    </>
  )
}

function Side({ nom, court, couleur }: { nom: string; court: string; couleur: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <Crest court={court} couleur={couleur} size={56} />
      <p className="font-display text-sm font-bold leading-tight sm:text-base">{nom}</p>
    </div>
  )
}

function Ref({ r }: { r: string }) {
  const p = findPlayer(r)
  if (!p) return <>{r}</>
  return (
    <Link to={`/joueur/${p.id}`} className="font-semibold text-pitch underline decoration-pitch/30 underline-offset-2 hover:decoration-pitch">
      #{p.numero} {playerName(r)}
    </Link>
  )
}

export function EventRow({ e }: { e: Evenement }) {
  const right = e.equipe === 'ext'
  return (
    <li className={`flex items-center gap-3 px-4 py-3 ${right ? 'flex-row-reverse text-right' : ''}`}>
      <span className="w-10 shrink-0 text-center font-display text-sm font-extrabold text-muted num">{e.minute}&apos;</span>
      <EventIcon type={e.type} />
      <div className="min-w-0 flex-1 text-sm">
        {e.type === 'but' && (
          <>
            <p className="font-bold">But · <Ref r={e.joueur} /></p>
            {e.passeur && <p className="text-muted">Passe : <Ref r={e.passeur} /></p>}
          </>
        )}
        {e.type === 'passe' && <p className="font-semibold">Passe décisive · <Ref r={e.joueur} /></p>}
        {e.type === 'jaune' && <p>Carton jaune · <Ref r={e.joueur} /></p>}
        {e.type === 'rouge' && <p>Carton rouge · <Ref r={e.joueur} /></p>}
        {e.type === 'remplacement' && (
          <>
            <p><span className="text-pitch">Entre</span> · <Ref r={e.entrant ?? ''} /></p>
            <p className="text-muted"><span className="text-red-600">Sort</span> · <Ref r={e.joueur} /></p>
          </>
        )}
      </div>
    </li>
  )
}

export function EventIcon({ type }: { type: Evenement['type'] }) {
  if (type === 'but')
    return (
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-pitch text-white" aria-label="But">
        <BallIcon />
      </span>
    )
  if (type === 'passe')
    return (
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-pitch-soft text-pitch" aria-label="Passe décisive">
        <Footprints size={16} aria-hidden />
      </span>
    )
  if (type === 'remplacement')
    return (
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-ink" aria-label="Remplacement">
        <ArrowLeftRight size={16} aria-hidden />
      </span>
    )
  return (
    <span className="grid size-8 shrink-0 place-items-center" aria-label={type === 'jaune' ? 'Carton jaune' : 'Carton rouge'}>
      <span className={`block h-5 w-3.5 rounded-[3px] ${type === 'jaune' ? 'bg-gold' : 'bg-red-600'}`} />
    </span>
  )
}

export function BallIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m12 7.5 4.3 3.1-1.6 5h-5.4l-1.6-5z" fill="currentColor" />
      <path d="M12 2.5v5M16.3 10.6l4.6-1.6M14.7 15.6l2.8 4.1M9.3 15.6l-2.8 4.1M7.7 10.6 3.1 9" />
    </svg>
  )
}

function Lineup({ titre, couleur, titulaires, banc }: { titre: string; couleur: string; titulaires: Compo[]; banc: Compo[] }) {
  return (
    <div className="card overflow-hidden">
      <p className="px-3 py-2 font-display text-sm font-extrabold text-white" style={{ background: couleur }}>{titre}</p>
      <ul className="divide-y divide-line">
        {titulaires.map((c) => <LineupRow key={c.nom} c={c} />)}
      </ul>
      <p className="bg-paper px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">Remplaçants</p>
      <ul className="divide-y divide-line">
        {banc.map((c) => <LineupRow key={c.nom} c={c} />)}
      </ul>
    </div>
  )
}

function LineupRow({ c }: { c: Compo }) {
  const p = c.id ? findPlayer(c.id) : undefined
  const inner = (
    <>
      <span className="w-6 shrink-0 text-right font-display text-xs font-extrabold text-muted num">{c.numero}</span>
      <span className="truncate">{p ? p.nom : c.nom}</span>
    </>
  )
  return (
    <li>
      {p ? (
        <Link to={`/joueur/${p.id}`} className="flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-pitch hover:bg-pitch-soft">
          {inner}
        </Link>
      ) : (
        <span className="flex min-h-11 items-center gap-2 px-3 text-sm">{inner}</span>
      )}
    </li>
  )
}
