
export interface CartItem {
  id: string;
  productId: string;
  variantId?: string
  name: string;
  slug: string;
  price: number;
  priceLabel: string;
  quantity: number;
  image: string;
  inStock: boolean;
  shopId: string;
  shopName: string;
  shopLogo: string,
  variantValue?: string
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}
