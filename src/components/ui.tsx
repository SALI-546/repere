import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'
import { BadgeCheck, ChevronRight, MapPin } from 'lucide-react'
import { initiales, type Match, type Player, type Poste } from '../data/demo'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} · Repéré Foot`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>
}

export function SectionTitle({ kicker, title, action }: { kicker?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {kicker && <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-pitch">{kicker}</p>}
        <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-pitch hover:underline">
      {children}
      <ChevronRight size={16} aria-hidden />
    </Link>
  )
}

export function photoUrl(file: string) {
  return `${import.meta.env.BASE_URL}img/${file}`
}

export function Avatar({ player, size = 56, className = '' }: { player: Player; size?: number; className?: string }) {
  if (player.photo)
    return (
      <img
        src={photoUrl(player.photo)}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className={`shrink-0 rounded-full object-cover object-top ${className}`}
        style={{ width: size, height: size }}
      />
    )
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-pitch-soft font-display font-extrabold text-pitch ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initiales(player.nom)}
    </span>
  )
}

export function VerifiedBadge({ long = false, onDark = false }: { long?: boolean; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        onDark ? 'bg-white/15 text-white ring-1 ring-white/25' : 'bg-pitch-soft text-pitch'
      }`}
    >
      <BadgeCheck size={15} aria-hidden className={onDark ? 'text-gold' : ''} />
      {long ? 'Stats vérifiées par un correspondant Repéré' : 'Stats vérifiées'}
    </span>
  )
}

export function PlayerCard({ player }: { player: Player }) {
  return (
    <Link
      to={`/joueur/${player.id}`}
      className="group card flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-pitch">
        {player.photo ? (
          <img
            src={photoUrl(player.photo)}
            alt={`Photo du joueur numéro ${player.numero}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="pitch-lines grid h-full place-items-center">
            <Avatar player={player} size={88} className="bg-white/95" />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-pitch-deep/95 via-pitch-deep/40 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 font-display text-xs font-extrabold text-ink">
          {player.code}
        </span>
        <div className="absolute inset-x-3 bottom-3 text-white">
          <p className="font-display text-3xl font-black leading-none num">#{player.numero}</p>
          <p className="mt-1 truncate font-display text-[15px] font-bold">{player.nom}</p>
          <p className="truncate text-xs text-white/80">{player.club}</p>
        </div>
      </div>
      <dl className="grid grid-cols-3 divide-x divide-line text-center">
        <Stat label="Matchs" value={player.saison.matchs} />
        <Stat label="Buts" value={player.saison.buts} />
        <Stat label="Passes" value={player.saison.passes} />
      </dl>
    </Link>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col-reverse py-2.5">
      <dt className="text-[11px] font-medium text-muted">{label}</dt>
      <dd className="font-display text-lg font-extrabold num">{value}</dd>
    </div>
  )
}

export function PlayerRow({ player }: { player: Player }) {
  return (
    <Link to={`/joueur/${player.id}`} className="card flex min-h-[72px] items-center gap-3 p-3 transition hover:shadow-lift">
      <Avatar player={player} size={52} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-display font-bold">{player.nom}</p>
        <p className="truncate text-sm text-muted">
          {player.poste} · {player.club}
        </p>
      </div>
      <div className="text-right">
        <p className="font-display text-lg font-extrabold num">{player.saison.buts}</p>
        <p className="text-[11px] text-muted">buts</p>
      </div>
      <ChevronRight size={18} className="text-muted" aria-hidden />
    </Link>
  )
}

export function Crest({ court, couleur, size = 40 }: { court: string; couleur: string; size?: number }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center rounded-xl font-display font-black text-white"
      style={{ width: size, height: size, background: couleur, fontSize: size * (court.length > 3 ? 0.22 : 0.3) }}
    >
      {court}
    </span>
  )
}

export function MatchCard({ match }: { match: Match }) {
  const [a, b] = match.score
  return (
    <Link to={`/match/${match.id}`} className="card block p-4 transition hover:shadow-lift">
      <div className="mb-3 flex items-center justify-between gap-2 text-xs text-muted">
        <span className="truncate font-semibold text-pitch">{match.competition}</span>
        <span className="shrink-0 rounded-full bg-paper px-2 py-0.5 font-semibold text-ink">Terminé</span>
      </div>
      <TeamLine nom={match.dom.nom} court={match.dom.court} couleur={match.dom.couleur} score={a} win={a > b} />
      <TeamLine nom={match.ext.nom} court={match.ext.court} couleur={match.ext.couleur} score={b} win={b > a} />
      <p className="mt-3 flex items-center gap-1 truncate text-xs text-muted">
        <MapPin size={13} aria-hidden /> {match.terrain}
      </p>
    </Link>
  )
}

function TeamLine({ nom, court, couleur, score, win }: { nom: string; court: string; couleur: string; score: number; win: boolean }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <Crest court={court} couleur={couleur} size={30} />
      <span className={`min-w-0 flex-1 truncate ${win ? 'font-bold' : ''}`}>{nom}</span>
      <span className={`font-display text-xl num ${win ? 'font-black' : 'font-semibold text-muted'}`}>{score}</span>
    </div>
  )
}

const POS: Record<Poste, [number, number]> = {
  G: [50, 92], DD: [82, 74], DC: [50, 76], DG: [18, 74], MDC: [50, 60], MC: [38, 50],
  MOC: [50, 36], AG: [18, 26], AD: [82, 26], BU: [50, 16],
}

export function MiniPitch({ code, label }: { code: Poste; label: string }) {
  const [x, y] = POS[code]
  return (
    <svg viewBox="0 0 100 140" className="h-full w-full" role="img" aria-label={`Poste : ${label}`}>
      <rect x="1" y="1" width="98" height="138" rx="6" fill="#0b6b3a" />
      <g fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="0.8">
        <rect x="4" y="4" width="92" height="132" rx="3" />
        <line x1="4" y1="70" x2="96" y2="70" />
        <circle cx="50" cy="70" r="12" />
        <rect x="26" y="4" width="48" height="20" />
        <rect x="26" y="116" width="48" height="20" />
      </g>
      <circle cx={x} cy={(y / 100) * 140} r="9" fill="#ffc629" />
      <text x={x} y={(y / 100) * 140 + 3} textAnchor="middle" fontSize="7" fontWeight="800" fill="#0f172a" fontFamily="Montserrat">
        {code}
      </text>
    </svg>
  )
}
