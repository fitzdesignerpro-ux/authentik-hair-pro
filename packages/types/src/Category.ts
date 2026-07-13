import { BackendData } from "./core/BackendData";
import { Sector } from "./Sector";


export interface BaseCategory {
    slug?: string;
    sectorId?: string;
    image: string,
    name: string,
    isFeatured?: boolean
}
export interface Category extends BaseCategory, BackendData {
    productCount: number
    sector?: Sector
}


export interface SubCategory {
    id: string;
    name: string;
    slug: string;
    productCount: number
    categoryId: string;
}