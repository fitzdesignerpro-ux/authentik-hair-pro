import { BackendData } from "./core/BackendData";

export interface BaseReview {
  clientId?: string;

  client: {
    name: string;
    email: string;
    phone: string;
  };

  rating: number;
  comment: string;

  productId?: string;
  shopId: string;

  object: 'product' | 'shop';
}

export interface Review extends BaseReview, BackendData {
  product?: {
    name: string;
    price: number;
  };

  shop: {
    name: string;
    phone: string;
    email: string;
  };
}