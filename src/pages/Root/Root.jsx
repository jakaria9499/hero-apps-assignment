import { Outlet, useNavigation } from 'react-router';
import NavBar from '../../component/NavBar/NavBar'
import Footer from '../../component/Footer/Footer'
import Loading from '../../component/Loading/Loading';
import ScrollingTop from '../../component/ScrollingTop/ScrollingTop';
import { ToastContainer } from 'react-toastify';


const Root = () => {
    const navigation = useNavigation();
    return (
        <div className='max-w-[1600px] mx-auto'>
            <ScrollingTop></ScrollingTop>
            <NavBar></NavBar>
            {
                navigation.state === "loading" && <Loading></Loading>
            }
            <Outlet></Outlet>
            <Footer></Footer>
            <ToastContainer />

        </div>
    );
};

export default Root;