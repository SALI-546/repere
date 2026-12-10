import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowRight, ClipboardPen, RefreshCw, Search, Share2 } from 'lucide-react'
import { matches, players } from '../data/demo'
import { Container, MatchCard, MoreLink, PlayerCard, SectionTitle, VerifiedBadge, photoUrl, usePageMeta } from '../components/ui'

const steps = [
  { icon: ClipboardPen, title: 'Un correspondant note le match', text: 'Au bord du terrain, il saisit buts, passes et cartons sur son téléphone.' },
  { icon: RefreshCw, title: 'La fiche se met à jour', text: 'Les statistiques du joueur changent dès la fin du match, avec le badge vérifié.' },
  { icon: Share2, title: 'Le joueur partage son lien', text: 'Un message WhatsApp suffit pour montrer son jeu à un club ou un recruteur.' },
]

export function Home() {
  usePageMeta('Le passeport du joueur local béninois', 'Montre ton jeu, fais-toi repérer : des fiches joueurs avec des statistiques vérifiées au bord du terrain.')
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const star = players[0]

  function submit(e: FormEvent) {
    e.preventDefault()
    navigate(q.trim() ? `/joueurs?q=${encodeURIComponent(q.trim())}` : '/joueurs')
  }

  return (
    <>
      <section className="relative overflow-hidden bg-pitch-deep text-white">
        <img
          src={photoUrl('joueur-1.jpg')}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[18%_20%] opacity-45 lg:left-auto lg:w-[56%] lg:object-[8%_15%] lg:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pitch-deep via-pitch-deep/75 to-pitch-deep/30 lg:bg-gradient-to-r lg:from-pitch-deep lg:from-[45%] lg:via-pitch-deep/55 lg:via-[62%] lg:to-transparent" />
        <Container className="relative grid grid-cols-[minmax(0,1fr)] gap-10 pb-10 pt-24 sm:pt-28 lg:grid-cols-[1.15fr_1fr] lg:pb-20 lg:pt-20">
          <div>
            <VerifiedBadge onDark />
            <h1 className="display mt-5 text-[2.9rem] sm:text-6xl lg:text-[5.2rem]">
              Montre ton jeu.
              <br />
              <span className="text-gold">Fais-toi repérer.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
              Le passeport du joueur local béninois : une fiche avec tes vraies statistiques, notées au bord du terrain, que tu partages en un message.
            </p>
            <form onSubmit={submit} role="search" className="mt-7 flex w-full max-w-lg items-center gap-2 rounded-full bg-white p-1.5 shadow-lift">
              <Search size={20} className="ml-3 shrink-0 text-muted" aria-hidden />
              <label htmlFor="q" className="sr-only">Rechercher un joueur</label>
              <input
                id="q"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Nom, club ou poste"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted"
              />
              <button className="min-h-11 shrink-0 rounded-full bg-gold px-4 font-display sm:px-5 text-sm font-extrabold text-ink transition hover:bg-gold-dark">
                Chercher
              </button>
            </form>
            <dl className="mt-8 grid max-w-md grid-cols-3 items-end gap-4 text-white sm:gap-8">
              <HeroStat value={`${players.length}`} label="joueurs suivis" />
              <HeroStat value={`${matches.length}`} label="matchs notés ce week-end" />
              <HeroStat value="100 %" label="stats vérifiées" />
            </dl>
          </div>
          <Link
            to={`/joueur/${star.id}`}
            className="hidden self-end justify-self-end rounded-card bg-white/95 p-4 text-ink shadow-lift backdrop-blur lg:block lg:w-72"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-pitch">Fiche du moment</p>
            <p className="mt-1 font-display text-lg font-extrabold">#{star.numero} {star.nom}</p>
            <p className="text-sm text-muted">{star.poste} · USCN</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                [star.saison.matchs, 'Matchs'],
                [star.saison.buts, 'Buts'],
                [star.saison.passes, 'Passes'],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-paper py-2">
                  <p className="font-display text-xl font-black num">{v}</p>
                  <p className="text-[11px] text-muted">{l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-pitch">
              Voir la fiche <ArrowRight size={16} aria-hidden />
            </p>
          </Link>
        </Container>
      </section>

      <Container className="mt-12">
        <SectionTitle kicker="Talents" title="Joueurs à suivre" action={<MoreLink to="/joueurs">Tous</MoreLink>} />
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {players.slice(0, 4).map((p) => (
            <div key={p.id} className="w-[68%] shrink-0 snap-start sm:w-auto">
              <PlayerCard player={p} />
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-14">
        <SectionTitle kicker="Ce week-end" title="Derniers matchs" action={<MoreLink to="/matchs">Tous</MoreLink>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {matches.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      </Container>

      <Container className="mt-14">
        <SectionTitle kicker="Simple" title="Comment ça marche" />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="card relative overflow-hidden p-6">
              <span className="absolute -right-2 -top-6 font-display text-[7rem] font-black leading-none text-pitch/[0.07]">{i + 1}</span>
              <span className="grid size-12 place-items-center rounded-2xl bg-pitch text-white">
                <Icon size={22} aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <Container className="mt-14">
        <div className="relative overflow-hidden rounded-card bg-gold p-6 sm:p-10">
          <div className="relative max-w-xl">
            <h2 className="display text-3xl sm:text-4xl">Académie ou organisateur ?</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/80">
              Une feuille de match numérique, les résultats en direct et des joueurs visibles par les recruteurs.
            </p>
            <Link
              to="/pro"
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-display text-sm font-extrabold text-white transition hover:bg-pitch-deep"
            >
              Voir les offres <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <img src={photoUrl('repere-logo.svg')} alt="" className="pointer-events-none absolute -bottom-10 -right-10 hidden size-56 rotate-12 opacity-90 sm:block" />
        </div>
      </Container>
    </>
  )
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="max-w-[7rem] text-xs leading-snug text-white/70">{label}</dt>
      <dd className="font-display text-2xl font-black num sm:text-3xl">{value}</dd>
    </div>
  )
}
