import Link from 'next/link';
import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";
function Homepagecard({img, mainhead, subhead,id, address}) {
    return (
        <div className='bg-white flex mx-[170px] gap-[10px] rounded-[7px]'>
            <img src= {img} className='w-[275px] h-[170] rounded-tl-[7px] rounded-bl-[7px]' />
            <div className='px-[25px] py-[38px] '>
                <h2 className='font-semibold text-black'>{mainhead}</h2>
                <h3 className='font-semibold text-[12px] text-black'>{subhead}</h3>
                <p className='text-[12px] text-gray-500 '>{address}</p>
                <div className='flex  justify-end w-[600px]'>
                  <Link href={"/events/" + id} className='flex gap-[5px] justify-center items-center bg-green-500 text-white rounded-[3px] w-[140px] '>Explore Event<FaLongArrowAltRight /></Link>
                    {/* <button className='flex gap-[5px] justify-center items-center bg-green-500 text-white rounded-[3px] w-[140px] '>Explore Event </button> */}
                </div>
            </div>
        </div>
    )
}

export default Homepagecard