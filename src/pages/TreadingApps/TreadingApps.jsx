import React from 'react';
import AppCard from '../AppCard/AppCard';
import { Link } from 'react-router';

const TreadingApps = ({data}) => {
    
    return (
        <div className='py-15 space-y-5 px-2'>
            <h1 className='text-4xl font-bold text-center'>Trending Apps</h1>
            <p className='text-[#627382] text-sm text-center'>Explore All Trending Apps on the Market developed by us</p>
            <div className='grid grid-cols-4 gap-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1'>
                   
            { 
                data.slice(0,8).map(singleData=><Link to={`/details/${singleData.id}`}><AppCard singleData={singleData} key={singleData.id}></AppCard></Link>) 
            }

            </div>
            <Link to='/apps' className='w-full flex justify-center'>
                <button className='btn bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white '>Show All</button>
            </Link>
        </div>
    );
};

export default TreadingApps;