import { BackendData } from "./core/BackendData";
import { Category, SubCategory } from "./Category";
import { Shop } from "./Shop";

// ============ FORMULAIRE ============
export interface ProductFormData {
    name: string;
    description?: string;
    priceMode: "fixed" | "variant";
    unit: 'kg' | 'liter' | 'piece';
    localImages: File[];
    categoryId: string;
    subcategoryId?: string;
    originalPrice: string;
    price?: number;
    variantsFormData?: VariantFormData[];
    inStock?: boolean;
    stock?: number;

}

export interface VariantFormData {
    name: string;
    value: string;
    originalPrice: string;
    price: number;
    description?: string;
    localImages: File[];
  existingImages?: string[];
    stock: number;
}

// ============ BASE DE DONNÉES ============
export interface BaseProduct extends Omit<ProductFormData, "localImages"> {
    images: string[];
    shopId: string;
    baseVariants?: BaseVariant[];
}

export interface BaseVariant extends Omit<VariantFormData, "localImages"> {
    images: string[];
}

// ============ RÉPONSE API ============
export interface Product extends BackendData, BaseProduct {
    mainImage: string; // Défini par le backend (première image ou image choisie)
    category?: Category;
    priceLabel: string;
    slug: string

    shop?: Shop;
    rating?: number;
    reviewsCount?: number;
    variants?: Variant[];
    soldCount?: number
}

// ============ VARIANTES ============
export interface Variant extends BackendData, BaseVariant {
    priceLabel: string;
    slug: string
    mainImage: string; 
}