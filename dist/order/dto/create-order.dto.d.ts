export declare class CreateOrderDto {
    user_id: number;
    card_id: number;
    deliver_id: number;
    address_id: number;
    date: Date;
    food: number;
    total_amount: number;
    comment: string;
    status: "PENDING" | "PAID" | "CANCELLED";
}
