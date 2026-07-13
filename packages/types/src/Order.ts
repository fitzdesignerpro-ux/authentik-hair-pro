import { BackendData } from "./core/BackendData";
import { Product } from "./Product";

export interface DeliveryAddress {
    address: string;
    city: string;
    country: string;
    coords?: {
        lat: number;
        lng: number;
    };
}

export interface OrderItem  {
    productId: string;
    shopId: string;
    quantity: number;

    price: number;
    subtotal: number;

    product: {
        price: Product["price"],
        name: Product['name'],
        mainImage: string
    };

    shop: {
        id: string;
        logo: string
        name: string;
        phone?: string;
        address?: string;
    };

    status: 'pending' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';
}


export interface BaseOrder {
    clientId?: string;

    client: {
        name: string;
        email: string;
        phone: string;
        deliveryAddress: DeliveryAddress;
        deliveryDate?: string;
    };

    items: OrderItem[];

    status: 'pending' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';
    notes?: string;
    paymentMethod: 'mobile_money' | 'cash' | 'bank_transfer';
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';

}
export interface Order extends BaseOrder, BackendData {
    reference: string;
    total: number;
}