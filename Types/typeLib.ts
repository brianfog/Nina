
export type newUSER = {
    name :string,
    email: string,
    pass: string,
    Phone: number
}

export type logUSER = {
    ID : string | number,
    pass: string
}

export type priceRange = {
    min: number,
    max: number
}

export type ShopItem = {
    ID: string
    name : string,
    price : number,
    color : string,
    size : string,
}