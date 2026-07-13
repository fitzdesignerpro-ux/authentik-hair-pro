import { Permission } from "../../utils/database"
import { BackendData } from "../utils/BackData"
import { Entreprise } from "./Entreprise"
import { Groupe } from "./Groupe"
import { Utilisateur } from "./Utilisateur"


export interface BaseEmploye {
    nom?: string
    prenom?: string
    telephone?: string

    entrepriseRole: 'admin' | 'manager' | 'staff'
    groupeId?: string
    dateEmbauche?: string
    professionelStatut: 'actif' | 'conge' | 'absent' | 'inactif'

    permissions?: Permission[]

}

export interface Employe extends BaseEmploye, BackendData {
    groupe: Groupe
    entrepriseId: string,
    entreprise: Entreprise
    utilisateur: Omit<Utilisateur, "profile">
    username: string;
    email: string;
}