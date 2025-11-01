import React from 'react'
import Homepagecard from './homepagecard'
import { events} from "@/events";
function Homepagesection() {
     console.log(events);
    return (
        <div className='space-y-8'>
            {events.map((events) => {
                return(
                    <Homepagecard
            key={events.id}
            id={events.id}
            img={events.image}
            mainhead={events.title}
            subhead={events.date}
            address={events.address}
             />
                );
                })}
            
        </div>
    )
}
export default Homepagesection