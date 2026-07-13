import { Admin } from "./Admin";
import { Employe } from "./Employe"
import { Entreprise } from "./Entreprise"


export type Profile = Omit<Employe, 'utilisateur'> | Omit<Entreprise, 'utilisateur'> | Omit<Admin, "utilisateur">
export type Role = "entreprise" | "admin" | "employe";


export interface BaseUtilisateur {
    username: string
    email?: string
    phone?: string
    password?: string;
    provider: 'password' | 'google'
    avatar?: string
    role: Role
    status: 'active' | 'inactive'
    isVerified: boolean,
}
export interface Utilisateur extends BaseUtilisateur {
    id: string


    profile?: Profile
    lastLogin?: Date
    createdAt?: Date
    updatedAt?: Date
}