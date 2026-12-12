import { Link } from 'react-router'
import { Container, usePageMeta } from '../components/ui'

export function NotFound() {
  usePageMeta('Page introuvable', 'Cette page n’existe pas sur Repéré Foot.')
  return (
    <Container className="py-24 text-center">
      <p className="display text-7xl text-pitch">Hors-jeu</p>
      <p className="mt-4 text-muted">Cette page n’existe pas, ou ce joueur n’a pas encore de fiche.</p>
      <Link to="/" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-pitch px-6 font-semibold text-white">
        Retour à l’accueil
      </Link>
    </Container>
  )
}
