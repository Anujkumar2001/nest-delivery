import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { User } from "./entities/user.entity";
import { FilesService } from "../files/files.service";
export declare class UserService {
    readonly fileService: FilesService;
    private userRepository;
    constructor(fileService: FilesService, userRepository: typeof User);
    create(createUserDto: CreateUserDto, profile_image: any): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User>;
    update(id: number, updateUserDto: UpdateUserDto, profile_image: any): Promise<User>;
    remove(id: number): Promise<number>;
    getByEmail(email: string): Promise<User>;
}
