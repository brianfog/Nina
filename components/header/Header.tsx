import React from "react";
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
            <div className="search-container">
                <input type='text' />
                <button type="submit"></button>
                <button></button>
            </div>
            <div className="Tab-bar-menu">
                {menuOptions.map((Obj, index) => (<button key={index} className={`menu-button ${index}`}>{Obj.name}</button>))}
            </div>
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

                        <Image src={null} alt={""}/>
                    </div>
                ))}
            </div>
        </div>
    </>

}

export default React.memo(Header);