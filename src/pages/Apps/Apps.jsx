import { CiSearch } from "react-icons/ci";
import AppCard from "../AppCard/AppCard";

const Apps = () => {
    return (
        <div>
            <div className='py-15 space-y-2'>
                <h1 className='text-4xl text-center font-bold'>Our All Applications</h1>
                <p className='text-center text-sm font-light'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>
            <div className="mb-3 lg:px-10 max-lg:px-2">
                <div className="flex justify-between items-center">
                    <p>(<span>20</span>) Apps Found</p>
                    <label className="border-1 border-gray-200 rounded-md flex p-1 items-center space-x-1 max-sm:w-50  w-60">
                        <CiSearch />
                        <input className="focus:outline-0 w-full"  type="search"placeholder="Search Apps" />
                    </label>
                </div>
            </div>
            <div className="mb-5 lg:px-10 max-lg:px-2 grid grid-cols-4 gap-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"> 
                <AppCard></AppCard>
                <AppCard></AppCard>
                <AppCard></AppCard>
                <AppCard></AppCard>
                <AppCard></AppCard>
                <AppCard></AppCard>
                <AppCard></AppCard>
                <AppCard></AppCard>
            </div>
        </div>
    );
};

export default Apps;