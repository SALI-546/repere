import { Container, usePageMeta } from '../components/ui'

const mission = [
  'Au Bénin, des milliers de jeunes jouent chaque week-end sans que personne ne garde trace de leur jeu.',
  'Les recruteurs n’ont ni chiffres fiables ni vidéos pour les découvrir.',
  'Repéré Foot envoie un correspondant au bord du terrain : il note chaque but, passe et carton.',
  'Chaque joueur obtient une fiche vérifiée, son passeport de footballeur.',
  'Il la partage en un message WhatsApp, et son talent voyage plus loin que son quartier.',
]

const equipe = [
  { nom: 'AÏHOUNDE Kantchénaï Brice Maolo', role: 'Porteur du projet', bio: 'Enseignant et ancien joueur d’Adjidja FC.' },
  { nom: 'NONGNI Karl', role: 'Expert football', bio: 'Ancien joueur du championnat au Bénin et au Gabon. Connaît les terrains, les clubs et les académies.' },
]

export function About() {
  usePageMeta('À propos', 'La mission de Repéré Foot et l’équipe qui construit le passeport du joueur local béninois.')
  return (
    <Container className="py-10">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-pitch">À propos</p>
      <h1 className="display mt-2 max-w-3xl text-4xl sm:text-6xl">Aucun talent ne doit passer inaperçu.</h1>
      <ol className="mt-8 max-w-2xl space-y-4">
        {mission.map((l, i) => (
          <li key={l} className="flex gap-4 text-lg leading-relaxed">
            <span className="mt-0.5 font-display text-lg font-black text-pitch num">0{i + 1}</span>
            {l}
          </li>
        ))}
      </ol>
      <h2 className="mt-14 text-2xl font-extrabold sm:text-3xl">L’équipe</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {equipe.map((p) => (
          <div key={p.nom} className="card flex gap-4 p-6">
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-pitch font-display text-xl font-black text-white">
              {p.nom.startsWith('[') ? '?' : p.nom.split(' ').slice(0, 2).map((w) => w[0]).join('')}
            </span>
            <div>
              <p className="font-display text-lg font-extrabold">{p.nom}</p>
              <p className="text-sm font-semibold text-pitch">{p.role}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.bio}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-12 inline-block rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">Prototype de démonstration, décembre 2026</p>
    </Container>
  )
}
