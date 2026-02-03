export interface Product {
    product_id: string;
    product_title: string;
    description: string;
    default_image: string;
    images?: string[];
    price: string;
    category: string;
    inventory_on_hand: string;
    [key: string]: string | string[] | undefined;
}
