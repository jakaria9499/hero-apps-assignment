import { Outlet, useNavigation } from 'react-router';
import NavBar from '../../component/NavBar/NavBar'
import Footer from '../../component/Footer/Footer'
import Loading from '../../component/Loading/Loading';


const Root = () => {
    const navigation = useNavigation();
    return (
        <div className='max-w-[1600px] mx-auto'>
            <NavBar></NavBar>
            {
                navigation.state === "loading" && <Loading></Loading>
            }
            <Outlet></Outlet>
            <Footer></Footer>

        </div>
    );
};

export default Root;