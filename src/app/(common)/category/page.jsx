
import '../../../style/header.scss'; 
import './category.scss'; 
import { FaArrowLeft, FaSearch } from 'react-icons/fa';
import FeaturedHeader from '../../../componets/Featured-header';
import Navigation from '../../../componets/navigation';
import Categories from '../../../componets/Categories-dropdown';

export default function Category() {
 


    return (
        <>
        <FeaturedHeader defaultTitle="Categories" defaultText="Categories" />
        <Categories/>
                    <Navigation/>
        </>
    );
}