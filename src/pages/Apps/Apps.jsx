import { CiSearch } from "react-icons/ci";
import AppCard from "../AppCard/AppCard";
import { Link, useLoaderData } from "react-router";
import { useState } from "react";
import AppNotFound from "../AppNotFound/AppNotFound";

const Apps = () => {
    const appData = useLoaderData();
    const [data , setData] = useState(appData)
    const handleInput = (value) =>{
        setData(appData.filter(app=> app.title.toLowerCase().includes( value.toLowerCase())));
        
    }
    return (
        <div>
            <div className='py-15 space-y-2'>
                <h1 className='text-4xl text-center font-bold'>Our All Applications</h1>
                <p className='text-center text-sm font-normal text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>
            <div className="mb-3 lg:px-10 max-lg:px-2">
                <div className="flex justify-between items-center">
                    <p>(<span>{data.length}</span>) Apps Found</p>
                    <label className="border-1 border-gray-200 rounded-md flex p-1 items-center space-x-1 max-sm:w-50  w-60">
                        <CiSearch />
                        <input onChange={(e) => handleInput(e.target.value)} className="focus:outline-0 w-full"  type="search" name="search" placeholder="Search Apps" />
                    </label>
                </div>
            </div>

            {
                data.length?<div className="mb-5 lg:px-10 max-lg:px-2 grid grid-cols-4 gap-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"> 
                {
                    data.map(singleData=> <Link to={`/apps/${singleData.id}`}><AppCard singleData={singleData} key={singleData.id}></AppCard></Link>)
                }
            </div>:<AppNotFound></AppNotFound>
            }
        </div>
    );
};

export default Apps;