export type Poste = 'G' | 'DD' | 'DC' | 'DG' | 'MDC' | 'MC' | 'MOC' | 'AG' | 'AD' | 'BU'

export type Ligne = {
  match: string
  date: string
  adversaire: string
  resultat: 'V' | 'N' | 'D'
  score: string
  minutes: number
  buts: number
  passes: number
  cartons: number
}

export type Player = {
  id: string
  nom: string
  reel: boolean
  photo?: string
  credit?: string
  numero: number
  poste: string
  code: Poste
  club: string
  ville: string
  age: number
  pied: 'Droit' | 'Gauche'
  taille: string
  saison: { matchs: number; buts: number; passes: number; minutes: number; jaunes: number; rouges: number }
  matchs: Ligne[]
  parcours: { saison: string; club: string; niveau: string }[]
}

export type Equipe = { nom: string; court: string; couleur: string }

export type Evenement = {
  minute: number
  type: 'but' | 'passe' | 'jaune' | 'rouge' | 'remplacement'
  equipe: 'dom' | 'ext'
  joueur: string
  passeur?: string
  entrant?: string
}

export type Compo = { nom: string; numero: number; id?: string }

export type Match = {
  id: string
  competition: string
  journee: string
  date: string
  heure: string
  terrain: string
  dom: Equipe
  ext: Equipe
  score: [number, number]
  evenements: Evenement[]
  compoDom: Compo[]
  compoExt: Compo[]
  bancDom: Compo[]
  bancExt: Compo[]
}

const USCN: Equipe = { nom: 'USCN (Cavaliers de Nikki)', court: 'USCN', couleur: '#1f5f8b' }
const OFMAS: Equipe = { nom: 'OFMAS', court: 'OFMAS', couleur: '#b45309' }
const COTON: Equipe = { nom: 'Coton FC', court: 'COTON', couleur: '#1d4ed8' }
const HORIZON: Equipe = { nom: 'FC Horizon Abomey', court: 'HOR', couleur: '#7c3aed' }
const COLLINES: Equipe = { nom: 'AS Collines Unies', court: 'ACU', couleur: '#0f766e' }
const LITTORAL: Equipe = { nom: 'Étoile du Littoral', court: 'EDL', couleur: '#be123c' }
const PEPITES: Equipe = { nom: 'Académie Les Pépites', court: 'PEP', couleur: '#a16207' }
const LAGUNE: Equipe = { nom: 'Académie Lagune Bleue', court: 'ALB', couleur: '#0369a1' }

export const equipes = { USCN, OFMAS, COTON, HORIZON, COLLINES, LITTORAL, PEPITES, LAGUNE }

const A_COMPLETER = '[Nom à compléter]'

export const players: Player[] = [
  {
    id: 'joueur-1', nom: A_COMPLETER, reel: true, photo: 'joueur-1.jpg', credit: 'Photo : Luxury Image',
    numero: 14, poste: 'Milieu offensif', code: 'MOC', club: 'USCN (Cavaliers de Nikki)', ville: 'Nikki',
    age: 21, pied: 'Droit', taille: '1,78 m',
    saison: { matchs: 14, buts: 6, passes: 5, minutes: 1148, jaunes: 2, rouges: 0 },
    matchs: [
      { match: 'm1', date: '29 nov.', adversaire: 'FC Horizon Abomey', resultat: 'V', score: '2-1', minutes: 90, buts: 1, passes: 1, cartons: 0 },
      { match: 'm5', date: '22 nov.', adversaire: 'AS Collines Unies', resultat: 'N', score: '1-1', minutes: 90, buts: 0, passes: 1, cartons: 1 },
      { match: 'm6', date: '15 nov.', adversaire: 'Étoile du Littoral', resultat: 'V', score: '3-0', minutes: 78, buts: 2, passes: 0, cartons: 0 },
      { match: 'm7', date: '8 nov.', adversaire: 'OFMAS', resultat: 'D', score: '0-1', minutes: 90, buts: 0, passes: 0, cartons: 0 },
    ],
    parcours: [
      { saison: '2025-2026', club: 'USCN (Cavaliers de Nikki)', niveau: 'Championnat national' },
      { saison: '2023-2025', club: 'Académie Lagune Bleue', niveau: 'U19' },
      { saison: '2020-2023', club: 'Centre de quartier, Nikki', niveau: 'U15 à U17' },
    ],
  },
  {
    id: 'joueur-2', nom: A_COMPLETER, reel: true, photo: 'joueur-2.jpg',
    numero: 9, poste: 'Avant-centre', code: 'BU', club: 'OFMAS', ville: 'Cotonou',
    age: 22, pied: 'Droit', taille: '1,83 m',
    saison: { matchs: 15, buts: 9, passes: 3, minutes: 1210, jaunes: 1, rouges: 0 },
    matchs: [
      { match: 'm3', date: '30 nov.', adversaire: 'AS Collines Unies', resultat: 'V', score: '3-0', minutes: 85, buts: 2, passes: 0, cartons: 0 },
      { match: 'm7', date: '8 nov.', adversaire: 'USCN', resultat: 'V', score: '1-0', minutes: 90, buts: 1, passes: 0, cartons: 0 },
      { match: 'm8', date: '1 nov.', adversaire: 'Coton FC', resultat: 'D', score: '1-2', minutes: 90, buts: 1, passes: 0, cartons: 1 },
    ],
    parcours: [
      { saison: '2024-2026', club: 'OFMAS', niveau: 'Championnat national' },
      { saison: '2021-2024', club: 'Académie Les Pépites', niveau: 'U17 à U19' },
    ],
  },
  {
    id: 'joueur-3', nom: A_COMPLETER, reel: true, photo: 'joueur-3.jpg', credit: 'Photo : DM Vision',
    numero: 6, poste: 'Milieu défensif', code: 'MDC', club: '[Club à compléter]', ville: 'Porto-Novo',
    age: 20, pied: 'Gauche', taille: '1,80 m',
    saison: { matchs: 12, buts: 1, passes: 4, minutes: 1015, jaunes: 3, rouges: 0 },
    matchs: [
      { match: 'm2', date: '29 nov.', adversaire: 'Étoile du Littoral', resultat: 'N', score: '1-1', minutes: 90, buts: 0, passes: 1, cartons: 1 },
      { match: 'm9', date: '21 nov.', adversaire: 'FC Horizon Abomey', resultat: 'V', score: '2-0', minutes: 90, buts: 1, passes: 0, cartons: 0 },
      { match: 'm10', date: '14 nov.', adversaire: 'Académie Lagune Bleue', resultat: 'V', score: '1-0', minutes: 72, buts: 0, passes: 1, cartons: 0 },
    ],
    parcours: [
      { saison: '2025-2026', club: '[Club à compléter]', niveau: 'Championnat national' },
      { saison: '2022-2025', club: 'Académie Lagune Bleue', niveau: 'U17 à U19' },
    ],
  },
  {
    id: 'joueur-4', nom: A_COMPLETER, reel: true, photo: 'joueur-4.jpg',
    numero: 4, poste: 'Défenseur central', code: 'DC', club: 'Coton FC', ville: 'Cotonou',
    age: 23, pied: 'Droit', taille: '1,86 m',
    saison: { matchs: 16, buts: 2, passes: 1, minutes: 1440, jaunes: 4, rouges: 1 },
    matchs: [
      { match: 'm2', date: '29 nov.', adversaire: 'Étoile du Littoral', resultat: 'N', score: '1-1', minutes: 90, buts: 1, passes: 0, cartons: 0 },
      { match: 'm8', date: '1 nov.', adversaire: 'OFMAS', resultat: 'V', score: '2-1', minutes: 90, buts: 0, passes: 1, cartons: 1 },
      { match: 'm11', date: '25 oct.', adversaire: 'AS Collines Unies', resultat: 'V', score: '1-0', minutes: 90, buts: 1, passes: 0, cartons: 0 },
    ],
    parcours: [
      { saison: '2023-2026', club: 'Coton FC', niveau: 'Championnat national' },
      { saison: '2020-2023', club: 'Étoile du Littoral', niveau: 'U19 et réserve' },
    ],
  },
  fictif('p5', 'Rodrigue Akplogan', 1, 'Gardien', 'G', 'FC Horizon Abomey', 'Abomey', 24, 'Droit', '1,88 m', [13, 0, 0, 1170, 1, 0]),
  fictif('p6', 'Fawaz Tchabi', 11, 'Ailier gauche', 'AG', 'AS Collines Unies', 'Savalou', 19, 'Gauche', '1,72 m', [11, 5, 6, 860, 0, 0]),
  fictif('p7', 'Ismaël Dossou', 7, 'Ailier droit', 'AD', 'Étoile du Littoral', 'Ouidah', 18, 'Droit', '1,70 m', [10, 4, 3, 702, 1, 0]),
  fictif('p8', 'Brice Hounkpè', 3, 'Latéral gauche', 'DG', 'Académie Les Pépites', 'Abomey-Calavi', 17, 'Gauche', '1,75 m', [9, 0, 2, 790, 2, 0]),
  fictif('p9', 'Samuel Agbodjan', 8, 'Milieu relayeur', 'MC', 'Académie Lagune Bleue', 'Porto-Novo', 18, 'Droit', '1,76 m', [12, 3, 4, 980, 1, 0]),
  fictif('p10', 'Kamal Yessoufou', 2, 'Latéral droit', 'DD', 'FC Horizon Abomey', 'Bohicon', 20, 'Droit', '1,74 m', [14, 1, 3, 1230, 3, 0]),
  fictif('p11', 'Gédéon Ahouansou', 10, 'Meneur de jeu', 'MOC', 'Académie Les Pépites', 'Cotonou', 17, 'Gauche', '1,69 m', [10, 4, 7, 840, 0, 0]),
  fictif('p12', 'Lionel Zinsou-Bodé', 19, 'Attaquant', 'BU', 'AS Collines Unies', 'Dassa-Zoumè', 21, 'Droit', '1,81 m', [13, 7, 2, 1005, 2, 0]),
]

function fictif(
  id: string, nom: string, numero: number, poste: string, code: Poste, club: string, ville: string,
  age: number, pied: 'Droit' | 'Gauche', taille: string, s: [number, number, number, number, number, number],
): Player {
  const [matchs, buts, passes, minutes, jaunes, rouges] = s
  return {
    id, nom, reel: false, numero, poste, code, club, ville, age, pied, taille,
    saison: { matchs, buts, passes, minutes, jaunes, rouges },
    matchs: [
      { match: 'm4', date: '30 nov.', adversaire: 'Académie Lagune Bleue', resultat: 'V', score: '2-0', minutes: 90, buts: Math.min(buts, 1), passes: Math.min(passes, 1), cartons: 0 },
      { match: 'm12', date: '23 nov.', adversaire: 'Étoile du Littoral', resultat: 'N', score: '1-1', minutes: 75, buts: 0, passes: 0, cartons: Math.min(jaunes, 1) },
    ],
    parcours: [{ saison: '2024-2026', club, niveau: club.startsWith('Académie') ? 'U19' : 'Championnat régional' }],
  }
}

const c = (nom: string, numero: number, id?: string): Compo => ({ nom, numero, id })

export const matches: Match[] = [
  {
    id: 'm1', competition: 'Championnat national', journee: '12e journée', date: 'Samedi 29 novembre 2026', heure: '16 h 00',
    terrain: 'Stade municipal de Nikki', dom: USCN, ext: HORIZON, score: [2, 1],
    evenements: [
      { minute: 18, type: 'but', equipe: 'dom', joueur: 'joueur-1', passeur: 'Abdou K.' },
      { minute: 34, type: 'jaune', equipe: 'ext', joueur: 'p10' },
      { minute: 52, type: 'but', equipe: 'ext', joueur: 'Moïse T.' },
      { minute: 61, type: 'remplacement', equipe: 'ext', joueur: 'Moïse T.', entrant: 'Cyrille A.' },
      { minute: 77, type: 'but', equipe: 'dom', joueur: 'Abdou K.', passeur: 'joueur-1' },
      { minute: 84, type: 'remplacement', equipe: 'dom', joueur: 'Abdou K.', entrant: 'Nassirou B.' },
    ],
    compoDom: [c('Wilfried G.', 16), c('Saïd O.', 2), c('Aristide M.', 5), c('Félicien D.', 4), c('Habib S.', 3), c('Romaric T.', 6), c('Ulrich C.', 8), c('Joueur 1', 14, 'joueur-1'), c('Zakari I.', 7), c('Abdou K.', 9), c('Fabrice L.', 11)],
    compoExt: [c('Rodrigue Akplogan', 1, 'p5'), c('Kamal Yessoufou', 2, 'p10'), c('Josué H.', 4), c('Prince A.', 5), c('Ezéchiel F.', 3), c('Hermann V.', 6), c('Arnaud Q.', 8), c('Moïse T.', 10), c('Florent N.', 7), c('Steve K.', 9), c('Rachid B.', 11)],
    bancDom: [c('Nassirou B.', 17), c('Didier Y.', 12), c('Landry E.', 20)],
    bancExt: [c('Cyrille A.', 14), c('Olivier P.', 15), c('Basile R.', 18)],
  },
  {
    id: 'm2', competition: 'Championnat national', journee: '12e journée', date: 'Samedi 29 novembre 2026', heure: '15 h 30',
    terrain: 'Stade René Pleven, Cotonou', dom: COTON, ext: LITTORAL, score: [1, 1],
    evenements: [
      { minute: 23, type: 'but', equipe: 'ext', joueur: 'Ismaël Dossou' },
      { minute: 40, type: 'jaune', equipe: 'dom', joueur: 'Valentin O.' },
      { minute: 69, type: 'but', equipe: 'dom', joueur: 'joueur-4', passeur: 'Gilles A.' },
    ],
    compoDom: [c('Patrice M.', 1), c('Valentin O.', 2), c('Joueur 4', 4, 'joueur-4'), c('Elie S.', 5), c('Jonas F.', 3), c('Gilles A.', 8), c('Narcisse D.', 6), c('Mathieu K.', 10), c('Rufin Z.', 7), c('Edgar H.', 9), c('Sylvain B.', 11)],
    compoExt: [c('Thierry N.', 16), c('Côme A.', 2), c('Jacob E.', 4), c('Rolland T.', 5), c('Isaac M.', 3), c('Lucien P.', 6), c('Ange G.', 8), c('Ismaël Dossou', 7, 'p7'), c('Marius V.', 10), c('Hugues C.', 9), c('Pascal W.', 11)],
    bancDom: [c('Adrien L.', 14), c('Victorien O.', 15)],
    bancExt: [c('Serge K.', 13), c('Bruno D.', 17)],
  },
  {
    id: 'm3', competition: 'Championnat national', journee: '12e journée', date: 'Dimanche 30 novembre 2026', heure: '16 h 00',
    terrain: 'Stade de l\'Amitié, Cotonou', dom: OFMAS, ext: COLLINES, score: [3, 0],
    evenements: [
      { minute: 11, type: 'but', equipe: 'dom', joueur: 'joueur-2', passeur: 'Constant E.' },
      { minute: 45, type: 'jaune', equipe: 'ext', joueur: 'p12' },
      { minute: 58, type: 'but', equipe: 'dom', joueur: 'joueur-2' },
      { minute: 85, type: 'remplacement', equipe: 'dom', joueur: 'joueur-2', entrant: 'Achille R.' },
      { minute: 90, type: 'but', equipe: 'dom', joueur: 'Achille R.', passeur: 'Constant E.' },
    ],
    compoDom: [c('Firmin G.', 1), c('Désiré T.', 2), c('Octave B.', 4), c('Rémi A.', 5), c('Yannick S.', 3), c('Constant E.', 8), c('Paterne H.', 6), c('Léon D.', 10), c('Hilaire K.', 7), c('Joueur 2', 9, 'joueur-2'), c('Martial O.', 11)],
    compoExt: [c('Bertin F.', 1), c('Emile C.', 2), c('Gaston V.', 4), c('Igor M.', 5), c('Jordan P.', 3), c('Kevin L.', 6), c('Marcel Q.', 8), c('Fawaz Tchabi', 11, 'p6'), c('Noël Z.', 10), c('Lionel Zinsou-Bodé', 19, 'p12'), c('Omar S.', 7)],
    bancDom: [c('Achille R.', 18), c('Basile N.', 12)],
    bancExt: [c('Roméo T.', 14), c('Sami D.', 15)],
  },
  {
    id: 'm4', competition: 'Tournoi des académies U19', journee: 'Phase de poules', date: 'Dimanche 30 novembre 2026', heure: '10 h 00',
    terrain: 'Terrain de Calavi-Kpota', dom: PEPITES, ext: LAGUNE, score: [2, 0],
    evenements: [
      { minute: 27, type: 'but', equipe: 'dom', joueur: 'p11', passeur: 'p8' },
      { minute: 49, type: 'jaune', equipe: 'ext', joueur: 'p9' },
      { minute: 73, type: 'but', equipe: 'dom', joueur: 'Yvon K.', passeur: 'p11' },
    ],
    compoDom: [c('Hubert A.', 1), c('Junior F.', 2), c('Brice Hounkpè', 3, 'p8'), c('Max D.', 4), c('Cédric O.', 5), c('Tobie S.', 6), c('Ruben M.', 8), c('Gédéon Ahouansou', 10, 'p11'), c('Eric T.', 7), c('Yvon K.', 9), c('Abel N.', 11)],
    compoExt: [c('Gaël B.', 16), c('Henri C.', 2), c('Ivan E.', 4), c('Jules G.', 5), c('Karim H.', 3), c('Samuel Agbodjan', 8, 'p9'), c('Loïc I.', 6), c('Malik J.', 10), c('Nathan L.', 7), c('Oscar P.', 9), c('Pierre R.', 11)],
    bancDom: [c('Quentin S.', 14), c('Rayan T.', 15)],
    bancExt: [c('Simon U.', 13), c('Théo V.', 17)],
  },
]

export const findPlayer = (id?: string) => players.find((p) => p.id === id)
export const findMatch = (id?: string) => matches.find((m) => m.id === id)
export const playerName = (ref: string) => findPlayer(ref)?.nom ?? ref
export const initiales = (nom: string) =>
  nom.startsWith('[') ? '?' : nom.split(/[\s-]+/).map((n) => n[0]).slice(0, 2).join('').toUpperCase()
