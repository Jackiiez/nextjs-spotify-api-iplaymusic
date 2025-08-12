import { RiMovie2Line, RiSignalTowerFill } from "react-icons/ri";
import { CiBookmark, CiSearch } from "react-icons/ci";

import { MdPerson } from "react-icons/md";
import { IoIosMicrophone, IoIosSettings, IoMdHome } from "react-icons/io";
import '../style/footer.scss'; 
import { IoRadio } from "react-icons/io5";
import { LuAudioLines } from "react-icons/lu";
import { TbPercentage50 } from "react-icons/tb";
import Link from "next/link";
export default function Navigation() {



    return (
        <>

            <footer className="footer">
                <ul>
                    <li><Link href={`/`}><IoIosMicrophone /></Link></li>
                    <li>  <Link href={`/category`}><LuAudioLines /></Link></li>
                    <li><Link href={`/playing`}><RiSignalTowerFill /></Link></li>
                    <li><Link href={`/playlist`}><TbPercentage50 /></Link></li>
                      <li><Link href={`/albums`}><IoIosSettings /></Link></li>

                </ul>
            </footer>
        </>
    );
}