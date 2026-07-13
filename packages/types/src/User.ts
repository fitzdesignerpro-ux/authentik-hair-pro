import { Client } from "./Client";
import { BackendData } from "./core/BackendData";
import { Shop } from "./Shop";

export type Role = 'admin' | 'client' | 'shop'
export type Profile = Shop | Client

export interface AuthData {
    username: string;
    password: string;
    provider: 'google' | 'password',
    providerId?: string;
    email: string;
    role: Role,
    status: 'active' | 'inactive',
    avatar: string
}
export interface User extends AuthData, BackendData {
    isVerified: boolean;
    profile: Omit<Profile, 'user'>;
    lastLogin?: Date

}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    role: User["role"];
    provider: "password" | "google";
    profile?: Profile;
  };
  token: string;
}



export interface RegisterData {
  email?: string,
  phone?: string
  password: string,
  role: Role,
  username: string,
  avatar?: string,
  profileData?: Partial<Profile>
}


