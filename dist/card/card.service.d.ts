import { CreateCardDto } from "./dto/create-card.dto";
import { UpdateCardDto } from "./dto/update-card.dto";
import { Card } from "./entities/card.entity";
export declare class CardService {
    private cardRepo;
    constructor(cardRepo: typeof Card);
    create(createCardDto: CreateCardDto): Promise<Card>;
    findAll(): Promise<Card[]>;
    findOne(id: number, user_id: any): Promise<Card>;
    update(id: number, updateCardDto: UpdateCardDto): Promise<[affectedCount: number]>;
    remove(id: number): Promise<number>;
}
