import { useSearchParams } from 'react-router'
import { Search, X } from 'lucide-react'
import { players } from '../data/demo'
import { Container, PlayerCard, usePageMeta } from '../components/ui'

const lignes = [
  { key: 'tous', label: 'Tous', codes: [] as string[] },
  { key: 'gardiens', label: 'Gardiens', codes: ['G'] },
  { key: 'defense', label: 'Défenseurs', codes: ['DD', 'DC', 'DG'] },
  { key: 'milieu', label: 'Milieux', codes: ['MDC', 'MC', 'MOC'] },
  { key: 'attaque', label: 'Attaquants', codes: ['AG', 'AD', 'BU'] },
]

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function Players() {
  usePageMeta('Joueurs', 'Cherche un joueur local béninois par nom, club ou poste et consulte ses statistiques vérifiées.')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const ligne = lignes.find((l) => l.key === params.get('ligne')) ?? lignes[0]

  const update = (k: string, v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true })
  }

  const list = players.filter(
    (p) =>
      (!ligne.codes.length || ligne.codes.includes(p.code)) &&
      (!q || norm(`${p.nom} ${p.club} ${p.poste} ${p.ville} ${p.code}`).includes(norm(q))),
  )

  return (
    <Container className="py-8">
      <h1 className="display text-4xl sm:text-5xl">Joueurs</h1>
      <p className="mt-2 text-muted">{players.length} fiches, dont 4 joueurs réels. Stats vérifiées au bord du terrain.</p>
      <div className="mt-6 flex items-center gap-2 rounded-full bg-white p-1.5 shadow-card">
        <Search size={20} className="ml-3 shrink-0 text-muted" aria-hidden />
        <label htmlFor="search" className="sr-only">Rechercher un joueur</label>
        <input
          id="search"
          type="search"
          value={q}
          onChange={(e) => update('q', e.target.value)}
          placeholder="Nom, club, poste ou ville"
          className="min-h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button type="button" onClick={() => update('q', '')} aria-label="Effacer" className="grid size-11 place-items-center rounded-full text-muted hover:bg-paper">
            <X size={18} aria-hidden />
          </button>
        )}
      </div>
      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filtrer par ligne">
        {lignes.map((l) => (
          <button
            key={l.key}
            type="button"
            aria-pressed={l.key === ligne.key}
            onClick={() => update('ligne', l.key === 'tous' ? '' : l.key)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition ${l.key === ligne.key ? 'bg-pitch text-white' : 'bg-white text-ink shadow-card hover:bg-pitch-soft'}`}
          >
            {l.label}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <PlayerCard key={p.id} player={p} />
          ))}
        </div>
      ) : (
        <p className="card mt-6 p-8 text-center text-muted">Aucun joueur ne correspond à « {q} ».</p>
      )}
    </Container>
  )
}
