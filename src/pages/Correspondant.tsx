import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeftRight, Camera, Check, Footprints, Pause, Play, RotateCcw, Send, X } from 'lucide-react'
import { findPlayer, matches, type Compo, type Evenement } from '../data/demo'
import { Container, Crest, usePageMeta } from '../components/ui'
import { BallIcon, EventRow } from './MatchPage'

type Action = Evenement['type']
type Side = 'dom' | 'ext'
type Pending = { type: Action; equipe?: Side; sortant?: string }

const actions: { type: Action; label: string; className: string; icon: ReactNode }[] = [
  { type: 'but', label: 'But', className: 'col-span-2 bg-pitch text-white hover:bg-pitch-dark', icon: <BallIcon size={26} /> },
  { type: 'passe', label: 'Passe décisive', className: 'bg-white text-ink ring-1 ring-line hover:ring-pitch', icon: <Footprints size={24} aria-hidden /> },
  { type: 'remplacement', label: 'Remplacement', className: 'bg-white text-ink ring-1 ring-line hover:ring-pitch', icon: <ArrowLeftRight size={24} aria-hidden /> },
  { type: 'jaune', label: 'Carton jaune', className: 'bg-gold text-ink hover:bg-gold-dark', icon: <span className="block h-6 w-4 rounded-[3px] bg-ink/80" aria-hidden /> },
  { type: 'rouge', label: 'Carton rouge', className: 'bg-red-600 text-white hover:bg-red-700', icon: <span className="block h-6 w-4 rounded-[3px] bg-white" aria-hidden /> },
]

const ref = (c: Compo) => c.id ?? c.nom
const label = (c: Compo) => `${c.numero} · ${c.id ? findPlayer(c.id)?.nom : c.nom}`

export function Correspondant() {
  usePageMeta('Espace correspondant', 'Démonstration : le correspondant Repéré note le match en direct sur son téléphone.')
  const [matchId, setMatchId] = useState(matches[0].id)
  const m = matches.find((x) => x.id === matchId)!
  const [sec, setSec] = useState(0)
  const [running, setRunning] = useState(false)
  const [events, setEvents] = useState<Evenement[]>([])
  const [field, setField] = useState({ dom: m.compoDom, ext: m.compoExt, bancDom: m.bancDom, bancExt: m.bancExt })
  const [pending, setPending] = useState<Pending | null>(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [running])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(t)
  }, [toast])

  function choose(id: string) {
    setMatchId(id)
    const n = matches.find((x) => x.id === id)!
    setField({ dom: n.compoDom, ext: n.compoExt, bancDom: n.bancDom, bancExt: n.bancExt })
    setEvents([])
    setSec(0)
    setRunning(false)
  }

  const minute = Math.min(Math.floor(sec / 60) + 1, 90)
  const score = (side: Side) => events.filter((e) => e.type === 'but' && e.equipe === side).length

  function pick(equipe: Side, c: Compo) {
    if (!pending) return
    if (pending.type === 'remplacement' && !pending.sortant) {
      setPending({ ...pending, equipe, sortant: ref(c) })
      return
    }
    const e: Evenement = pending.type === 'remplacement'
      ? { minute, type: 'remplacement', equipe, joueur: pending.sortant!, entrant: ref(c) }
      : { minute, type: pending.type, equipe, joueur: ref(c) }
    if (pending.type === 'remplacement') {
      const on = equipe === 'dom' ? 'dom' : 'ext'
      const bench = equipe === 'dom' ? 'bancDom' : 'bancExt'
      const out = field[on].find((x) => ref(x) === pending.sortant)!
      setField({ ...field, [on]: field[on].map((x) => (x === out ? c : x)), [bench]: field[bench].filter((x) => x !== c).concat(out) })
    }
    setEvents((list) => [e, ...list])
    setToast(`${actions.find((a) => a.type === e.type)!.label} ajouté à la ${minute}e minute`)
    setPending(null)
    if (!running && sec === 0) setRunning(true)
  }

  return (
    <Container className="py-6">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-pitch">Démonstration</p>
      <h1 className="display mt-1 text-4xl sm:text-5xl">Espace correspondant</h1>
      <p className="mt-2 max-w-xl text-muted">Au bord du terrain, une seule main suffit : un geste par action, la fiche du joueur se met à jour.</p>

      <label htmlFor="match" className="mt-6 block text-sm font-semibold">Match couvert</label>
      <select
        id="match"
        value={matchId}
        onChange={(e) => choose(e.target.value)}
        className="mt-1.5 min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-base shadow-card sm:max-w-md"
      >
        {matches.map((x) => (
          <option key={x.id} value={x.id}>{x.dom.court} – {x.ext.court} · {x.competition}</option>
        ))}
      </select>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="pitch-lines rounded-card bg-pitch-deep p-5 text-white shadow-lift">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Crest court={m.dom.court} couleur={m.dom.couleur} size={44} />
                <span className="text-xs font-semibold">{m.dom.court}</span>
              </div>
              <div>
                <p className="font-display text-5xl font-black num" aria-live="polite">{score('dom')} – {score('ext')}</p>
                <p className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-sm font-extrabold num ${running ? 'bg-gold text-ink' : 'bg-white/15'}`}>
                  {running && <span className="size-2 animate-pulse rounded-full bg-red-600" aria-hidden />}
                  {String(Math.floor(sec / 60)).padStart(2, '0')}:{String(sec % 60).padStart(2, '0')}
                </p>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Crest court={m.ext.court} couleur={m.ext.couleur} size={44} />
                <span className="text-xs font-semibold">{m.ext.court}</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setRunning(!running)}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white font-display font-extrabold text-ink"
              >
                {running ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
                {running ? 'Pause' : sec ? 'Reprendre' : 'Coup d’envoi'}
              </button>
              <button type="button" onClick={() => choose(matchId)} aria-label="Remettre à zéro" className="grid size-12 place-items-center rounded-full bg-white/15 hover:bg-white/25">
                <RotateCcw size={18} aria-hidden />
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {actions.map((a) => (
              <button
                key={a.type}
                type="button"
                onClick={() => setPending({ type: a.type })}
                className={`flex min-h-[76px] items-center justify-center gap-3 rounded-card px-3 [&>svg]:shrink-0 [&>span]:shrink-0 font-display text-base font-extrabold shadow-card transition active:scale-[0.98] ${a.className}`}
              >
                {a.icon}
                {a.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setToast('Vidéo ajoutée (démo)')}
              className="col-span-2 flex min-h-[64px] items-center justify-center gap-3 rounded-card bg-ink font-display text-base font-extrabold text-white shadow-card transition hover:bg-pitch-deep active:scale-[0.98]"
            >
              <Camera size={22} aria-hidden /> Filmer l’action
            </button>
          </div>
        </div>

        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold">Chronologie</h2>
            <button
              type="button"
              disabled={!events.length}
              onClick={() => { setRunning(false); setToast('Feuille envoyée (démo) : les fiches sont à jour') }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-pitch px-4 text-sm font-bold text-white transition hover:bg-pitch-dark disabled:opacity-40"
            >
              <Send size={16} aria-hidden /> Envoyer la feuille
            </button>
          </div>
          {events.length ? (
            <ol className="card divide-y divide-line">
              {events.map((e, i) => <EventRow key={events.length - i} e={e} />)}
            </ol>
          ) : (
            <p className="card p-6 text-center text-sm text-muted">Aucune action pour l’instant. Appuie sur « But » ou un carton pour commencer.</p>
          )}
        </section>
      </div>

      {pending && (
        <PickSheet
          title={
            pending.type === 'remplacement'
              ? pending.sortant ? 'Qui entre ?' : 'Qui sort ?'
              : actions.find((a) => a.type === pending.type)!.label
          }
          teams={
            pending.type === 'remplacement' && pending.sortant
              ? [{ side: pending.equipe!, nom: pending.equipe === 'dom' ? m.dom.court : m.ext.court, list: pending.equipe === 'dom' ? field.bancDom : field.bancExt }]
              : [
                  { side: 'dom', nom: m.dom.court, list: field.dom },
                  { side: 'ext', nom: m.ext.court, list: field.ext },
                ]
          }
          onPick={pick}
          onClose={() => setPending(null)}
        />
      )}

      {toast && (
        <p role="status" className="fixed inset-x-4 bottom-28 z-50 mx-auto flex max-w-sm items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white shadow-lift lg:bottom-12">
          <Check size={18} className="shrink-0 text-gold" aria-hidden /> {toast}
        </p>
      )}
    </Container>
  )
}

function PickSheet({ title, teams, onPick, onClose }: {
  title: string
  teams: { side: Side; nom: string; list: Compo[] }[]
  onPick: (side: Side, c: Compo) => void
  onClose: () => void
}) {
  const [side, setSide] = useState<Side>(teams[0].side)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  const team = teams.find((t) => t.side === side) ?? teams[0]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85dvh] w-full max-w-md overflow-hidden rounded-t-3xl bg-white shadow-lift sm:rounded-3xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id="sheet-title" className="text-lg font-extrabold">{title}</h2>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Fermer" className="grid size-11 place-items-center rounded-full hover:bg-paper">
            <X size={20} aria-hidden />
          </button>
        </div>
        {teams.length > 1 && (
          <div className="flex gap-1 p-2" role="tablist" aria-label="Équipe">
            {teams.map((t) => (
              <button
                key={t.side}
                type="button"
                role="tab"
                aria-selected={side === t.side}
                onClick={() => setSide(t.side)}
                className={`min-h-11 flex-1 rounded-full text-sm font-bold ${side === t.side ? 'bg-pitch text-white' : 'bg-paper text-muted'}`}
              >
                {t.nom}
              </button>
            ))}
          </div>
        )}
        <ul className="max-h-[60dvh] divide-y divide-line overflow-y-auto pb-[env(safe-area-inset-bottom)]">
          {team.list.map((c) => (
            <li key={ref(c)}>
              <button type="button" onClick={() => onPick(team.side, c)} className="flex min-h-12 w-full items-center px-5 text-left text-[15px] hover:bg-pitch-soft">
                {label(c)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
