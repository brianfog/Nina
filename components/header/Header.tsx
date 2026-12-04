'use client'
import React, { useRef, useState } from "react";
import './HeaderStyle.css';
import Image from "next/image";


const menuOptions = [
    {
        name: 'پشتیبانی'
    },
    {
        name: 'دسته‌بندی'
    },
    {
        name: 'خانه'
    }
]

const UpperHeader = () => {

    const [hamMenu , setHamMenu] = useState<boolean>(false);

    const openMenu = () => {
        if (!hamMenu) {
            setHamMenu(true);
        } else {
            setHamMenu(false);
        }
    }

    return <>
        <div className="Upper-Header">
            <div className="Profile-Sec">
                <button className="Profile-Sec-Pic">
                    <Image src={""} alt={""} />
                    <span></span>
                </button>
                <button className="PlanView">
                    اشتراک
                </button>
                <button className="Site-Customization">

                </button>
            </div>
            <div className="search-container mx-10">
                <input type='text' />
                <button type="submit"></button>
                <button></button>
            </div>
            <button className="ham-menu flex-col items-center" onClick={openMenu}>
                <span />
                <span />
                <span />
            </button>
            <div className="Tab-bar-menu" style={{left: hamMenu ? 0 : '-100%'}}>
                {menuOptions.map((Obj, index) => (<button key={index} className={`menu-button ${index}`}>{Obj.name}</button>))}
            </div>
            <button className="menu-container" style={{opacity : hamMenu ? 0.5 : 0 ,display: hamMenu ? 'flex' : 'none'}} onClick={openMenu}>
            </button>
        </div>
    </>
}

const Header = () => {

    return <>
        <div className="HomeHeader">
            <UpperHeader />
            <div className="Banners">
                {Array.from({ length: 3 }, (_, index) => (
                    <div className="Banner-Option" key={index}>

                        <Image src={null} alt={""} />
                    </div>
                ))}
            </div>
        </div>
    </>

}

export default React.memo(Header);