import { getDate, getTime } from "#helper/date.helper";
import { Schema, model, type HydratedDocument } from 'mongoose';
export interface IUser {
    firstName: string;
    lastName?: string;
    mobile?: string;
    password?:string; // set to optional because google signup
    email: string;
    username: string;
    status: 0 | 1 | 2; // 0 : active, 1 : deleted, 2 : blocked
    date:string;
    time:string;
    type: 1 | 2; // 1 googlesign , 2 norma register
    createdAt?: Date;
    updatedAt?: Date;
}

export type UserDocument = HydratedDocument<IUser>;
export type CreateUser = Pick<IUser, "firstName" | "email" | "username" | "type"> & 
Partial<Pick<IUser, "lastName" | "mobile" | "password" | "status" | "date" | "time">>

const schema = new Schema<IUser>(
    {
        firstName: {
            type: String,
            required: true, 
        },
        lastName: String,
        mobile: String,
        password: String,
        email: {
            type: String,
            required: true,
        },
        username: {
            type: String,
            required: true,
        },
        type:{type:Number, enum: [1,2], required:true}, // 1 : Google signin 2 : normal 
        status: {type:Number, enum:[0,1,2],default:0},
        date: {type: String, default: ()=> getDate()},  
        time: { type: String, default: () => getTime() }

    },
    { timestamps: true }
);

schema.index({username:1, mobile:1, email:1}, {
    partialFilterExpression: {status: {$ne:1}}
})
const User = model<IUser>('User', schema);
export default User;