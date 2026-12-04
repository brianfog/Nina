import React from "react";
import './/Footer-Style.css';

const socialIcons = [
    {
        icons:null,
        link:null
    },
    {
        icons:null,
        link:null
    },
    {
        icons:null,
        link:null
    },
    {
        icons:null,
        link:null
    },
]

const permitIcons = [
    {
        icon: null,
        link: null
    },
    {
        icon: null,
        link: null
    },
]

const Footer = () => {
    return(
        <>
            <div className="Footer-container">
                <div className="About-US">
                    <div className="Permissions">
                        {
                           permitIcons.map((Obj,index) => (
                            <button key={index}></button>
                           )) 
                        }
                    </div>
                    <div className="Social-media">
                        {
                            socialIcons.map(
                                (Obj,index) => (<button key={index}></button>)
                            )
                        }
                    </div>
                </div>
                <div className="Application-Sec">
                    <div className="App-Image">

                    </div>
                    <div className="App-description">
                         <h1>
                            آنلاین شــاپ مـــــــــــا
                         </h1>
                    </div>
                    <button>
                        دانلود اپلیکیشن
                    </button>
                </div>
            </div>
        </>
    )
}

export default React.memo(Footer);