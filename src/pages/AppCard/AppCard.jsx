import { MdOutlineFileDownload } from "react-icons/md";
import { FaRegStar } from "react-icons/fa";


const AppCard = ({singleData}) => {
    const {image, title, downloads, ratingAvg} = singleData;
    return (
        <div className="  shadow-lg rounded-lg shadow p-3 space-y-1">
            <img className="rounded-lg" src={image} alt="" />
            <h2 className="font-semibold">{title}</h2> 
            <div className="flex justify-between">
                <div className="flex gap-1 items-center font-semibold text-xs bg-[#F1F5E8] text-[#00D390] rounded-lg p-1">
                    <MdOutlineFileDownload />
                    <p>{downloads}M</p>
                </div>
                <div className="flex gap-1 items-center font-semibold text-xs bg-[#FFF0E1] text-[#FF8811] rounded-lg p-1">
                    <FaRegStar />
                    <p>{ratingAvg}</p>
                </div>
            </div>             
        </div>
    );
};

export default AppCard;