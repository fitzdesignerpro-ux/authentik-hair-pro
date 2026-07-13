import { Vente } from "../../utils/database"
import { BackendData } from "../utils/BackData"
import { Produit, Variante } from "./Produit"


export interface BaseStock {
    produitId: string;
    reason?: string;
    motif: string;
    sourceType: 'vente' | 'achat' | 'ajustement' | 'inventaire' | 'production';

}

export interface Stock extends BackendData {
    entrepriseId: string;
    produitId: string
    produit: Produit
    quantite: number
    reason?: string
    vente?: Vente;
    type: 'entrée' | 'sortie';
    motif: string;
    variante?: Variante;
    varianteId?: string;
    venteId?: string;
    stockAvant: number;
    stockApres: number;
    date: string;
    sourceType: 'vente' | 'achat' | 'ajustement' | 'inventaire' | 'production';
    sourceId?: string;
    createdBy?: string;
    isActive: boolean;


}

