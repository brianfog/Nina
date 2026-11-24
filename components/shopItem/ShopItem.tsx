'use client'

import React, { useState } from "react"
import Image from "next/image";
import './ShopItem.css';


const ShopItem = ({ Item }: { Item: object }) => {

    const [Active, setActive] = useState(0);

    const [ColorIndex,setColorIndex] = useState<number | null>(null);



    const ColorSample = ['gray', '#534d56', '#946da2']

    return (
        <div className="shop-item" >
            <div className="item-pic-sec">
                <div className="item-picture">
                    <Image src={''} alt={''} />
                </div>
                <div className="item-pic-indicator">
                    {Array.from({ length: 4 }, (_, index) => (<button style={{ aspectRatio: Active === index ? 3 : 1, background: Active === index ? 'black' : 'rgb(68,68,68)' }} onClick={() => setActive(index)} key={index} />))}
                </div>
            </div>
            <div className="shop-item-title">
                <h1>پیراهن ابریشمی مشکی</h1>
                <h2>Black Silk Shirt</h2>
            </div>
            <div className="shop-item-price">
                <h1> {'2,400,000' + ' تومان '}</h1>
                <h2>3,000,000</h2>
                <span>23%</span>
            </div>
            <div className="item-color-picker">
                {
                    ColorSample.map((Obj, index) => (
                        <button key={index} onClick={() => {setColorIndex(index)}} style={{ background: Obj, backgroundClip: index == ColorIndex ? "padding-box" : 'none', padding: index == ColorIndex ? '20px' : '4px', borderStyle: index == ColorIndex ? "double" : "solid", borderWidth: index == ColorIndex ? '5px' : '1px' }} />
                    ))
                }
            </div>
            <div className="item-size">

            </div>
            <div className="ADD-item-to-box">

            </div>
        </div>
    )
}

export default React.memo(ShopItem);