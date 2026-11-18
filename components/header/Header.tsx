import React from "react";
import './HeaderStyle.css';
import Image from "next/image";

const UpperHeader = () => {
    return<>
        <div className="Upper-Header">
            <div className="Profile-Sec">
                <button className="Profile-Sec-Pic">
                    <Image src={""} alt={""}/>
                    <span></span>
                </button>
                <button>
                    اشتراک
                </button>
            </div>
            <div className="Site-Customization">
                <button>
                    
                </button>
            </div>
            <div style={{width:'70%'}}>

            </div>
        </div>
    </>
}

const Header = () => {

    return<>
        <div className="HomeHeader">

            <UpperHeader/>

        </div>
    </>

}

export default React.memo(Header);