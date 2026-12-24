export interface Utilisateur {
  email: string;
  nom: string;
  role: 'etudiant' | 'organisateur';
}

/** Un compte = un utilisateur + son mot de passe. */
export interface Compte extends Utilisateur {
  motDePasse: string;
}
