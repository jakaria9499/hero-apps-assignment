import { MdOutlineFileDownload } from "react-icons/md";
import { FaRegStar } from "react-icons/fa";

const InstallationCard = () => {
    return (
        <div className="flex justify-between items-center bg-[#fcf8f8] shadow p-2 rounded-lg">
            <div className="flex gap-2">
                <div>
                    <img className="w-12 rounded-md " src="https://i.ibb.co.com/S7VnDY3Q/Sound-Beats.png" alt="" />
                </div>
                <div>
                    <h2 className="font-semibold text-lg">jakaria</h2>
                    <div className="flex space-x-3 text-sm ">
                        <div className="flex gap-1 text-[#00D390] items-center"><MdOutlineFileDownload></MdOutlineFileDownload>  <span>9M</span></div>
                        <div className="flex gap-1 text-[#FF8811] items-center"><FaRegStar></FaRegStar> <span>5</span></div>
                        <p className="text-[#627382]"><span>540</span> MB</p>
                    </div>
                </div>
            </div>
            <button className="btn btn-success">Install</button>
        </div>
    );
};

export default InstallationCard;