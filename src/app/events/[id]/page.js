import React from 'react'
import { SlCalender } from "react-icons/sl";
import { LuMapPin } from "react-icons/lu";
import { events } from "@/events";

 async function HomePage({ params }) {

  params = await params;
  console.log(params.id);
   let event = events.find((events) => events.id == params.id);
     console.log(event);
     return (
    <div className="min-h-screen bg-gray-300" >
      <div className='relative bg-teal-500 h-[140px] '>
        <p className='text-3xl text-white p-[30px] text-center'>{event.title}</p>

        <div>
          <div className='absolute bottom-[-190px] bg-slate-700 flex mx-[320px] text-white h-[230px] rounded-[7px] w-[650px] '>
            <img src={event.image} className="w-45 h-45 mx-[50px] my-[25px] rounded-full border-2 border-white object-cover"/>
            <div className='flex flex-col gap-3 my-[60px] text-teal-500'>
              <div className='space-y-1'>
                <SlCalender />
              <p>{event.date}</p>
              </div>
              <div className='space-y-1'>
                <LuMapPin />
              <p>{event.address} </p> 
              </div>
            </div>
          </div>
        </div>
      </div>
        <p className='text-center text-black mx-[200px] mt-[240px]'>Everyone can learn to code! Yes, everyone! In this live event, we are going to go through all the key basics and get you started with programming as well.</p>
    </div>
  )
}

export default HomePage