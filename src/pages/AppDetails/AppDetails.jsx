import { useState } from 'react';
import downloadIcon from '../../assets/icon-downloads.png'
import ratingIcon from '../../assets/icon-ratings.png'
import reviewIcon from '../../assets/icon-review.png'
import { useLoaderData, useParams } from 'react-router';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'react-toastify';
    

const AppDetails = () => {
    const {id} = useParams();
    const appId = parseInt(id);
    const dataJson = useLoaderData();
    const singleApp = dataJson.find(app => app.id=== appId);
    const {image, title, companyName, downloads, ratingAvg, reviews, size, ratings, description} = singleApp;
    const getLocal = ()=>{
        return (JSON.parse(localStorage.getItem("app")));
    }
    const [local, setLocal] = useState(() => JSON.parse(localStorage.getItem("app")) || []);
    const saveLocal = (singleAppId) =>{
        const temApp = getLocal(); 
        if(temApp!==null) {
            const includeId=temApp.find(t => t === singleAppId);
            if(!includeId){
                temApp.push(singleAppId);
                localStorage.setItem("app", JSON.stringify(temApp));
            }
        }
        else{
            localStorage.setItem("app", JSON.stringify([singleAppId]));
        }  
        setLocal(getLocal());  
    }

   
    const handleInstall =(singleAppId)=>{
        saveLocal(singleAppId);
        toast.success("Install success!");
    }
    
    
    
    return (
        <div className="p-12 max-sm:px-4">
            <div className="flex max-md:block  gap-8 ">
                <img className="w-64 max-md:w-72 " src={image} alt="" />
                <div className="space-y-5 w-full  ">
                    <div>
                        <h1 className="text-2xl font-bold  pb-1 max-md:pt-4">{title}</h1>
                        <p className="text-[#627382] text-sm">Developed by <span className="text-[#632EE3]">{companyName}</span></p>
                    </div>
                    <div className="flex gap-5  border-t-1 border-gray-200 pt-3 w-full max-md:mx-auto">
                        <div>
                            <img src={downloadIcon} alt="" />
                            <p>Downloads</p>
                            <p className="text-4xl max-sm:text-2xl font-bold">{downloads}M</p>
                        </div>
                        <div>
                            <img src={ratingIcon} alt="" />
                            <p>Average Ratings</p>
                            <p className="text-4xl max-sm:text-2xl font-bold">{ratingAvg}</p>
                        </div>
                        <div>
                            <img src={reviewIcon} alt="" />
                            <p>Total Reviews</p>
                            <p className="text-4xl max-sm:text-2xl font-bold">{reviews}K</p>
                        </div>
                    </div>
                    <div>
                        {
                            local.find((i)=>i===id)?<button disabled onClick={()=> handleInstall(id)} className="btn btn-success ">Installed  </button>:
                            <button onClick={()=> handleInstall(id)} className="btn btn-success "> Install Now {size} MB </button>
                        }
                    </div>
                </div>
                
            </div>

            <div className=' mt-10 w-full h-96 border-y-1 border-gray-200 p-8  max-sm:px-1'>
                <h1 className='font-bold text-lg'>Ratings</h1>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart  data={ratings} layout="vertical" >
                        <Bar dataKey="count" fill="#FF8811" barSize={30} radius={[0, 5, 5, 0]} />
                        <XAxis type="number"  axisLine={false} tickLine={false}/>
                        <YAxis dataKey="name" type="category" reversed={true}  axisLine={false} tickLine={false}/>
                        <Tooltip />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className='my-10'>
                <h1 className='text-lg font-bold mb-2'>Description</h1>
                <p className='text-justify'>{description}</p>
            </div>

        </div>
    );
};


export default AppDetails;