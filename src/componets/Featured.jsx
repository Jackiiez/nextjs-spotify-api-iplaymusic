// import { useEffect, useState } from "react";
import Image from 'next/image';
import './featured.scss'; 
import { cookies, headers } from "next/headers";
export const metadata={
    title:"dinmor"
};
export default async function Featured() {
    // const [cards, setCards] = useState([]);

    
const cookieStore = await cookies();
const access_token = cookieStore.get("ipm_access_token");
const response = await fetch("https://api.spotify.com/v1/browse/new-releases",{
    headers: {
        "Authorization":`Bearer ${access_token.value}`
    }
});
const data = await response.json();
console.log("data",data);
    // useEffect(() => {
    //     fetch('/featured.json')
    //         .then(response => response.json())
    //         .then(data => {
    //             console.log('Fetched data:', data); 
    //             setCards(data.cards); 
    //         })
    //         .catch(error => console.error('Error fetching cards:', error));
    // }, []);

    return (
        <div className='cards'>
  
           {/* vi henter vores array og giver det et parameter(card)
                {data.albums.items.map((card, index) => (
                    <div className="card" key={index}>
                        <img className='placeholder' src={card.img} alt={`${card.title} Image`} />
                        <div className="card__div">
                            <h2 className='cardtitle'>{card.title}</h2>
                            <p className='cardtext'>{card.text}</p>
                        </div>
                    </div>
                ))} */}
                   {data.albums.items.map((card, index) => (
                    <div className="card" key={index}>
                <Image unoptimized src={card.images[0].url} width={card.images[0].width} height={card.images[0].height} alt="" className="absolute inset-x-0 top-0 rounded-2xl placeholder" />
                        <div className="card__div">
                            <h2 className='cardtitle'>{card.name}</h2>
                       
                        </div>
                    </div>
                ))} 
       
       
        </div>
    );
};
