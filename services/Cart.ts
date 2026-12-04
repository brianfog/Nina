import type { StoreType } from "@/redux/Store";
import { useSelector } from "react-redux";

export const Cart = {
    useCart : () => useSelector((state: StoreType) => state.Cart.cart),
    useCredit : () => useSelector((state: StoreType) => state.Cart.credit)
}