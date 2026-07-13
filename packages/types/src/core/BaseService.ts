import { PaginatedResponse } from "./PaginatedResponse";

export interface QueryFilters { 
    day?: boolean; 
    week?: boolean; 
    month?: boolean; 
    year?: boolean;
    page?: number;
    limit?: number;
    search?: string;
    [key: string]: any; 
}


export interface BaseService<T> {
    getAll: (filters?: QueryFilters, token?: string) => Promise<PaginatedResponse<T>>;
    getById: (id: string, token?: string) => Promise<T>;
    delete: (id: string, token?: string) => Promise<any>;
    deleteMany: (ids: string[], token?: string) => Promise<any>;
    update: (id: string, data: Partial<T>, token?: string) => Promise<T>;
}