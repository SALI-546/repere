import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Players } from './pages/Players'
import { PlayerPage } from './pages/PlayerPage'
import { Matches } from './pages/Matches'
import { MatchPage } from './pages/MatchPage'
import { Correspondant } from './pages/Correspondant'
import { Pro } from './pages/Pro'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'joueurs', Component: Players },
      { path: 'joueur/:id', Component: PlayerPage },
      { path: 'matchs', Component: Matches },
      { path: 'match/:id', Component: MatchPage },
      { path: 'correspondant', Component: Correspondant },
      { path: 'pro', Component: Pro },
      { path: 'a-propos', Component: About },
      { path: '*', Component: NotFound },
    ],
  },
], { basename: import.meta.env.BASE_URL })
