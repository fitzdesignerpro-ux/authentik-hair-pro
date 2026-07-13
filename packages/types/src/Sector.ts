import { Category } from "./Category";
import { BackendData } from "./core/BackendData";

export interface SectorFormData {
    logoFile: File,
    name: string,
        order?: number,

}

// Ce qui va etere envoyé a mongo DB 
export interface BaseSector  extends Omit<SectorFormData , "logoFile"> {
    name: string;
    slug: string; 
    logo: string 
}
export interface Sector extends BaseSector, BackendData {
    categories: Category[]

}




