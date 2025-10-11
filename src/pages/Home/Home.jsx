import { useLoaderData } from "react-router";
import Banner from "../../component/Banner/Banner";
import TreadingApps from "../TreadingApps/TreadingApps";


const Home = () => {
    const data= useLoaderData() ;
    return (
        <>
        <Banner></Banner>
        <TreadingApps data={data} ></TreadingApps>
        </>

    );
};

export default Home;