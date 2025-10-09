// import { useLoaderData } from "react-router";
import InstallationCard from "./InstallationCard";



const Installation = () => {
    // const data = useLoaderData();
    return (
        <div>
            <div className='py-15 space-y-2'>
                <h1 className='text-4xl text-center font-bold'>Your Installed Apps</h1>
                <p className='text-center text-sm font-light text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className="mb-5 lg:px-10 max-lg:px-2">
                <div className="flex justify-between items-center">
                    <p><span>20</span> Apps Found</p>
                    <select defaultValue="Sort By Size" className="w-30 p-1 border-1 border-gray-200 bg-white rounded-md">
                        <option>Sort By Size</option>
                        <option>Amber</option>
                        <option>Velvet</option>
                    </select>
                </div>
            </div>
            <div className="space-y-3 mb-10">
                <InstallationCard></InstallationCard>
                <InstallationCard></InstallationCard>
                <InstallationCard></InstallationCard>
            </div>
        </div>
    );
};

export default Installation;