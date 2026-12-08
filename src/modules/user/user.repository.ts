import User, { type CreateUser, type IUser } from "./user.model.ts";
import type {QueryFilter} from "mongoose";

export default class UserRepository {
    
    private user = User;

    
    private queryUser = (query: QueryFilter<IUser>) => this.user.findOne({status: {$ne:1}, ...query});

    async findByEmail(email: string) {
        return  this.queryUser({email});
    }

    async findByEmailOrUsername(email:string,username:string) {
        return this.queryUser({$or: [
            {email},
            {username}
        ]});
    }
    async findByMobileEmailUserName(email:string, mobile:string, username:string) {
        return this.queryUser({
            $or: [
                {email} , {mobile}, {username}
            ]
        })
    }
    async findByEmailOrMobile(email: string, mobile: string) {
        return this.queryUser({
            $or: [
                {email},
                {mobile}
            ]
        })
    }

    async findbyUsername(username: string) {
        return  this.queryUser({username});
    }

    async findUser (query: QueryFilter<IUser>) {
        return this.queryUser(query);
    }   

    async createUser(user: CreateUser):Promise<IUser> {
        return this.user.create(user)
    }


    async findById(id:string) {
        return this.queryUser({_id:id});
    }
}