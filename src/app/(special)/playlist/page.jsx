
import '../../../style/header.scss'; 
import '../../../style/playlist.scss'; 
import { FaArrowLeft, FaSearch } from 'react-icons/fa';
import FeaturedHeader from '../../../componets/Featured-header';
import Navigation from '../../../componets/navigation';
import PlaylistScroll from '../../../componets/playlist-scroll';

export default function Playlist() {
 


    return (
        <>
        <div className='wrapper'>
             <FeaturedHeader defaultTitle="Playlists" defaultText="Playlists" />

<PlaylistScroll/>

               <Navigation/></div>
        </>
    );
}