import { BackendData } from "../utils/BackData"

export interface LigneFacture {
    id: string
    type: 'produit' | 'service'
    produitId?: string
    serviceId?: string

    description: string
    quantite: number
    prixUnitaireHT: number
    tva: number
    remise: number
    totalHT: number
    totalTTC: number
    devise: string
}

export interface BaseFacture {
    devisId?: string
    clientId: string
    dateCreation: string
    dateEcheance?: string
    statut: 'brouillon' | 'validée' | 'partiellement_payée' | 'payée' | 'annulée'

    lignes: LigneFacture[]
    sousTotalHT: number
    remise: number
    totalTVA: number
    totalTTC: number

    conditionsPaiement?: string
    notes?: string
}

export interface Facture extends BaseFacture, BackendData {
    entrepriseId: string
    numero: string
    client: {
        nom: string
        email: string
        telephone?: string
        adresse?: string
        ville?: string
        pays?: string
        tva?: number
        rccm?: string
        notes?: string
        statut?: 'actif' | 'inactif'
     
    }
}