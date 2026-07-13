import { BackendData } from "../utils/BackData"

export interface BaseClient {
    nom: string
    email?: string
    telephone?: string
    statut: 'actif' | 'inactif'

    adresse?: string
    ville?: string
    pays?: string

    tva?: number
    rccm?: string
    notes?: string
}


export interface Client extends BaseClient, BackendData {
    entrepriseId: string


}