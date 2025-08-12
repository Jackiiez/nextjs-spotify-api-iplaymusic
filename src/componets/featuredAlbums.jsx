
import Image from 'next/image';
import "../style/albums.scss";
import Link from 'next/link';
import { cookies, headers } from "next/headers";

export default async function Featuredalbums() {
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
    return (
        <div className="comming-soon-container">
        <div className='content-div'>
            <h2>Featured Albums</h2>
            <p>see more</p>
        </div>
            <div className="movies-grid">
                        {data.albums.items.map((card, index) => (
                    <div key={card.id} className="movie-card">
                        <Link href={`/`}>
                     <Image unoptimized src={card.images[0].url} width={card.images[0].width} height={card.images[0].height} alt="" className="absolute inset-x-0 top-0 rounded-2xl placeholder" />
                        </Link>
                        <div className="movie-info">
                            <h3>{card.name}</h3>
                            
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

