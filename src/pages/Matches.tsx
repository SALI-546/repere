import { matches } from '../data/demo'
import { Container, MatchCard, usePageMeta } from '../components/ui'

export function Matches() {
  usePageMeta('Matchs', 'Les derniers matchs notés par les correspondants Repéré : scores, buteurs et compositions.')
  const jours = [...new Set(matches.map((m) => m.date))]
  return (
    <Container className="py-8">
      <h1 className="display text-4xl sm:text-5xl">Matchs</h1>
      <p className="mt-2 text-muted">Chaque feuille de match est remplie en direct par un correspondant.</p>
      {jours.map((d) => (
        <section key={d} className="mt-8">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-pitch">{d}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {matches.filter((m) => m.date === d).map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      ))}
    </Container>
  )
}
