import { useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react'
import { Check, ClipboardList, Eye, Radio, Star, UsersRound } from 'lucide-react'
import { Container, usePageMeta } from '../components/ui'

const offres = [
  { titre: 'Fiche joueur', prix: 'Gratuit', unite: 'pour toujours', texte: 'La fiche de base avec les stats vérifiées et le lien à partager.', mise: false },
  { titre: 'Organisateur', prix: '2 500 FCFA', unite: 'par match couvert', texte: 'Un correspondant, la feuille de match numérique et les résultats en direct.', mise: true },
  { titre: 'Académie', prix: '5 000 FCFA', unite: 'par mois', texte: 'Tous vos joueurs sur un espace, visibles par les recruteurs.', mise: false },
  { titre: 'Fiche mise en avant', prix: '500 FCFA', unite: 'par mois', texte: 'Le joueur apparaît en tête des recherches de sa ville et de son poste.', mise: false },
]

export function Pro() {
  usePageMeta('Académies et organisateurs', 'Feuille de match numérique, résultats en direct et visibilité des joueurs : les offres Repéré Foot pour académies et organisateurs.')
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="bg-gold">
        <Container className="py-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/70">Académies et organisateurs</p>
          <h1 className="display mt-2 max-w-3xl text-4xl sm:text-6xl">Vos matchs méritent une vraie feuille de match.</h1>
        </Container>
      </section>

      <Container className="mt-10 grid gap-4 md:grid-cols-2">
        <Benefit
          icon={<UsersRound size={22} aria-hidden />}
          titre="Pour une académie"
          points={['Gérer les fiches de tous ses joueurs', 'Les montrer aux recruteurs et aux clubs', 'Suivre la progression saison après saison']}
        />
        <Benefit
          icon={<ClipboardList size={22} aria-hidden />}
          titre="Pour un organisateur"
          points={['Une feuille de match numérique, sans papier perdu', 'Les résultats en direct pour le public', 'Des statistiques propres pour chaque joueur']}
        />
      </Container>

      <Container className="mt-14">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Tarifs</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offres.map((o) => (
            <div key={o.titre} className={`card relative flex flex-col p-6 ${o.mise ? 'ring-2 ring-pitch' : ''}`}>
              {o.mise && <span className="absolute -top-3 left-6 rounded-full bg-pitch px-3 py-1 text-xs font-bold text-white">Le plus demandé</span>}
              <p className="font-display font-bold text-muted">{o.titre}</p>
              <p className="mt-2 font-display text-3xl font-black num">{o.prix}</p>
              <p className="text-sm text-muted">{o.unite}</p>
              <p className="mt-4 text-[15px] leading-relaxed">{o.texte}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Parlons de votre saison</h2>
          <p className="mt-2 text-muted">Laissez vos coordonnées, l’équipe Repéré Foot vous rappelle.</p>
          <ul className="mt-6 space-y-3 text-[15px]">
            <li className="flex gap-3"><Radio className="shrink-0 text-pitch" size={20} aria-hidden /> Un correspondant formé sur vos matchs</li>
            <li className="flex gap-3"><Eye className="shrink-0 text-pitch" size={20} aria-hidden /> Vos joueurs visibles dès le premier match</li>
            <li className="flex gap-3"><Star className="shrink-0 text-pitch" size={20} aria-hidden /> Paiement par Mobile Money</li>
          </ul>
        </div>
        {sent ? (
          <div role="status" className="card grid place-items-center p-10 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-pitch text-white"><Check size={28} aria-hidden /></span>
            <p className="mt-4 font-display text-xl font-extrabold">Merci, c’est noté.</p>
            <p className="mt-1 text-sm text-muted">Démonstration : aucun message n’a été envoyé.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="card grid gap-4 p-6">
            <Field id="nom" label="Nom et prénom" autoComplete="name" />
            <Field id="structure" label="Académie, club ou tournoi" />
            <Field id="tel" label="Téléphone (WhatsApp)" type="tel" autoComplete="tel" inputMode="tel" />
            <div className="grid gap-1.5">
              <label htmlFor="profil" className="text-sm font-semibold">Vous êtes</label>
              <select id="profil" className="min-h-12 rounded-xl border border-line bg-white px-3 text-base">
                <option>Une académie</option>
                <option>Un organisateur de tournoi</option>
                <option>Un club</option>
                <option>Un recruteur</option>
              </select>
            </div>
            <button className="min-h-12 rounded-full bg-pitch font-display font-extrabold text-white transition hover:bg-pitch-dark">
              Être rappelé
            </button>
            <p className="text-center text-xs text-muted">Formulaire de démonstration, rien n’est envoyé.</p>
          </form>
        )}
      </Container>
    </>
  )
}

function Benefit({ icon, titre, points }: { icon: ReactNode; titre: string; points: string[] }) {
  return (
    <div className="card p-6">
      <span className="grid size-12 place-items-center rounded-2xl bg-pitch text-white">{icon}</span>
      <h2 className="mt-4 text-xl font-extrabold">{titre}</h2>
      <ul className="mt-3 space-y-2">
        {points.map((p) => (
          <li key={p} className="flex gap-2 text-[15px]">
            <Check size={18} className="mt-0.5 shrink-0 text-pitch" aria-hidden /> {p}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Field({ id, label, ...rest }: { id: string; label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <input id={id} required className="min-h-12 rounded-xl border border-line px-3 text-base outline-none focus:border-pitch" {...rest} />
    </div>
  )
}
