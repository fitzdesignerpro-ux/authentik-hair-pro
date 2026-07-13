import { BackendData } from "../utils/BackData"
import { Categorie } from "./Categorie"

export interface Variante {
    id: string
    nom: string
    valeur: string
    description?: string
    prix_ht: number
    prix_ttc: number
    is_active: boolean
    attributs?: {
        [key: string]: string
    }
}

export interface BaseService {
    nom: string
    description?: string

    prixHT: number
    tva: number
    prixTTC: number
    devise?: string
    categorieId?: string
    categorie?: string

    variantes?: Variante[]
    unite: string
}

export interface Service extends BaseService, BackendData {
    entrepriseId: string
    categorieData: Categorie
}