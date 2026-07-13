import { User } from "@cabukaka/types";
import { Entreprise } from "../features/Entreprise";
import { Utilisateur } from "../features/Utilisateur";

export interface PageProps {
  token: string;
  entreprise: Entreprise;
  userDataLoading: boolean;
  utilisateur: Utilisateur;
  role: User["role"]
}
