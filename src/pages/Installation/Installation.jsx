import { useEffect, useState } from "react";
import InstallationCard from "./InstallationCard";
import { useLoaderData } from "react-router";
import { toast } from "react-toastify";



const Installation = () => {
    const [local, setLocal] = useState(() => JSON.parse(localStorage.getItem("app")) || []);
    const [sort, setSort] = useState("");

    const data = useLoaderData();
    useEffect(()=>{
        localStorage.setItem("app", JSON.stringify(local));
    },[local])
    const handleUninstall=(appId)=>{
        setLocal(local.filter((v)=>v!==appId));
        toast.success("Uninstall Success!");
    }
    const fDJson=(d)=> data.filter(singleData => d.includes(singleData.id.toString()))[0];
    const handleSort =(p, ad)=>{
        setSort(p+" "+ad);
        if(p==="Name"){
            const sortByName = [...local].sort((a,b) => {
                const aTitle = fDJson(a).title.toLowerCase();
                const bTitle = fDJson(b).title.toLowerCase();
                if(ad==="Asc") return aTitle.localeCompare(bTitle);
                else return bTitle.localeCompare(aTitle);
            })
            setLocal(sortByName);
        }
        else if(p==="Size"){
            const sortBySize = [...local].sort((a,b) => {
                if(ad==="Asc") return fDJson(a).size - fDJson(b).size;
                else return fDJson(b).size - fDJson(a).size;
            })
            setLocal(sortBySize);
        }
        else if(p==="Rating"){
            const sortByRating = [...local].sort((a,b) => {
                if(ad==="Asc") return fDJson(a).ratingAvg - fDJson(b).ratingAvg;
                else return fDJson(b).ratingAvg - fDJson(a).ratingAvg;
            })
            setLocal(sortByRating);
        }
        else{
            const sortByDownload = [...local].sort((a,b) => {
                if(ad==="Asc") return fDJson(a).downloads - fDJson(b).downloads;
                else return fDJson(b).downloads - fDJson(a).downloads;
            })
            setLocal(sortByDownload);
        }

    }
    
    return (
        <div>
            <div className='py-15 space-y-2'>
                <h1  className='text-4xl text-center font-bold'>Your Installed Apps</h1>
                <p className='text-center text-sm font-normal text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className="mb-5 lg:px-10 max-lg:px-2">
                <div className="flex justify-between items-center">
                    <p><span>{local.length}</span> Apps Installed</p>
                    <div>
                        <button className="btn" popoverTarget="popover-1" style={{ anchorName: "--anchor-1" }}>
                        Sort By : {sort?sort:"Select Any"}
                        </button>

                        <ul className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                        popover="auto" id="popover-1" style={{ positionAnchor: "--anchor-1" } }>
                            <li><a onClick={()=>handleSort("Name","Asc")}>Name Ase</a></li>
                            <li><a onClick={()=>handleSort("Name","Des")}>Name Des</a></li>
                            <li><a onClick={()=>handleSort("Size","Asc")}>Size Ase</a></li>
                            <li><a onClick={()=>handleSort("Size","Des")}>Size Des</a></li>
                            <li><a onClick={()=>handleSort("Rating","Asc")}>Rating Ase</a></li>
                            <li><a onClick={()=>handleSort("Rating","Des")}>Rating Des</a></li>
                            <li><a onClick={()=>handleSort("Download","Asc")}>Download Ase</a></li>
                            <li><a onClick={()=>handleSort("Download","Des")}>Download Des</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="space-y-3 mb-10">
                {
                    local.length?
                    local.map((appId)=>  <InstallationCard appId={appId} data={data} handleUninstall={handleUninstall}></InstallationCard>)
                    : <div className="flex justify-center items-center h-60"> <p className="text-5xl max-sm:text-2xl font-bold italic disabled text-[#9ca1a3]">NO APP INSTALLED</p></div>
                }
            </div>
        </div>
    );
};

export default Installation;