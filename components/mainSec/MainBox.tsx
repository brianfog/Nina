import React from "react";
import './MainBox.css';
import ShopItem from "../shopItem/ShopItem";

type ShopProps = {
    List: object[];
}

const ShopItemsIns = [...Array.from({ length: 9 }, (_, index: number) => ({}))];


const ShopItems = ({ List }: ShopProps) => {
    return (
        <div className="shop-container">
            {List.map((Item: object, Index: number) => (
                <ShopItem key={Index} Item={Item}/>
            ))}
        </div>
    )
}

const ShopMain = () => {
    return (
        <>
            <ShopItems List={[...ShopItemsIns]} />
            <div className="shop-side-bar">

            </div>
        </>
    )
}

const MainBox = () => {

    return <>
        <div className="main-container">
            <ShopMain />
        </div>
    </>

}

export default React.memo(MainBox);