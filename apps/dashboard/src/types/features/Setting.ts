import { Utilisateur } from "./Utilisateur"

export interface SuppressionCompte {
  id?: string
  utilisateurId: string
  username: string
  role: Utilisateur['role']

  statut: 'en_attente' | 'approuve' | 'refuse'
  raison?: string
  commentaire?: string

  createdAt?: Date
  updatedAt?: Date
}

export interface Signalement {
  id?: string
  utilisateurId: string
  username: string
  role: Utilisateur['role']

  createdAt?: Date
  updatedAt?: Date
}