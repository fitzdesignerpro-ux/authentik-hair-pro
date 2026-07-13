import { BackendData } from "../utils/BackData";
import { Client } from "./Client";

export interface LigneDevis {
    id: string
    type: 'produit' | 'service'
    produitId?: string
    serviceId?: string
    nom: string
    description: string
    quantite: number
    prixUnitaireHT: number
    tva: number
    remise: number
    totalHT: number
    totalTTC: number
    devise: string
}

export interface BaseDevis {
    entrepriseId: string

    clientId: string

    dateCreation: string
    dateValidite: string
    statut: 'brouillon' | 'envoye' | 'accepte' | 'refuse' | 'expire'

    lignes: LigneDevis[]
    sousTotalHT: number
    remise: number
    totalTVA: number
    totalTTC: number
    client: Client
    conditionsPaiement?: string
    notes?: string
}





export interface Devis extends BaseDevis, BackendData {
    numero: string
}


