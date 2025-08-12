"use client"
import { useParams, useRouter } from 'next/navigation'
import '../style/header.scss'; 
import { FaArrowLeft, FaSearch } from 'react-icons/fa';
import Link from 'next/link';
//vi giver FeaturedHeader 2 parameter
export default function FeaturedHeader({ defaultTitle,defaultText }) {
    const { page } = useParams(); 


    const router = useRouter()
  

    //page "featured" som står i vores search params og vis vi bruger den her i et andet componet med de
    //  samme parameter så ka vi definere hvad der ska stå på den nye page da den ik checker params i det nye componet
    const displayedTitle = page || defaultTitle;
      const displayedText = page || defaultText;

    return (
        <>
            <header>
                <ul className="header-ul">
                    <li>
                        <button onClick={()=>router.back()} className='header-ul-a' >
                            <FaArrowLeft  className="back-button" />
                        </button>
                    </li>
                    <li>
                        <Link className='header-ul-a' href={`/`}>{displayedTitle}</Link>
                    </li>
                    <li>
                        <Link className='header-ul-a' href={`/front-page`}><FaSearch /></Link>
                    </li>
                </ul>
            </header>
            <h2 className="general-heading">{displayedText}</h2> 
        </>
    );
}


