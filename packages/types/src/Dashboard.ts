// packages/types/src/Dashboard.ts
export interface AdminDashboardStats {
    totalUsers: number;
    totalShops: number;
    totalClients: number;
    totalProducts: number;
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalRevenue: number;
    recentOrders: RecentOrder[];
    topProducts: TopProduct[];
    monthlyOrders: MonthlyOrder[];
}

export interface ShopDashboardStats {
    totalProducts: number;
    lowStockProducts: number;
    outOfStockProducts: number;
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalRevenue: number;
    recentOrders: RecentOrder[];
    topProducts: TopProduct[];
    lowStockProductsList: LowStockProduct[];
}

export interface ClientDashboardStats {
    totalOrders: number;
    pendingOrders: number;
    deliveredOrders: number;
    cancelledOrders: number;
    totalSpent: number;
    recentOrders: RecentOrder[];
    favoritesCount: number;
}

export interface RecentOrder {
    id: string;
    reference: string;
    total: number;
    status: string;
    createdAt: string;
    client?: {
        name: string;
        email: string;
    };
}

export interface TopProduct {
    id: string;
    name: string;
    priceLabel: string;
    soldCount: number;
    mainImage: string;
}

export interface LowStockProduct {
    id: string;
    name: string;
    priceLabel: string;
    stock: number;
    mainImage: string;
}

export interface MonthlyOrder {
    _id: {
        month: number;
        year: number;
    };
    count: number;
    revenue: number;
}