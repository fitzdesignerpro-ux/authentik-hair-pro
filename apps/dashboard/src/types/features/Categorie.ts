import { BackendData } from "../utils/BackData"

export interface BaseCategorie {
  label: string,
  description?: string
  type: 'service' | 'produit'

}

export interface Categorie extends BaseCategorie, BackendData {
  count: number;
  value: string

}




export interface BaseCategorie {
  label: string,
  description?: string

}

export interface Categorie extends BaseCategorie, BackendData {
  count: number;
  value: string

}