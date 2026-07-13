import { BackendData } from "./core/BackendData";
import { User } from "./User";

export interface ClientBase {
    name: string;
    phone: string;
    email: string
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

export interface Client extends ClientBase , BackendData {

    user?: Omit<User, 'profile'>;

}