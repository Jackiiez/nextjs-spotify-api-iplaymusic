
import '../style/header.scss'; 
import '../style/playlist.scss'; 
    import Image from 'next/image';
        import { cookies, headers } from "next/headers";



export default async function PlaylistScroll() {

const cookieStore = await cookies();
const access_token = cookieStore.get("ipm_access_token");
const response = await fetch("https://api.spotify.com/v1/me/playlists",{
    headers: {
        "Authorization":`Bearer ${access_token.value}`
    }
});
const data = await response.json();
console.log("data",data);



// const playlistResponse = await fetch(`https://api.spotify.com/v1/playlists/${playlist.id}/tracks?limit=5`,{
//     headers: {
//         "Authorization":`Bearer ${access_token.value}`
//     }
// });
// const playlistData = await playlistResponse.json();
// console.log("data",data);


    return (
        <>
            <div className="picture-container">
                <div
                    className="card-scroll-container"
          
      
                    style={{ display: 'flex' }}
                >
                    {response.map((item, index) => (
                        <div key={index}className="card" style={{ minWidth: '100%', textAlign: 'center' }}>
                            <div className="logo">
                                {/* <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: 'auto', marginBottom: "5rem" }} />  */}
                            </div>
                            <h3 className='card-scroll-heading'>{item.name}</h3> 
                            <p className='card-scroll-text'>{item.description}</p>


                            
                            <div className="song-list">

                                {/* {item.songs.map((song) => (

                                    <div  className="song-item">

                                        <p>{song.title} - {song.artist} - {song.duration}</p>

                                    </div>


                                ))} */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}



