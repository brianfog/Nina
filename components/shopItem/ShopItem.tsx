'use client'

import React, { useRef, useState } from "react"
import Image from "next/image";
import './ShopItem.css';

type ItemIndex = {
    slide: number;
    color: number | null;
    size: number | null
}


const ShopItem = ({ Item }: { Item: object }) => {

    const [Loading, setLoading] = useState(false);

    const [Active, setActive] = useState<ItemIndex>({ slide: 0, color: null, size: null });

    const SizeSample = ['X', 'XL', 'L']
    const ColorSample = ['gray', '#534d56', '#946da2']

    const TimeOutRef = useRef<any>(null)

    const Add_TO_Box = () => {
        setLoading(true);
        TimeOutRef.current = setTimeout(() => { console.log("hello") }, 3000);
        clearTimeout(TimeOutRef.current);
    }


    return (
        <div className="shop-item">
            <div className="flex flex-1 w-full flex-col justify-start items-center">

                <div className="item-pic-sec">
                    <div className="item-picture">
                        <Image src={''} alt={''} />
                    </div>
                    <div className="item-pic-indicator">
                        {Array.from({ length: 4 }, (_, index) => (<button style={{ aspectRatio: Active.slide === index ? 3 : 1, background: Active.slide === index ? 'black' : 'rgb(68,68,68)' }} onClick={() => setActive({ ...Active, slide: index })} key={index} />))}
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
                            <button key={index} onClick={() => { setActive({ ...Active, color: index }) }} style={{ background: Obj, backgroundClip: index == Active.color ? "padding-box" : 'none', padding: index == Active.color ? '20px' : '4px', borderStyle: index == Active.color ? "double" : "solid", borderWidth: index == Active.color ? '5px' : '1px' }} />
                        ))
                    }
                </div>
                <div className="item-size">
                    {
                        SizeSample.map(
                            (Obj, index) => (<button key={index} style={{ borderStyle: Active.size == index ? 'double' : 'solid', borderWidth: Active.size == index ? '4px' : '2px', padding: index == Active.size ? '2px 4px' : '0' }} onClick={() => setActive({ ...Active, size: index })}>{Obj}</button>)
                        )
                    }
                </div>
            </div>
            <div className="ADD-item-to-box">
                <button onClick={() => Add_TO_Box()}>{Loading ? (<span />) : ('افزودن به سبد خرید')}</button>
            </div>
        </div>
    )
}

export default React.memo(ShopItem);