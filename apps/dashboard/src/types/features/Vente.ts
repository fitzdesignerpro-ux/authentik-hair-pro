import { BackendData } from "../utils/BackData";
import { Produit } from "./Produit";

export interface LigneVente {
    id?: string
    type: 'produit' | 'service';
    produitId?: string;
    serviceId?: string;
    description: string;
    nom: string;
    quantite: number;
    prixUnitaireHT: number;
    tva: number;
    remise: number;
    totalHT: number;
    totalTTC: number;
    devise?: Produit['devise']
}


export interface BaseVente {
    clientId: string;
    statut: 'brouillon' | 'validée' | 'annulée';

    livraisonStatut: 'non_livrée' | 'livrée';

    paiementStatut: 'non_payée' | 'partiellement_payée' | 'payée';

    lignes: LigneVente[];

    sousTotalHT: number;
    remiseGlobale: number;
    totalTVA: number;
    totalTTC: number;

    conditionsPaiement?: string;
    notes?: string;
    devise?: Produit['devise']
}

export interface Vente extends BackendData , BaseVente {
    entrepriseId: string;
    numero: string;


    client: {
        nom: string;
        email: string;
        telephone?: string;
        adresse?: string;
        ville?: string;
        pays?: string;
        tva?: number;
        rccm?: string;
    };

    devisId?: string;



}
