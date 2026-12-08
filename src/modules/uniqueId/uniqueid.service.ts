    import UniqueId from "./uniqueId.model.ts";
    import { getDate } from "#helper/date.helper";
    import {AppError } from "#utils/appError";
    export class Counter {
        readonly name: string;
        readonly preword: string;
        readonly padStart: number;
        readonly count = 0;
        constructor(name: string, preword: string, padStart: number = 5) {
            this.name = name;
            this.preword = preword;
            this.padStart = padStart
        }

        async init () {
            if(isNull(this.name)) {
                throw new AppError("Name is required")
            }
            const trimmedName = this.name.trim().toUpperCase();
            const uniqued = await UniqueId.findOneAndUpdate({
                status: 0,
                name:trimmedName
            }, {
                $inc: { count: 1 }
            }, {
                projection: { _id:0, count:1},
                returnDocument:"after",
                upsert:true
            })

            if(!uniqued) throw new AppError("Failed to generate unique id", )
            const preword = this.preword || getDate("year");
            const identitified = `${preword}${String(uniqued.count).padStart(this.padStart, "0")}`
            return identitified;
        }
    }