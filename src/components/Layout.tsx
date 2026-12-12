import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { CalendarDays, Home, Info, Radio, Users } from 'lucide-react'
import { Container, photoUrl } from './ui'

const main = [
  { to: '/', label: 'Accueil', icon: Home },
  { to: '/joueurs', label: 'Joueurs', icon: Users },
  { to: '/matchs', label: 'Matchs', icon: CalendarDays },
  { to: '/correspondant', label: 'Correspondant', icon: Radio },
]

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1 pb-28 lg:pb-10">
        <Outlet />
      </main>
      <Footer />
      <DemoNotice />
      <BottomNav />
      <ScrollRestoration />
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-h-11 items-center" aria-label="Repéré Foot, accueil">
          <img src={photoUrl('repere-logo-horizontal.svg')} alt="Repéré Foot" width={180} height={44} className="h-10 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Menu principal" className="hidden items-center gap-1 lg:flex">
          {[...main, { to: '/a-propos', label: 'À propos' }].map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-pitch-soft text-pitch' : 'text-ink/75 hover:bg-paper hover:text-ink'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <NavLink
            to="/a-propos"
            aria-label="À propos"
            className="grid size-11 place-items-center rounded-full text-ink/70 hover:bg-paper lg:hidden"
          >
            <Info size={20} aria-hidden />
          </NavLink>
          <Link
            to="/pro"
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-pitch-dark"
          >
            <span className="sm:hidden">Pros</span>
            <span className="hidden sm:inline">Académies & pros</span>
          </Link>
        </div>
      </Container>
    </header>
  )
}

function BottomNav() {
  return (
    <nav
      aria-label="Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {main.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition ${isActive ? 'text-pitch' : 'text-muted'}`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`grid h-7 w-12 place-items-center rounded-full transition ${isActive ? 'bg-pitch-soft' : ''}`}>
                    <Icon size={20} strokeWidth={isActive ? 2.4 : 2} aria-hidden />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function DemoNotice() {
  return (
    <p className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 bg-ink/90 py-1 text-center text-[11px] font-medium text-white/85 lg:bottom-0">
      Prototype de démonstration : matchs et une partie des stats fictifs.
    </p>
  )
}

function Footer() {
  return (
    <footer className="bg-pitch-deep pb-36 pt-12 text-white/80 lg:pb-14">
      <Container className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={photoUrl('repere-logo.svg')} alt="" width={44} height={44} className="size-11 rounded-xl" />
            <div>
              <p className="font-display text-2xl font-extrabold text-white">Repéré Foot</p>
              <p className="text-xs font-semibold tracking-[0.12em] text-gold">LE PASSEPORT DU JOUEUR</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Des fiches de joueurs locaux béninois avec des statistiques notées au bord du terrain, à partager en un geste.
          </p>
        </div>
        <FooterCol
          title="Le produit"
          links={[
            ['/joueurs', 'Tous les joueurs'],
            ['/matchs', 'Derniers matchs'],
            ['/correspondant', 'Espace correspondant'],
          ]}
        />
        <FooterCol
          title="Repéré Foot"
          links={[
            ['/pro', 'Académies et organisateurs'],
            ['/a-propos', 'À propos'],
          ]}
        />
      </Container>
      <Container className="mt-10 border-t border-white/10 pt-6 text-xs text-white/55">
        Prototype de démonstration, décembre 2026. Bénin.
      </Container>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="mb-2 font-display text-sm font-bold uppercase tracking-wider text-white">{title}</p>
      <ul>
        {links.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="inline-flex min-h-11 items-center text-sm hover:text-gold">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
