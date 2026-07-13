import { Client } from "./Client";
import { BackendData } from "./core/BackendData";
import { Shop } from "./Shop";
import { User } from "./User";


export interface BaseAdmin {
    adminRole: "super_admin" | "moderateur"
    activeShopId: string;

}

export interface Admin extends BaseAdmin, BackendData {
    user?: Omit<User, "profile">,
    clientProfile?: Omit<Client, "user">,
    shopProfile?: Omit<Shop, "user">,

}