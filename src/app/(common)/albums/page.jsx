

import Navigation from '../../../componets/navigation';
import '../../../style/header.scss'; 
import Realeases from "../../../componets/newreleases";
import Featuredalbums from "../../../componets/featuredAlbums";
import FeaturedHeader from '@/componets/Featured-header';

export default function Albums() {
 



    return (
       <>
            <FeaturedHeader defaultTitle="Music" defaultText="All Albums" />
            <Featuredalbums/>
    <Realeases/>
           <Navigation/>
            </>
    );
};
