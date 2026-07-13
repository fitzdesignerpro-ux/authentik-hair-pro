import { Entreprise, EntrepriseModules } from "./Entreprise";
import { Utilisateur } from "./Utilisateur";

export interface AdminModules extends EntrepriseModules {
  entreprise: boolean;
  users: boolean;
}

export interface BaseAdmin {
  managedEntrepriseId: string
}

export interface Admin extends Utilisateur  , BaseAdmin {
 managedEntreprise: Entreprise;

}