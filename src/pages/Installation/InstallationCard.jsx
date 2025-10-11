import { MdOutlineFileDownload } from "react-icons/md";
import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const InstallationCard = ({appId, data, handleUninstall}) => {
    const filterData = data.filter((e)=> parseInt(e.id)===parseInt(appId))[0];
    return (
        <div className="flex justify-between items-center  shadow-lg p-2 rounded-lg">
            <div className="flex gap-2">
                <div>
                    <img className="w-12 rounded-md " src={filterData.image} alt="" />
                </div>
                <div>
                    <Link to={`/apps/${appId}`}><h2 className="font-semibold text-lg">{filterData.title}</h2></Link>
                    <div className="flex space-x-3 text-sm ">
                        <div className="flex gap-1 text-[#00D390] items-center"><MdOutlineFileDownload></MdOutlineFileDownload>  <span>{filterData.downloads}M</span></div>
                        <div className="flex gap-1 text-[#FF8811] items-center"><FaRegStar></FaRegStar> {filterData.ratingAvg}M<span></span></div>
                        <p className="text-[#627382]"><span>5{filterData.size}</span> MB</p>
                    </div>
                </div>
            </div>
            <button onClick={()=> handleUninstall(appId)} className="btn btn-success">Uninstall</button>
        </div>
    );
};

export default InstallationCard;