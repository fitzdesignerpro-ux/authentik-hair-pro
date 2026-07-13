import { BackendData } from "../utils/BackData"

export interface BaseFournisseur {

  nom: string
  email?: string
  telephone?: string
  statut: 'actif' | 'inactif'

  adresse?: string
  ville?: string
  pays?: string

  devise?: string
  modePaiement?: 'cash' | 'virement' | 'mobile_money'
  delaiPaiement?: number

  mobileMoney?: {
    operateur: string
    numero: string
  }

  notes?: string

}

export interface Fournisseur extends BaseFournisseur, BackendData {
  entrepriseId: string

}