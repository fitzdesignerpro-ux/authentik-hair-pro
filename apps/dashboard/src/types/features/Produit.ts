import { BackendData } from "../utils/BackData"
import { Categorie } from "./Categorie"

export interface Variante {
    id: string
    nom: string
    valeur: string,
    prix_ht: number;
    prix_ttc: number;
    stock: number;
    is_active: boolean,
    attributs?: {
        [key: string]: string;
    };
    description?: string
}

export interface BaseProduit {
    nom: string
    description?: string
    prixHT: number
    tva: number
    prixTTC: number
    devise?: string
    categorieId?: string;
    categorie?: string

    variantes?: Variante[]
    stockDisponible: number
    unite: string
}
export interface Produit extends BaseProduit, BackendData {
    entrepriseId: string
    categorieData: Categorie,
}