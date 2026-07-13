import { BackendData } from "../utils/BackData"
import { Groupe } from "./Groupe"
import { Utilisateur } from "./Utilisateur"

export interface Permission {
    module: keyof EntrepriseModules
    niveau: 'aucun' | 'lecture' | 'ecriture' | 'admin'
}

export interface EntrepriseModules {
    clients: boolean
    fournisseurs: boolean
    produits: boolean
    services: boolean
    devis: boolean
    factures: boolean
    stocks: boolean,
    ventes: boolean
}

export interface BaseEntreprise {
    nom?: string
    logoUrl?: string
    nomResponsable?: string
    adresse?: string
    pays?: string
    ville?: string
    utilisateurId?: string
    phone: string;
    email: string
    rccm?: string
    idNat?: string
    numImpot?: string
     groupes?: Groupe[]
    siteWeb?: string
    secteurActivite?: string
    description?: string

    devise?: string
    modules?: EntrepriseModules
}







export interface Entreprise extends BackendData, BaseEntreprise {
    utilisateur: Omit<Utilisateur, "profile">
    username?: string;
    avatar: string
}
