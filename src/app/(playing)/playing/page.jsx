
import '../../(common)/category/category.scss'; 

import './playing.scss'; 

import { FaArrowLeft, FaSearch } from 'react-icons/fa';
import FeaturedHeader from '../../../componets/Featured-header';
import Navigation from '../../../componets/navigation';
import Categories from '../../../componets/Categories-dropdown';
import Player from '../../../componets/Player';

export default function Playing() {
 


    return (
        <>
        <FeaturedHeader defaultTitle="Music" defaultText="Playing" />
       <Player/>
       <Navigation/>
        </>
    );
}