import { Types} from "mongoose";

export const ObjectId = (id:string)=> new Types.ObjectId(id);

export const isNull = (v:unknown):boolean=> v === "" || typeof v === "undefined" 
|| v === null || v === undefined;

globalThis.ObjectId = ObjectId;
globalThis.isNull = isNull;