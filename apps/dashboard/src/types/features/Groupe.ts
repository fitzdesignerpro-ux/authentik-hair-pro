import { BackendData } from "../utils/BackData"
import { Permission } from "./Entreprise"


export interface BaseGroupe {
    nom: string
    permissions: Permission[]
}
export interface Groupe extends BaseGroupe, BackendData {
    usersNbrs?: number
}