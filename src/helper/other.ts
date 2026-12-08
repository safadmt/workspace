export const isSame = (value1?:string, value2?:string)=> {
    if(isNull(value1) || isNull(value2)) {
        return false;
    }

    if(value1 === value2) {
        return true;
    }

    return false;
}