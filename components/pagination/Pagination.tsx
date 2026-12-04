'use client'
import React from "react"
import { useRouter } from "next/navigation";
import "./Pagination.css";

const PaginationBlock = ({ID,Page}:{ID:string,Page:number}) => {

    const Router = useRouter();

    return (
        <div className="pagination-Container flex flex-1 items-center justify-center mt-10 mb-10">
            <div style={{width:'75%',aspectRatio:10}} className="Pagination-style">
                {
                    Array.from({length: 8},(_,index) => (
                        <button key={index} onClick={() => Router.push(`/?Page=${index}&Id=${ID}`)} style={{background:index == Page ? '#cccccc': 'white',fontWeight:'bold',fontSize:'1em',aspectRatio:1}} className="flex justify-center items-center text-black rounded-lg p-4 px-6 mx-1">
                            {index + 1}
                        </button>
                    ))
                }
            </div>
        </div>
    )

}

export default React.memo(PaginationBlock);