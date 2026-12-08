import { getDate, getTime } from "#helper/date.helper";
import { Schema, model } from 'mongoose';

export interface IUser {
    name:string;
    count:number;
    status: 0 | 1;
    date:string;
    time:string;    
    createdAt: Date;
    updatedAt: Date;
}

const schema = new Schema<IUser>(
    {
        name: {type: String,required: true},
        count: {type:Number,default: 0, required: true}, 
        status: {type:Number, enum:[0,1],default:0},
        date: {type: String, default: ()=> getDate()},
        time: { type: String, default: () => getTime() }

    },
    { timestamps: true , collection:"uniqueids"}
);

const UniqueId = model<IUser>('UniqueId', schema);
export default UniqueId;