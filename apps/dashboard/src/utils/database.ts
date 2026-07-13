// ==============================
// UTILISATEURS & ROLES
// ==============================

export interface Utilisateur {
  id?: string
  username: string
  email?: string
  phone?: string
  password?: string
  avatar?: string

  role: 'entreprise' | 'employe' | 'fournisseur' | 'client' | 'admin'
  status: 'active' | 'inactive'

  creatorToken?: string
  profile?: Entreprise | Employe | Client

  lastLogin?: Date
  createdAt?: Date
  updatedAt?: Date
}

// ==============================
// ENTREPRISE & PERMISSIONS
// ==============================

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

export interface Permission {
  module: keyof EntrepriseModules
  niveau: 'aucun' | 'lecture' | 'ecriture' | 'admin'
}

export interface Entreprise extends Utilisateur {
  id?: string
  utilisateurId?: string

  username: string
  email: string

  nom?: string
  logoUrl?: string
  nomResponsable?: string
  adresse?: string
  pays?: string
  ville?: string

  rccm?: string
  idNat?: string
  numImpot?: string

  siteWeb?: string
  secteurActivite?: string
  description?: string

  devise?: string
  modules?: EntrepriseModules
  groupes?: Groupe[]
}

// ==============================
// EMPLOYÉS & ORGANISATION
// ==============================

export interface Employe extends Utilisateur {
  id?: string
  entrepriseId: string

  nom?: string
  prenom?: string
  email: string
  telephone?: string

  entrepriseRole: 'admin' | 'manager' | 'staff'
  groupe?: string

  dateEmbauche?: string
  professionelStatut: 'actif' | 'conge' | 'absent' | 'inactif'
  salaire?: number

  permissions?: Permission[]
}

export interface Poste {
  id: string
  nom: string
  description: string
  permissions: Permission[]
}

export interface Groupe {
  id: string
  nom: string
  permissions: Permission[]
  usersNbrs?: number
}

// ==============================
// STOCK
// ==============================



// ==============================
// PRODUITS & SERVICES
// ==============================

export interface Variante {
  nom: string
  valeur: string
}

export interface Stock {
  id: string
  productId: string
  produit: Produit
  quantite: number
  reason?: string
  vente?: Vente;   // facultatif si entrée stock sans vente
  type: 'entrée' | 'sortie';
  date: Date;
  motif: string;
  createdAt: string
  updatedAt: string

}

export interface Categorie {
  id: string
  value: string
  label: string,
  description?: string
  type: 'service' | 'produit'
  count: number
  createdAt?: Date
  updatedAt?: Date
}

export interface Produit {
  id: string
  entrepriseId: string

  nom: string
  description?: string

  prixHT: number
  tva: number
  prixTTC: number
  devise?: string

  categorie?: string
  variantes?: Variante[]
  stockDisponible: number
  unite: string

  createdAt?: string
  updatedAt?: string
}

export interface Service {
  id: string
  entrepriseId: string

  nom: string
  description?: string

  prixHT: number
  tva: number
  prixTTC: number
  devise?: string

  categorie?: string
  variantes?: Variante[]
  unite: string

  createdAt?: string
  updatedAt?: string
}

// ==============================
// CLIENTS & FOURNISSEURS
// ==============================

export interface Client {
  id: string
  entrepriseId: string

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

  createdAt: Date
  updatedAt: Date
}

export interface Fournisseur {
  id: string
  entrepriseId: string

  nom: string
  email?: string
  telephone?: string
  statut: 'actif' | 'inactif'

  adresse?: string
  ville?: string
  pays?: string

  devise?: string
  modePaiement?: 'cash' | 'virement' | 'mobile_money'
  delaiPaiement?: number

  mobileMoney?: {
    operateur: string
    numero: string
  }

  notes?: string
  createdAt: Date
  updatedAt: Date
}

// ==============================
// VENTES & DEVIS & FACTURES
// ==============================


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

export interface Vente {
  id?: string
  entrepriseId: string;
  numero: string;

  devisId?: string;

  clientId: string;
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
  createdAt?: Date;
  updatedAt?: Date;
}


export interface LigneDevis {
  id: string
  type: 'produit' | 'service'
  produitId?: string
  serviceId?: string
  nom: string
  description: string
  quantite: number
  prixUnitaireHT: number
  tva: number
  remise: number
  totalHT: number
  totalTTC: number
  devise: string
}

export interface Devis {
  id?: string
  entrepriseId: string
  numero: string

  clientId: string
  client: Client

  dateCreation: string
  dateValidite: string
  statut: 'brouillon' | 'envoye' | 'accepte' | 'refuse' | 'expire'

  lignes: LigneDevis[]
  sousTotalHT: number
  remise: number
  totalTVA: number
  totalTTC: number

  conditionsPaiement?: string
  notes?: string

  createdAt?: string
  updatedAt?: string
}

export interface LigneFacture {
  id: string
  type: 'produit' | 'service'
  produitId?: string
  serviceId?: string

  description: string
  quantite: number
  prixUnitaireHT: number
  tva: number
  remise: number
  totalHT: number
  totalTTC: number
  devise: string
}

export interface Facture {
  id?: string
  entrepriseId: string
  numero: string

  devisId?: string
  clientId: string
  client: {
    nom: string
    email: string
    telephone?: string
    adresse?: string
    ville?: string
    pays?: string
    tva?: number
    rccm?: string
    notes?: string
    statut?: 'actif' | 'inactif'
    createdAt?: Date
    updatedAt?: Date
  }

  dateCreation: string
  dateEcheance?: string
  statut: 'brouillon' | 'validée' | 'partiellement_payée' | 'payée' | 'annulée'

  lignes: LigneFacture[]
  sousTotalHT: number
  remise: number
  totalTVA: number
  totalTTC: number

  conditionsPaiement?: string
  notes?: string

  createdAt?: Date
  updatedAt?: Date
}

// ==============================
// MODÉRATION & SÉCURITÉ
// ==============================

export interface SuppressionCompte {
  id?: string
  utilisateurId: string
  username: string
  role: Utilisateur['role']

  statut: 'en_attente' | 'approuve' | 'refuse'
  raison?: string
  commentaire?: string

  createdAt?: Date
  updatedAt?: Date
}

export interface Signalement {
  id?: string
  utilisateurId: string
  username: string
  role: Utilisateur['role']

  createdAt?: Date
  updatedAt?: Date
}
