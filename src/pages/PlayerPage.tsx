import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, Footprints, Lock, MapPin, Play, Ruler, Shield, Cake, Video } from 'lucide-react'
import { findMatch, findPlayer, type Player } from '../data/demo'
import { Avatar, Container, MiniPitch, VerifiedBadge, photoUrl, usePageMeta } from '../components/ui'
import { NotFound } from './NotFound'

type Tab = 'stats' | 'videos' | 'parcours'

export function PlayerPage() {
  const { id } = useParams()
  const p = findPlayer(id)
  if (!p) return <NotFound />
  return <Fiche key={p.id} p={p} />
}

function Fiche({ p }: { p: Player }) {
  usePageMeta(`#${p.numero} ${p.nom}, ${p.poste}`, `Fiche Repéré Foot : ${p.poste} à ${p.club}, ${p.saison.buts} buts et ${p.saison.passes} passes décisives cette saison. Stats vérifiées.`)
  const [tab, setTab] = useState<Tab>('stats')
  const [contact, setContact] = useState(false)
  const url = `${window.location.origin}${import.meta.env.BASE_URL}joueur/${p.id}`
  const message = `Voici ma fiche Repéré Foot : ${p.nom}, ${p.poste.toLowerCase()} (${p.club}). Cette saison : ${p.saison.buts} buts et ${p.saison.passes} passes décisives, stats vérifiées. ${url}`
  const s = p.saison

  return (
    <>
      <section className="pitch-lines relative bg-pitch-deep text-white">
        <Container className="pb-6 pt-4 lg:pb-10 lg:pt-6">
          <Link to="/joueurs" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
            <ArrowLeft size={18} aria-hidden /> Joueurs
          </Link>
          <div className="mt-2 grid gap-6 md:grid-cols-[260px_1fr] md:items-end lg:grid-cols-[340px_1fr_220px] lg:gap-10">
            <figure className="relative">
              <div className="relative overflow-hidden rounded-card bg-pitch">
                {p.photo ? (
                  <img src={photoUrl(p.photo)} alt={`Photo du joueur ${p.nom}`} className="aspect-[4/5] max-h-[460px] w-full object-cover object-top" />
                ) : (
                  <div className="grid aspect-[4/5] max-h-[460px] place-items-center bg-pitch">
                    <Avatar player={p} size={140} className="bg-white" />
                  </div>
                )}
                <span className="absolute left-3 top-3 grid size-14 place-items-center rounded-2xl bg-gold font-display text-2xl font-black text-ink shadow-lift num">
                  {p.numero}
                </span>
              </div>
              {p.credit && <figcaption className="mt-1.5 text-right text-xs text-white/60">{p.credit}</figcaption>}
            </figure>

            <div>
              <VerifiedBadge onDark long />
              <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-gold">{p.poste}</p>
              <h1 className="display mt-1 text-4xl sm:text-5xl">{p.nom}</h1>
              <p className="mt-2 flex items-center gap-2 text-white/85">
                <Shield size={17} aria-hidden /> {p.club}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-5 lg:grid-cols-4">
                <Fact icon={<Cake size={16} />} label="Âge" value={`${p.age} ans`} />
                <Fact icon={<MapPin size={16} />} label="Ville" value={p.ville} />
                <Fact icon={<Footprints size={16} />} label="Pied fort" value={p.pied} />
                <Fact icon={<Ruler size={16} />} label="Taille" value={p.taille} />
              </dl>
            </div>

            <div className="hidden lg:block">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/60">Poste</p>
              <div className="h-[300px] rounded-card bg-white/5 p-3 ring-1 ring-white/10">
                <MiniPitch code={p.code} label={p.poste} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="relative z-10 -mt-1 lg:-mt-6">
        <dl className="card grid grid-cols-5 divide-x divide-line py-4">
          <Big label="Matchs" value={s.matchs} />
          <Big label="Buts" value={s.buts} accent />
          <Big label="Passes D." value={s.passes} />
          <Big label="Minutes" value={s.minutes} />
          <div className="flex flex-col-reverse items-center gap-0.5 px-1">
            <dt className="text-[11px] font-medium text-muted sm:text-xs">Cartons</dt>
            <dd className="flex items-center gap-1 font-display text-lg font-black num sm:gap-1.5 sm:text-2xl">
              <span className="inline-block h-3.5 w-2.5 rounded-[2px] bg-gold" aria-label="jaunes" />
              {s.jaunes}
              <span className="inline-block h-3.5 w-2.5 rounded-[2px] bg-red-600" aria-label="rouges" />
              {s.rouges}
            </dd>
          </div>
        </dl>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-4 font-display text-[15px] font-extrabold sm:px-6 sm:text-base text-ink shadow-card transition hover:bg-gold-dark"
          >
            <WhatsApp /> Partager ma fiche sur WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setContact(true)}
            aria-expanded={contact}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-white px-6 font-semibold transition hover:border-ink/40"
          >
            <Lock size={18} aria-hidden /> Contacter (recruteurs)
          </button>
        </div>
        {contact && (
          <p role="status" className="mt-3 flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm text-white">
            <Lock size={16} className="shrink-0 text-gold" aria-hidden />
            Réservé aux recruteurs vérifiés, bientôt disponible.
          </p>
        )}

        <div className="mt-8 lg:hidden">
          <div className="card flex items-center gap-4 p-4">
            <div className="h-36 w-28 shrink-0">
              <MiniPitch code={p.code} label={p.poste} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Poste principal</p>
              <p className="mt-1 font-display text-xl font-extrabold">{p.poste}</p>
              <p className="mt-1 text-sm text-muted">Pied {p.pied.toLowerCase()} · {p.taille}</p>
            </div>
          </div>
        </div>

        <div role="tablist" aria-label="Détails du joueur" className="mt-8 flex gap-1 rounded-full bg-white p-1 shadow-card sm:max-w-md">
          {([['stats', 'Stats'], ['videos', 'Vidéos'], ['parcours', 'Parcours']] as const).map(([k, label]) => (
            <button
              key={k}
              role="tab"
              id={`tab-${k}`}
              aria-selected={tab === k}
              aria-controls={`panel-${k}`}
              onClick={() => setTab(k)}
              className={`min-h-11 flex-1 rounded-full text-sm font-bold transition ${tab === k ? 'bg-pitch text-white' : 'text-muted hover:text-ink'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-4">
          {tab === 'stats' && <StatsTable p={p} />}
          {tab === 'videos' && <Videos p={p} />}
          {tab === 'parcours' && <Parcours p={p} />}
        </div>
      </Container>
    </>
  )
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-0.5 flex items-center gap-1.5 text-xs text-white/60">
        <span aria-hidden>{icon}</span>
        {label}
      </dt>
      <dd className="font-display text-lg font-bold">{value}</dd>
    </div>
  )
}

function Big({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="flex flex-col-reverse items-center gap-0.5 px-1">
      <dt className="text-[11px] font-medium text-muted sm:text-xs">{label}</dt>
      <dd className={`font-display text-lg font-black num sm:text-3xl ${accent ? 'text-pitch' : ''}`}>{value}</dd>
    </div>
  )
}

function StatsTable({ p }: { p: Player }) {
  const res = { V: 'bg-pitch text-white', N: 'bg-line text-ink', D: 'bg-red-600 text-white' }
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[520px] text-sm">
        <caption className="sr-only">Statistiques par match</caption>
        <thead>
          <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
            <th scope="col" className="px-4 py-3 font-semibold">Match</th>
            <th scope="col" className="px-2 py-3 text-center font-semibold">Rés.</th>
            <th scope="col" className="px-2 py-3 text-center font-semibold">Min</th>
            <th scope="col" className="px-2 py-3 text-center font-semibold">Buts</th>
            <th scope="col" className="px-2 py-3 text-center font-semibold">Passes</th>
            <th scope="col" className="px-4 py-3 text-center font-semibold">Cartons</th>
          </tr>
        </thead>
        <tbody>
          {p.matchs.map((l) => {
            const m = findMatch(l.match)
            return (
              <tr key={l.match} className="border-b border-line last:border-0">
                <td className="px-4 py-3">
                  {m ? (
                    <Link to={`/match/${m.id}`} className="font-semibold text-pitch hover:underline">{l.adversaire}</Link>
                  ) : (
                    <span className="font-semibold">{l.adversaire}</span>
                  )}
                  <span className="block text-xs text-muted">{l.date}</span>
                </td>
                <td className="px-2 py-3 text-center">
                  <span className={`inline-grid size-7 place-items-center rounded-lg text-xs font-bold ${res[l.resultat]}`}>{l.resultat}</span>
                  <span className="mt-0.5 block text-xs text-muted num">{l.score}</span>
                </td>
                <td className="px-2 py-3 text-center num">{l.minutes}&apos;</td>
                <td className="px-2 py-3 text-center font-bold num">{l.buts}</td>
                <td className="px-2 py-3 text-center num">{l.passes}</td>
                <td className="px-4 py-3 text-center num">{l.cartons ? <span className="inline-block h-4 w-3 rounded-[2px] bg-gold align-middle" aria-label="carton jaune" /> : '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function Videos({ p }: { p: Player }) {
  const [played, setPlayed] = useState<number | null>(null)
  const clips = [
    { titre: p.saison.buts ? `But contre ${p.matchs[0]?.adversaire}` : `Relance propre contre ${p.matchs[0]?.adversaire}`, duree: '0:24' },
    { titre: p.saison.passes ? 'Passe décisive en profondeur' : 'Duel gagné à la 70e', duree: '0:17' },
    { titre: 'Résumé de la saison', duree: '1:42' },
  ]
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        {clips.map((c, i) => (
          <button
            key={c.titre}
            type="button"
            onClick={() => setPlayed(i)}
            className="card group overflow-hidden text-left transition hover:shadow-lift"
          >
            <div className="pitch-lines relative grid aspect-video place-items-center overflow-hidden bg-pitch">
              {p.photo && <img src={photoUrl(p.photo)} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-40" />}
              <span className="relative grid size-14 place-items-center rounded-full bg-gold text-ink shadow-lift transition group-hover:scale-110">
                <Play size={24} fill="currentColor" aria-hidden />
              </span>
              <span className="absolute bottom-2 right-2 rounded-md bg-ink/80 px-1.5 py-0.5 text-xs font-semibold text-white num">{c.duree}</span>
            </div>
            <p className="flex items-center gap-2 p-3 text-sm font-semibold">
              <Video size={16} className="shrink-0 text-pitch" aria-hidden /> {c.titre}
            </p>
          </button>
        ))}
      </div>
      {played !== null && (
        <p role="status" className="mt-3 rounded-2xl bg-pitch-soft px-4 py-3 text-sm font-medium text-pitch">
          Vidéo de démonstration : « {clips[played].titre} ». Les vraies vidéos seront filmées par les correspondants.
        </p>
      )}
    </div>
  )
}

function Parcours({ p }: { p: Player }) {
  return (
    <ol className="card p-5">
      {p.parcours.map((c, i) => (
        <li key={c.saison} className="relative flex gap-4 pb-6 last:pb-0">
          {i < p.parcours.length - 1 && <span className="absolute left-[11px] top-7 h-[calc(100%-1rem)] w-0.5 bg-line" aria-hidden />}
          <span className={`mt-1 size-6 shrink-0 rounded-full border-4 ${i === 0 ? 'border-pitch bg-gold' : 'border-line bg-white'}`} aria-hidden />
          <div>
            <p className="text-xs font-semibold text-muted num">{c.saison}</p>
            <p className="font-display text-lg font-bold">{c.club}</p>
            <p className="text-sm text-muted">{c.niveau}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  )
}
