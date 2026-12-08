import {format,formatISO} from 'date-fns';

type DateType = "year" | "month" | "day" | "date"

export const getDate = (type: DateType = 'date'): string => {
    const now = new Date();

    switch (type) {
        case 'year':
            return format(now, 'yyyy');
        case 'month':
            return format(now, 'MM');
        case 'day':
            return format(now, 'dd');
        case 'date':
        default:
            return format(now, 'yyyy-MM-dd');
    }
};
export const getTime = ():string => formatISO(new Date(), {representation:"time"});


export const commonFields = {
    date: getDate(),
    time: getTime()
}