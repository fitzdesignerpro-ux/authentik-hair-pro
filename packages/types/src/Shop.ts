import { Client } from "./Client";
import { BackendData } from "./core/BackendData";
import { Sector } from "./Sector";
import { User } from "./User";

export interface BaseShop {
    name: string;
    description: string;
    phone: string;
    logo: string;
    coverImage?: string
    sectorId: string;
    open: boolean
    deliveryTime: string
     badge: string,
    location: {
        address?: string;
        country?: string;
        city?: string
        coords?: {
            long: number;
            lat: number
        }
    }
}

export interface Shop extends BackendData , BaseShop  {
    user?: Omit<User, 'profile'>
    clientProfile?: Omit<Client, "user">,
    rating: number;
    reviews: number,
    sector?: Sector
}