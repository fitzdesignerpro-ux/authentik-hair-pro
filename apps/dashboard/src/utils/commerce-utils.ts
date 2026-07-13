// components/features/commerce-shared/commerce-utils/commerceCalculs.ts

export interface LigneDocument {
    id: string;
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
    devise?: string;
}

export interface NouvelleLigneCalcul {
    prixUnitaireHT: string;
    quantite: string;
    tva: string;
    remise: string;
}

// Types temporaires pour la conversion
export interface DocumentSource {
    id: string;
    numero?: string;
    totalTTC: number;
    dateCreation?: string;
    type: 'devis' | 'vente' | 'facture';
}

export const calculateLigneTotals = (ligne: NouvelleLigneCalcul) => {
    const prixUnitaireHT = parseFloat(ligne.prixUnitaireHT) || 0;
    const quantite = parseFloat(ligne.quantite) || 0;
    const tva = parseFloat(ligne.tva) || 0;
    const remise = parseFloat(ligne.remise) || 0;

    const montantHT = prixUnitaireHT * quantite;
    const montantRemise = montantHT * (remise / 100);
    const totalHT = montantHT - montantRemise;
    const totalTVA = totalHT * (tva / 100);
    const totalTTC = totalHT + totalTVA;

    return { montantHT, montantRemise, totalHT, totalTVA, totalTTC };
};

export const calculateTotalFromLignes = (lignes: LigneDocument[]) => {
    const totalHT = lignes.reduce((sum, ligne) => sum + ligne.totalHT, 0);
    const totalTTC = lignes.reduce((sum, ligne) => sum + ligne.totalTTC, 0);
    const totalTVA = totalTTC - totalHT;
    
    return { totalHT, totalTTC, totalTVA };
};