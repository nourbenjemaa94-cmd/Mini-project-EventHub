import { Evenement } from '../modeles/evenement';

// Attention : dans new Date(année, mois, jour, heure, minute), le mois commence à 0 (janvier = 0).
export const EVENEMENTS_INITIAUX: Evenement[] = [
  {
    id: 1,
    titre: 'Initiation à Arduino',
    description:
      'Prise en main de la carte Arduino : capteurs, moteurs et premier robot suiveur de ligne.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date(2027, 0, 16, 14, 0),
    lieu: 'Labo Électronique',
    capacite: 20,
    placesReservees: 8,
    gratuit: true,
  },
  {
    id: 2,
    titre: 'Créer sa startup étudiante',
    description:
      'Trois fondateurs racontent leur parcours, de la première idée au premier client payant.',
    categorie: 'conference',
    club: 'Club Entrepreneuriat',
    date: new Date(2027, 0, 20, 10, 0),
    lieu: 'Amphi A',
    capacite: 100,
    placesReservees: 64,
    gratuit: true,
  },
  {
    // Événement COMPLET (placesReservees === capacite)
    id: 3,
    titre: 'Hackathon 24 heures',
    description:
      'Une journée et une nuit pour concevoir, développer et présenter un prototype en équipe.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date(2027, 1, 6, 9, 0),
    lieu: 'Bloc Informatique',
    capacite: 40,
    placesReservees: 40,
    gratuit: true,
  },
  {
    // UNE SEULE place restante
    id: 4,
    titre: 'Randonnée à Zaghouan',
    description:
      'Marche accompagnée jusqu’au Temple des Eaux, pique-nique compris. Niveau débutant.',
    categorie: 'sortie',
    club: 'Club Sport',
    date: new Date(2027, 1, 14, 7, 30),
    lieu: 'Départ devant l’ISET Radès',
    capacite: 30,
    placesReservees: 29,
    gratuit: false,
  },
  {
    // Événement PASSÉ
    id: 5,
    titre: 'Atelier Git et GitHub',
    description: 'Commits, branches et résolution de conflits à travers un projet réel en binôme.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date(2026, 10, 14, 14, 0),
    lieu: 'Salle B12',
    capacite: 25,
    placesReservees: 21,
    gratuit: true,
  },
  {
    id: 6,
    titre: 'Tournoi de football à 5',
    description: 'Phase de poules le matin, finales l’après-midi. Équipes de cinq joueurs.',
    categorie: 'competition',
    club: 'Club Sport',
    date: new Date(2027, 1, 27, 9, 0),
    lieu: 'Terrain universitaire',
    capacite: 50,
    placesReservees: 47,
    gratuit: false,
  },
  {
    id: 7,
    titre: 'L’intelligence artificielle au quotidien',
    description:
      'Panorama des usages actuels de l’IA, de leurs limites et des métiers qui se créent autour.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date(2027, 2, 10, 15, 0),
    lieu: 'Amphi B',
    capacite: 80,
    placesReservees: 35,
    gratuit: true,
  },
  {
    id: 8,
    titre: 'Visite de la Cité des Sciences',
    description: 'Planétarium, expositions interactives et rencontre avec les médiateurs.',
    categorie: 'sortie',
    club: 'Club Robotique',
    date: new Date(2027, 3, 3, 8, 30),
    lieu: 'Cité des Sciences, Tunis',
    capacite: 45,
    placesReservees: 12,
    gratuit: false,
  },
];
