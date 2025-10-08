import downloadIcon from '../../assets/icon-downloads.png'
import ratingIcon from '../../assets/icon-ratings.png'
import reviewIcon from '../../assets/icon-review.png'
import { TbStarFilled } from "react-icons/tb";
import { BiLike } from "react-icons/bi";

const AppDetails = () => {
    return (
        <div className="p-12">
            <div className="flex gap-8">
                <img className="h-64" src="https://i.ibb.co.com/sr8PkhZ/MindEase.png" alt="" />
                <div className="space-y-5 w-full">
                    <div>
                        <h1 className="text-2xl font-bold text-[#001931] pb-1">SmPlan:ToDo List with Reminder</h1>
                        <p className="text-[#627382] text-sm">Developed by <span className="text-[#632EE3]">productive.io</span></p>
                    </div>
                    <div className="flex gap-5  border-t-1 border-gray-200 pt-3 w-full">
                        <div>
                            <img src={downloadIcon} alt="" />
                            <p>Downloads</p>
                            <p className="text-4xl font-bold">8M</p>
                        </div>
                        <div>
                            <img src={ratingIcon} alt="" />
                            <p>Average Ratings</p>
                            <p className="text-4xl font-bold">4.9</p>
                        </div>
                        <div>
                            <img src={reviewIcon} alt="" />
                            <p>Total Reviews</p>
                            <p className="text-4xl font-bold">54K</p>
                        </div>
                    </div>
                    <div>
                        <button className="btn btn-success">Install Now (<span>291</span>MB)</button>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default AppDetails;