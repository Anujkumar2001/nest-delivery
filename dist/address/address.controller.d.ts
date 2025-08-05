import { AddressService } from "./address.service";
import { CreateAddressDto } from "./dto/create-address.dto";
import { UpdateAddressDto } from "./dto/update-address.dto";
import { Address } from "./entities/address.entity";
export declare class AddressController {
    private readonly addressService;
    constructor(addressService: AddressService);
    create(createAddressDto: CreateAddressDto): Promise<Address>;
    findAll(): Promise<Address[]>;
    findOne(id: string): Promise<Address>;
    update(id: string, updateAddressDto: UpdateAddressDto): Promise<[affectedCount: number]>;
    remove(id: string): Promise<number>;
}
