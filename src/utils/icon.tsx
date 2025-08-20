import { IoMdArrowDropdown } from "react-icons/io";
import { MdContactPhone } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaBookOpen } from "react-icons/fa";
import { MdEventNote } from "react-icons/md";
import { MdNavigateNext } from "react-icons/md";
import { PiCalendarDots } from "react-icons/pi";
import { IoIosAdd } from "react-icons/io";
import { BsList } from "react-icons/bs";
import { CgMenuGridO } from "react-icons/cg";
import { FaArrowUpAZ } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import { HiOutlineViewGrid } from "react-icons/hi";
import { CiSettings } from "react-icons/ci";
import { GrFormEdit } from "react-icons/gr";
import { CgTrending } from "react-icons/cg";
import { FaTrashCan } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { AiFillHome } from "react-icons/ai";
import { IoLibraryOutline } from "react-icons/io5";
import { TbBrandSpeedtest } from "react-icons/tb";
import { FaRegCalendarAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { IoMdArrowDropright } from "react-icons/io";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { BiSolidBell } from "react-icons/bi";
import { RiQuillPenAiLine } from "react-icons/ri";
import { HiIdentification } from "react-icons/hi2";
import { BiSolidEditAlt } from "react-icons/bi";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { FaRegCircleCheck } from "react-icons/fa6";
import { FcKey } from "react-icons/fc";
import { IoMdBookmarks } from "react-icons/io";
import { RiCustomerService2Fill } from "react-icons/ri";
import { FcFinePrint } from "react-icons/fc";
import { LuGraduationCap } from "react-icons/lu";


export const icons = {
  IoMdArrowDropdown,
  MdContactPhone,
  FaLocationDot,
  FaBookOpen,
  MdEventNote,
  MdNavigateNext,
  PiCalendarDots,
  IoIosAdd,
  BsList,
  HiOutlineViewGrid,
  CgMenuGridO,
  FaArrowUpAZ,
  CiSearch,
  CiSettings,
  GrFormEdit,
  CgTrending,
  FaTrashCan,
  FaUser,
  MdLogout,
  AiFillHome,
  IoLibraryOutline,
  TbBrandSpeedtest,
  FaRegCalendarAlt,
  IoIosArrowDown,
  IoIosArrowUp,
  IoMdArrowDropright,
  RiLogoutCircleRLine,
  BiSolidBell,
  RiQuillPenAiLine,
  HiIdentification,
  BiSolidEditAlt,
  IoMdCloseCircleOutline,
  FaRegCircleCheck,
  FcKey,
  IoMdBookmarks,
  RiCustomerService2Fill,
  FcFinePrint,
  LuGraduationCap,
}


export const handdleIcons = (type: string) => {
  if (type === 'indenfyti') {
    return <HiIdentification size={26} />
  }else if(type === 'pass'){
    return <FcKey size={30}/>
  }else if(type === 'books'){
    return <IoMdBookmarks size={26} />
  }else if(type === 'service'){
    return <RiCustomerService2Fill size={26} />
  }else if(type === 'introduct'){
    return <FcFinePrint size={26} />
  }else if(type === 'grade'){
    return <LuGraduationCap size={26} />
  }else if(type === 'exam'){
     return <TbBrandSpeedtest size={26} />
  }
}